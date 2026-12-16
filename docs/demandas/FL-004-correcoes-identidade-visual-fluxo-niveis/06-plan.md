# FL-004: Plano de Implementação

**Data:** 09 de Dezembro de 2026  
**Status:**  EM PROGRESSO (Etapa 6/10)

---

## Plano Resumido

| Sub-etapa | Atividade | Tempo | Status |
|-----------|-----------|-------|--------|
| 7.1 | Backend: Entidades (Aluno + Prova) | 15 min | [PENDENTE] |
| 7.2 | Backend: Repositório (BuscarPorNivel) | 20 min | [PENDENTE] |
| 7.3 | Backend: Service (ProvaService) | 45 min | [PENDENTE] |
| 7.4 | Backend: Controller (ProvaController) | 25 min | [PENDENTE] |
| 7.5 | Backend: Migration + DB | 15 min | [PENDENTE] |
| 7.6 | Frontend: colors.css + Logo | 20 min | [PENDENTE] |
| 7.7 | Frontend: Componentes Prova (5 arquivos) | 60 min | [PENDENTE] |
| 7.8 | Frontend: Integração App.jsx | 15 min | [PENDENTE] |
| **Total (Etapa 7)** | **Implementação** | **~215 min (3h 35min)** | [PENDENTE] |

---

## Sub-etapa 7.1: Entidades (Aluno + Prova)

### Aluno.cs - Adicionar 4 campos

**Arquivo:** `Fluencia.Dominio/Entidades/Aluno.cs`

```csharp
// ADICIONAR após Email:
public string? NivelDiagnostico { get; set; }     // Ex: "A1" (nullable até diagnóstico)
public string NivelAtual { get; set; }             // Ex: "A1" (default "A1" após diagnóstico)
public bool JaFezDiagnostico { get; set; }        // false → true após diagnóstico
public DateTime? DataDiagnostico { get; set; }    // Quando fez diagnóstico

// MANTER:
public DateTime DataCadastro { get; set; }
```

**Checklist:**
- [ ] Adicionar 4 propriedades
- [ ] Tipos corretos (string?, bool, DateTime?)
- [ ] Sem quebra em constructor

### Prova.cs - Adicionar 2 campos + referenciar Aluno

**Arquivo:** `Fluencia.Dominio/Entidades/Prova.cs`

```csharp
// ADICIONAR:
public int AlunoId { get; set; }
public virtual Aluno? Aluno { get; set; }         // FK

public string TipoProva { get; set; }              // "Diagnostica" ou "Progressao"
public string NivelProva { get; set; }             // "Mista" ou "A1"-"C2"

// EXISTENTE:
public DateTime DataCriacao { get; set; }
public int QuantidadeQuestoes { get; set; }
// ... etc
```

**Checklist:**
- [ ] Adicionar 4 propriedades
- [ ] FK AlunoId correctly linked
- [ ] TipoProva enum pronto (string por enquanto)
- [ ] NivelProva string "Mista"/"A1"/etc

**Tempo:** 15 min

---

## Sub-etapa 7.2: Repositório - BuscarPorNivel

### IQuestaoRepositorio.cs - Adicionar assinatura

**Arquivo:** `Fluencia.Repositorio/IQuestaoRepositorio.cs`

```csharp
// ADICIONAR:
Task<List<Questao>> BuscarPorNivel(string nivel, int quantidade, CancellationToken cancellationToken = default);
```

### QuestaoRepositorio.cs - Implementar método

**Arquivo:** `Fluencia.Repositorio/QuestaoRepositorio.cs`

```csharp
public async Task<List<Questao>> BuscarPorNivel(string nivel, int quantidade, CancellationToken cancellationToken = default)
{
    var questoes = await _context.Questoes
        .Where(q => q.Nivel == nivel && q.Ativa)
        .OrderBy(q => EF.Functions.Random())  // Aleatório
        .Take(quantidade)
        .ToListAsync(cancellationToken);
    
    return questoes.Count >= quantidade
        ? questoes
        : throw new InvalidOperationException($"Apenas {questoes.Count} questões disponíveis para {nivel}");
}
```

**Checklist:**
- [ ] Assinatura em interface
- [ ] Implementação em repositório
- [ ] Filtro por Nivel + Ativa
- [ ] OrderBy Random (aleatório)
- [ ] Take(quantidade)
- [ ] Verificar se tem quantidade mínima

**Tempo:** 20 min

---

## Sub-etapa 7.3: Service - ProvaService

### IProvaService.cs - Criar interface

**Arquivo:** `Fluencia.Servicos/IProvaService.cs` (NOVO)

```csharp
using FluenciaAPI.Dominio;

namespace FluenciaAPI.Servicos
{
    public interface IProvaService
    {
        Task<Prova> CriarProvaDiagnostica(int alunoId, CancellationToken cancellationToken = default);
        Task<Prova> CriarProvaProgressao(int alunoId, CancellationToken cancellationToken = default);
        Task<Resultado> FinalizarProva(int provaId, List<int> respostaIds, CancellationToken cancellationToken = default);
    }
}
```

### ProvaService.cs - Criar implementação

**Arquivo:** `Fluencia.Servicos/ProvaService.cs` (NOVO)

```csharp
using FluenciaAPI.Dominio;
using FluenciaAPI.Repositorio;

namespace FluenciaAPI.Servicos
{
    public class ProvaService : IProvaService
    {
        private readonly IQuestaoRepositorio _questaoRepo;
        private readonly IAlunoRepositorio _alunoRepo;
        private readonly IProvaRepositorio _provaRepo;
        private readonly IResultadoRepositorio _resultadoRepo;

        public ProvaService(
            IQuestaoRepositorio questaoRepo,
            IAlunoRepositorio alunoRepo,
            IProvaRepositorio provaRepo,
            IResultadoRepositorio resultadoRepo)
        {
            _questaoRepo = questaoRepo;
            _alunoRepo = alunoRepo;
            _provaRepo = provaRepo;
            _resultadoRepo = resultadoRepo;
        }

        public async Task<Prova> CriarProvaDiagnostica(int alunoId, CancellationToken cancellationToken = default)
        {
            var aluno = await _alunoRepo.BuscarPorIdAsync(alunoId, cancellationToken);
            if (aluno == null) throw new ArgumentException("Aluno não encontrado");
            
            if (aluno.JaFezDiagnostico)
                throw new InvalidOperationException("Aluno já fez diagnóstico");

            var questoes = new List<Questao>();
            var niveis = new[] { "A1", "A2", "B1", "B2", "C1", "C2" };
            
            foreach (var nivel in niveis)
            {
                var q = await _questaoRepo.BuscarPorNivel(nivel, 10, cancellationToken);
                questoes.AddRange(q);
            }

            var prova = new Prova
            {
                AlunoId = alunoId,
                TipoProva = "Diagnostica",
                NivelProva = "Mista",
                QuantidadeQuestoes = questoes.Count,
                DataCriacao = DateTime.Now,
                Questoes = questoes
            };

            return prova;
        }

        public async Task<Prova> CriarProvaProgressao(int alunoId, CancellationToken cancellationToken = default)
        {
            var aluno = await _alunoRepo.BuscarPorIdAsync(alunoId, cancellationToken);
            if (aluno == null) throw new ArgumentException("Aluno não encontrado");
            
            if (!aluno.JaFezDiagnostico)
                throw new InvalidOperationException("Aluno precisa fazer diagnóstico primeiro");

            var questoes = await _questaoRepo.BuscarPorNivel(aluno.NivelAtual, 20, cancellationToken);

            var prova = new Prova
            {
                AlunoId = alunoId,
                TipoProva = "Progressao",
                NivelProva = aluno.NivelAtual,
                QuantidadeQuestoes = questoes.Count,
                DataCriacao = DateTime.Now,
                Questoes = questoes
            };

            return prova;
        }

        public async Task<Resultado> FinalizarProva(int provaId, List<int> respostaIds, CancellationToken cancellationToken = default)
        {
            var prova = await _provaRepo.BuscarPorIdAsync(provaId, cancellationToken);
            if (prova == null) throw new ArgumentException("Prova não encontrada");

            var acertos = 0;
            foreach (var respostaId in respostaIds)
            {
                var resposta = await _questaoRepo.BuscarRespostaPorIdAsync(respostaId, cancellationToken);
                if (resposta?.EhCorreta) acertos++;
            }

            var percentual = (acertos * 100) / prova.QuantidadeQuestoes;
            
            var aluno = await _alunoRepo.BuscarPorIdAsync(prova.AlunoId, cancellationToken);

            // Lógica de nível
            if (prova.TipoProva == "Diagnostica")
            {
                // Primeira vez: identifica nível por percentual
                var nivelMapeado = IdentificarNivelPorPercentual(percentual);
                aluno.NivelDiagnostico = nivelMapeado;
                aluno.NivelAtual = nivelMapeado;
                aluno.JaFezDiagnostico = true;
                aluno.DataDiagnostico = DateTime.Now;
            }
            else if (prova.TipoProva == "Progressao")
            {
                // Progressão: se 80%+, avança
                if (percentual >= 80)
                {
                    aluno.NivelAtual = ProximoNivel(aluno.NivelAtual);
                    // TODO: Gerar Certificado aqui
                }
            }

            await _alunoRepo.AtualizarAsync(aluno, cancellationToken);

            var resultado = new Resultado
            {
                ProvaId = provaId,
                Percentual = percentual,
                DataResultado = DateTime.Now,
                NivelIdentificado = aluno.NivelAtual
            };

            await _resultadoRepo.AdicionarAsync(resultado, cancellationToken);
            return resultado;
        }

        private string IdentificarNivelPorPercentual(int percentual)
        {
            // Lógica: média simples (pode refinar depois)
            if (percentual < 20) return "A1";
            if (percentual < 35) return "A2";
            if (percentual < 50) return "B1";
            if (percentual < 65) return "B2";
            if (percentual < 80) return "C1";
            return "C2";
        }

        private string ProximoNivel(string nivelAtual) => nivelAtual switch
        {
            "A1" => "A2",
            "A2" => "B1",
            "B1" => "B2",
            "B2" => "C1",
            "C1" => "C2",
            _ => "C2"
        };
    }
}
```

**Checklist:**
- [ ] IProvaService.cs criado
- [ ] ProvaService.cs criado
- [ ] CriarProvaDiagnostica: 60 Q (10 cada nível)
- [ ] CriarProvaProgressao: 20 Q nível atual
- [ ] FinalizarProva: lógica de nível + certificado
- [ ] Sem erros de compilação

**Tempo:** 45 min

---

## Sub-etapa 7.4: Controller - ProvaController

### ProvaController.cs - Criar com 3 endpoints

**Arquivo:** `Fluencia.Api/Controllers/ProvaController.cs` (NOVO)

```csharp
using Microsoft.AspNetCore.Mvc;
using FluenciaAPI.Servicos;
using FluenciaAPI.Api.Models;

namespace FluenciaAPI.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ProvaController : ControllerBase
    {
        private readonly IProvaService _provaService;

        public ProvaController(IProvaService provaService)
        {
            _provaService = provaService;
        }

        [HttpPost("diagnostica")]
        public async Task<IActionResult> CriarProvaDiagnostica(CancellationToken cancellationToken)
        {
            var alunoId = int.Parse(User.FindFirst("alunoId")?.Value ?? "0");
            var prova = await _provaService.CriarProvaDiagnostica(alunoId, cancellationToken);
            return Ok(prova);
        }

        [HttpPost("progressao")]
        public async Task<IActionResult> CriarProvaProgressao(CancellationToken cancellationToken)
        {
            var alunoId = int.Parse(User.FindFirst("alunoId")?.Value ?? "0");
            var prova = await _provaService.CriarProvaProgressao(alunoId, cancellationToken);
            return Ok(prova);
        }

        [HttpPost("{provaId}/finalizar")]
        public async Task<IActionResult> FinalizarProva(int provaId, [FromBody] FinalizarProvaModel model, CancellationToken cancellationToken)
        {
            var resultado = await _provaService.FinalizarProva(provaId, model.RespostaIds, cancellationToken);
            return Ok(resultado);
        }
    }
}
```

**Arquivo:** `Fluencia.Api/Models/FinalizarProvaModel.cs` (NOVO)

```csharp
namespace FluenciaAPI.Api.Models
{
    public class FinalizarProvaModel
    {
        public List<int> RespostaIds { get; set; } = new();
    }
}
```

**Checklist:**
- [ ] ProvaController.cs criado
- [ ] FinalizarProvaModel.cs criado
- [ ] 3 endpoints: diagnostica, progressao, finalizar
- [ ] [Authorize] em endpoints
- [ ] Sem erros de compilação

**Tempo:** 25 min

---

## Sub-etapa 7.5: Migration + Database

### Criar Migration

```bash
cd C:\Fluencia\FluenciaAPI
dotnet ef migrations add AddNiveisToAluno --project Fluencia.Repositorio
dotnet ef database update --project Fluencia.Repositorio
```

**Verificar:**
- [ ] Migration file criado
- [ ] Schema: Aluno +4 colunas
- [ ] Schema: Prova +3 colunas
- [ ] Sem erros de aplicação

### Register DI

**Arquivo:** `Fluencia.Api/Program.cs`

```csharp
// Adicionar:
builder.Services.AddScoped<IProvaService, ProvaService>();
```

**Checklist:**
- [ ] Migration aplicada
- [ ] DI registrado
- [ ] dotnet build: 0 erros

**Tempo:** 15 min

---

## Sub-etapa 7.6: Frontend - Cores + Logo

### Importar colors.css global

**Arquivo:** `src/App.jsx`

```jsx
// PRIMEIRA LINHA:
import './styles/colors.css';
import { Logo } from './components/Logo';

// ... resto do código
```

### Criar Logo Component (já feito acima)

**Checklist:**
- [ ] colors.css importado em App.jsx (primeira linha)
- [ ] Logo.jsx criado
- [ ] Logo.module.css criado
- [ ] Imagem art-manha-logo.png na pasta assets
- [ ] npm run build: 0 erros

**Tempo:** 20 min

---

## Sub-etapa 7.7: Frontend - Componentes Prova (5 arquivos)

Os ícones devem ser componentes SVG de `lucide-react` (por exemplo, `Music`, `PartyPopper`, `AlertTriangle`, `Award` e `Download`), separados dos rótulos textuais. Não incluir caracteres pictográficos em mensagens.

### 1. SelecaoProva.jsx (Lógica)

**Arquivo:** `src/paginas/Prova/SelecaoProva.jsx`

```jsx
import { ProvaInicial } from './ProvaInicial';
import { ProvaProgressao } from './ProvaProgressao';

export function SelecaoProva({ aluno }) {
  if (!aluno.JaFezDiagnostico) {
    return <ProvaInicial alunoId={aluno.id} />;
  }
  
  return <ProvaProgressao alunoId={aluno.id} />;
}
```

### 2. ProvaInicial.jsx (60 Q Mistas)

```jsx
import { useState, useEffect } from 'react';
import { provaService } from '../../services/prova';
import styles from './Prova.module.css';

export function ProvaInicial({ alunoId }) {
  const [prova, setProva] = useState(null);
  const [respostas, setRespostas] = useState([]);

  useEffect(() => {
    provaService.criarProvaDiagnostica(alunoId).then(setProva);
  }, [alunoId]);

  if (!prova) return <p>Carregando prova...</p>;

  return (
    <div className={styles.container}>
      <h2>Prova Diagnóstica - Conhecer seu Nível</h2>
      <p className={styles.info}>Esta prova avalia seus conhecimentos em todos os níveis</p>
      <div className={styles.prova}>
        {prova.questoes?.map((q, i) => (
          <div key={q.id} className={styles.questao}>
            <h4>Questão {i + 1} de {prova.questoes.length}</h4>
            <p>{q.enunciado}</p>
            {/* Renderizar opções */}
          </div>
        ))}
      </div>
    </div>
  );
}
```

### 3. ProvaProgressao.jsx (20 Q Nível)

```jsx
import { useState, useEffect } from 'react';
import { provaService } from '../../services/prova';
import styles from './Prova.module.css';

export function ProvaProgressao({ alunoId }) {
  const [prova, setProva] = useState(null);

  useEffect(() => {
    provaService.criarProvaProgressao(alunoId).then(setProva);
  }, [alunoId]);

  if (!prova) return <p>Carregando prova...</p>;

  return (
    <div className={styles.container}>
      <h2>Prova {prova.nivelProva}</h2>
      <p>Responda as 20 questões para avançar</p>
      {/* Similar a ProvaInicial */}
    </div>
  );
}
```

### 4. ResultadoProva.jsx (Exibir Resultado)

```jsx
import styles from './Prova.module.css';

export function ResultadoProva({ resultado, prova, aluno }) {
  const passou = resultado.percentual >= 80;

  return (
    <div className={styles.resultado}>
      <h2>{passou ? 'Parabéns!' : 'Quase lá'}</h2>
      <p className={styles.percentual}>{resultado.percentual}%</p>
      <p className={styles.message}>
        {passou 
          ? `Você avançou para ${prova.nivelProva}!`
          : `Continue em ${aluno.nivelAtual}`}
      </p>
      {passou && prova.tipo === 'Progressao' && (
        <button className={styles.btnPrimary}>Download Certificado</button>
      )}
    </div>
  );
}
```

### 5. IndicadorNivel.jsx (Badge)

```jsx
import styles from './Prova.module.css';

export function IndicadorNivel({ nivel, certificados }) {
  return (
    <div className={styles.indicador}>
      <h3>NÍVEL ATUAL: <span className={styles.nivel}>{nivel}</span></h3>
      <p>Certificados: {certificados.length} ({certificados.join(', ')})</p>
    </div>
  );
}
```

### prova.js (Service Axios)

**Arquivo:** `src/services/prova.js`

```javascript
import axios from 'axios';

const API = 'http://localhost:5177/api/prova';

export const provaService = {
  criarProvaDiagnostica: async (alunoId) => {
    const { data } = await axios.post(`${API}/diagnostica`);
    return data;
  },

  criarProvaProgressao: async (alunoId) => {
    const { data } = await axios.post(`${API}/progressao`);
    return data;
  },

  finalizarProva: async (provaId, respostaIds) => {
    const { data } = await axios.post(`${API}/${provaId}/finalizar`, { respostaIds });
    return data;
  }
};
```

### Prova.module.css

**Arquivo:** `src/paginas/Prova/Prova.module.css`

```css
.container {
  background-color: var(--color-neutral);
  padding: 32px;
  border-radius: 8px;
  max-width: 800px;
  margin: 0 auto;
}

.prova {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.questao {
  background-color: var(--color-neutral-light);
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid var(--color-primary);
}

.questao h4 {
  color: var(--color-primary);
  margin-bottom: 12px;
}

.resultado {
  text-align: center;
  padding: 40px;
  background-color: var(--color-neutral-light);
  border-radius: 8px;
}

.percentual {
  font-size: 48px;
  font-weight: bold;
  color: var(--color-primary);
  margin: 20px 0;
}

.indicador {
  background-color: var(--color-accent-light);
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid var(--color-primary);
  margin-bottom: 20px;
}

.indicador .nivel {
  color: var(--color-primary);
  font-weight: bold;
}

.info {
  color: var(--color-text-light);
  font-size: 14px;
  margin-bottom: 20px;
}

.btnPrimary {
  background-color: var(--color-primary);
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  margin-top: 20px;
}

.btnPrimary:hover {
  background-color: var(--color-primary-dark);
}
```

**Checklist:**
- [ ] SelecaoProva.jsx (lógica condicional)
- [ ] ProvaInicial.jsx (60 Q)
- [ ] ProvaProgressao.jsx (20 Q)
- [ ] ResultadoProva.jsx (exibição)
- [ ] IndicadorNivel.jsx (badge)
- [ ] prova.js (service)
- [ ] Prova.module.css (estilos com vars)
- [ ] npm run build: 0 erros

**Tempo:** 60 min

---

## Sub-etapa 7.8: Integração App.jsx

**Arquivo:** `src/App.jsx`

```jsx
// ADICIONAR imports no topo:
import './styles/colors.css';  // PRIMEIRA LINHA!
import { Logo } from './components/Logo';
import { SelecaoProva } from './paginas/Prova/SelecaoProva';
import { IndicadorNivel } from './paginas/Prova/IndicadorNivel';

// No JSX do App:
<header>
  <Logo />  {/* Logo ART MANHA */}
</header>

// No routing:
<Route path="/prova" element={<SelecaoProva aluno={aluno} />} />

// No painel:
<IndicadorNivel nivel={aluno.nivelAtual} certificados={aluno.certificados} />
```

**Checklist:**
- [ ] colors.css importado (1ª linha)
- [ ] Logo importado e renderizado
- [ ] SelecaoProva integrado
- [ ] IndicadorNivel visível
- [ ] npm run build: 0 erros

**Tempo:** 15 min

---

## Critérios de Saída (Etapa 7)

- [ ] `dotnet build`: 0 erros
- [ ] `npm run build`: 0 erros
- [ ] Migration aplicada
- [ ] Logo visível em todas páginas
- [ ] Colors.css em uso (vars)
- [ ] 5 componentes prova funcionando
- [ ] Service prova.js chamando API
- [ ] Sem quebra em FL-001, FL-002, FL-003

---

**Documento:** 06-plan.md (FL-004)  
**Status:** [OK] COMPLETO

**Próxima:** Etapa 7 (Execução) - 3h 35min de codificação
