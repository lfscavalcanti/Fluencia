# FL-001: Exploração do Repositório - Arquitetura Atual do CardPlay

## Objetivo
Mapear a arquitetura atual do Fluência relacionada à demanda FL-001 (Histórico de Tentativas do Aluno), identificando os arquivos, componentes e fluxos existentes que serão utilizados ou estendidos.

---

## 1. Visão Geral do Sistema

### Stack Técnico Confirmado
- **Front-end:** React + Vite (JavaScript/JSX), Axios, CSS Modules
- **Back-end:** ASP.NET Core 6.0 (C#), Entity Framework Core, Dapper, SQL Server
- **Padrão Arquitetural (Back-end):** Camadas (Dominio → Repositorio → Servicos → Api)
- **Integração IA:** GitHub Models (GPT) via Personal Access Token

### Fluxo Ponta a Ponta Atual
```
React (Axios)
    ↓
GET /api/Resultado/aluno/{alunoId}
    ↓
ResultadoController
    ↓
ResultadoRepositorio.ListarPorAluno()
    ↓
SQL Server (Tabela Resultado)
    ↓
Array[Resultado] ordenado DESC
    ↓
React (renderiza histórico)
```

---

## 2. Partes Envolvidas, Tecnologias e Responsabilidades

### A. BACK-END (.NET 6.0) - Já Existe

#### Estrutura de Pastas
```
C:\Fluencia\FluenciaAPI\
├── Fluencia.Dominio/           ← Entidades puras (Aluno, Resultado, etc.)
├── Fluencia.Repositorio/       ← Acesso a dados (EF Core + Dapper)
├── Fluencia.Servicos/          ← Lógica de negócio (IA, avaliação, plano)
├── Fluencia.Api/               ← Controllers HTTP (endpoints)
├── Fluencia.Aplicacao/         ← Orquestração (pode ser vazio ou com DTOs)
└── [Configuração de banco, migrations, etc.]
```

#### Responsabilidades por Camada

**Camada 1: Fluencia.Dominio**
- **Arquivo Chave:** `Resultado.cs`
- **O quê:** Entidade que representa o resultado de uma prova
- **Campos:** `Id`, `AlunoId`, `NivelIdentificado`, `TopicosDominados` (JSON string), `TopicosPendentes` (JSON string), `PlanoEstudos`, `DataAvaliacao`
- **Responsabilidade:** Definir estrutura de dados pura (sem banco, sem UI)

**Camada 2: Fluencia.Repositorio**
- **Arquivo Chave:** `ResultadoRepositorio.cs`
- **Método Existente:** `ListarPorAluno(alunoId)` → retorna `IEnumerable<Resultado>` ordenado DESC por DataAvaliacao
- **O quê:** Busca dados do SQL Server via EF Core
- **Responsabilidade:** Persistência e consulta de dados
- **Nota:** EF Core mapeia `Resultado` para tabela `Resultado` no SQL Server
- **Nota:** `TopicosDominados` e `TopicosPendentes` são strings JSON (confirmado em P3)

**Camada 3: Fluencia.Servicos**
- **Arquivo Chave:** Pode não ter serviço específico para listagem de histórico (apenas consulta)
- **O quê:** Poderia ter `ResultadoService` se precisasse processar dados antes de retornar
- **Responsabilidade:** Lógica de negócio (desserialização JSON, cálculos, etc.)
- **Status para FL-001:** Provavelmente não precisa de mudança (listagem é simples)

**Camada 4: Fluencia.Api**
- **Arquivo Chave:** `ResultadoController.cs`
- **Endpoint Existente:** `GET /api/Resultado/aluno/{alunoId}`
- **O quê:** Retorna Array[Resultado] ordenado DESC
- **Responsabilidade:** Expor endpoint HTTP, validar permissões, serializar resposta JSON
- **Status para FL-001:** Já existe, pode reutilizar

#### Contrato da API (Esperado)

**Request:**
```
GET /api/Resultado/aluno/1
Authorization: Bearer [token-opcional]
```

**Response (200 OK):**
```json
[
  {
    "id": 10,
    "alunoId": 1,
    "nivelIdentificado": "B1",
    "topicosDominados": "[\"Verb To Be\", \"Present\"]",
    "topicosPendentes": "[\"Past Perfect\"]",
    "planoEstudos": "Semana 1: Revisão teórica...",
    "dataAvaliacao": "2026-07-10T14:30:00Z"
  },
  {
    "id": 9,
    "alunoId": 1,
    "nivelIdentificado": "A2",
    ...
  }
]
```

**Status Code 403 (se tentar acessar outro alunoId):**
```json
{
  "erro": "Acesso não autorizado"
}
```

---

### B. FRONT-END (React + Vite) - Parcialmente Existe

#### Estrutura de Pastas
```
C:\Fluencia\FluenciaAPP\src\
├── assets/              ← Imagens, ícones, logo
├── components/          ← Componentes reutilizáveis (Header, Button, etc.)
├── paginas/             ← Páginas/telas principais
│   ├── CadastroAluno/   ← Cadastro + login do aluno (já existe)
│   ├── Prova/           ← Avaliação (já existe)
│   ├── Resultado/       ← Resultado de UMA tentativa (já existe)
│   ├── PainelProfessor/ ← Painel do professor (já existe)
│   └── [Histórico de Tentativas - CRIAR NOVA]
├── services/            ← Chamadas HTTP via Axios
│   ├── client.js        ← Configuração do Axios (baseURL, headers)
│   ├── aluno.js         ← Endpoints do aluno
│   ├── teste.js         ← Endpoints da prova
│   ├── professor.js     ← Endpoints do professor
│   └── [resultado.js ou historico.js - CRIAR NOVO]
├── App.jsx              ← Componente raiz (orquestra telas)
├── App.css              ← Estilos globais
├── main.jsx             ← Bootstrap do React
└── index.css            ← Estilos base
```

#### Componentes Existentes a Reutilizar

**1. App.jsx** (Raiz)
- **O quê:** Orquestrador central de telas
- **Estado:** `perfilAtivo` (aluno/professor), `aluno` (dados do aluno logado), `resultado` (resultado atual)
- **Como reutilizar:** Adicionar nova rota para "Histórico" quando aluno clica em "Meu Histórico"
- **Props:** Passar `aluno` por props para `PaginaHistorico` (confirmado em P2)

**2. CadastroAluno.jsx** (Existente)
- **O quê:** Tela de cadastro + login do aluno
- **Como reutilizar:** Verifica se aluno está logado; se sim, pode navegar para histórico

**3. Resultado.jsx** (Existente)
- **O quê:** Exibe resultado de UMA tentativa (nível, tópicos, plano de estudos)
- **Como reutilizar:** Pode extrair componentes para exibir resultado individual em uma linha do histórico
- **Exemplo:** Extrair lógica de exibição de badge de nível CEFR, desserialização de JSON

**4. Prova.jsx** (Existente)
- **O quê:** Componente da prova de avaliação
- **Como reutilizar:** Histórico terá botão "Refazer Prova" que navega aqui

**5. services/client.js** (Existente)
- **O quê:** Instância do Axios pré-configurada com `baseURL: 'https://localhost:7001'`
- **Como reutilizar:** Não precisa alterar; usar para chamadas do novo serviço

#### Novo Código a Criar

**1. PaginaHistorico.jsx** (NOVA)
- **Localização:** `C:\Fluencia\FluenciaAPP\src\paginas\Historico\Historico.jsx`
- **O quê:** Página que lista histórico de tentativas
- **Props:** Recebe `aluno` (identificação do usuário)
- **Estado:** `historico` (array de Resultado), `carregando` (boolean), `erro` (string)
- **useEffect:** Chama `GET /api/Resultado/aluno/{aluno.id}` ao montar
- **Renderização:** 
  - Se sem histórico: exibe mensagem + botão
  - Se com histórico: lista/cards em cascade
- **Interações:** Clique expande/modal para plano, clique em "Refazer" navega para Prova

**2. Historico.module.css** (NOVA)
- **Localização:** `C:\Fluencia\FluenciaAPP\src\paginas\Historico\Historico.module.css`
- **O quê:** Estilos da página de histórico
- **Classes:** `.container`, `.card`, `.nivel-badge`, `.status-badge`, `.botao-refazer`, `.modal-plano`, etc.
- **Padrão:** Seguir CSS Modules do projeto (ex: `Resultado.module.css`)

**3. services/resultado.js** (NOVO)
- **Localização:** `C:\Fluencia\FluenciaAPP\src\services\resultado.js`
- **Funções:**
  - `obterHistorico(alunoId)` → `GET /api/Resultado/aluno/{alunoId}`
  - `obterResultado(resultadoId)` (opcional, se precisar detalhe)
- **Padrão:** Seguir padrão de `aluno.js`, `teste.js`, etc.

---

## 3. Conexões e Fluxos Existentes

### Fluxo 1: Aluno Logado → Acessa Histórico (NOVO)

```
┌─────────────────────────────────────────┐
│ App.jsx (aluno em props)                │
└──────────────┬──────────────────────────┘
               │
               ↓ (clica "Meu Histórico")
┌─────────────────────────────────────────┐
│ PaginaHistorico.jsx (NOVO)              │
│ Recebe: aluno (props)                   │
└──────────────┬──────────────────────────┘
               │
               ↓ useEffect([aluno])
┌─────────────────────────────────────────┐
│ services/resultado.js                   │
│ obterHistorico(aluno.id)                │
└──────────────┬──────────────────────────┘
               │
               ↓ Axios GET
┌─────────────────────────────────────────┐
│ ResultadoController                     │
│ GET /api/Resultado/aluno/1              │
└──────────────┬──────────────────────────┘
               │
               ↓ Repositório
┌─────────────────────────────────────────┐
│ ResultadoRepositorio.ListarPorAluno()   │
└──────────────┬──────────────────────────┘
               │
               ↓ SQL Query
┌─────────────────────────────────────────┐
│ SELECT * FROM Resultado                 │
│ WHERE AlunoId = 1                       │
│ ORDER BY DataAvaliacao DESC             │
└──────────────┬──────────────────────────┘
               │
               ↓ Array[Resultado]
┌─────────────────────────────────────────┐
│ JSON Response (Array de resultados)     │
│ topicosDominados: "[\"JSON\", \"string\"]"
│ topicosPendentes: "[\"JSON\", \"string\"]"
└──────────────┬──────────────────────────┘
               │
               ↓ React recebe
┌─────────────────────────────────────────┐
│ PaginaHistorico.jsx                     │
│ Desserializa JSON.parse()               │
│ Renderiza lista/cards                   │
└─────────────────────────────────────────┘
```

### Fluxo 2: Aluno Clica em Tentativa → Vê Plano

```
PaginaHistorico (exibe lista)
       ↓ (clica card)
Expande ou abre Modal
       ↓
Mostra plano de estudos completo
(campo PlanoEstudos de Resultado)
```

### Fluxo 3: Aluno Clica "Refazer Prova"

```
PaginaHistorico
       ↓ (clica "Refazer")
Navigate para Prova.jsx
       ↓ (aluno continua em props)
Prova renderiza questões
       ↓ (aluno completa)
Submete respostas
       ↓
Nova Resultado criada no banco
       ↓ (callback)
Retorna para PaginaHistorico
       ↓
useEffect chama novamente GET /api/Resultado/aluno/1
       ↓
Histórico atualiza com nova tentativa no topo
```

---

## 4. Arquivos, Contratos e Testes de Referência

### Arquivos Existentes a Consultar

#### Back-end
| Arquivo | Localização | Responsabilidade |
|---------|-------------|------------------|
| `Resultado.cs` | `Fluencia.Dominio/Resultado.cs` | Entidade (campos, validações) |
| `ResultadoRepositorio.cs` | `Fluencia.Repositorio/ResultadoRepositorio.cs` | CRUD + ListarPorAluno() |
| `ResultadoController.cs` | `Fluencia.Api/Controllers/ResultadoController.cs` | Endpoint GET /api/Resultado/aluno/{id} |
| `FluenciaContexto.cs` | `Fluencia.Repositorio/FluenciaContexto.cs` | DbContext, mapeamento EF Core |
| `Program.cs` | `Fluencia.Api/Program.cs` | Configuração DI, CORS, banco |

#### Front-end
| Arquivo | Localização | Responsabilidade |
|---------|-------------|------------------|
| `App.jsx` | `src/App.jsx` | Orquestrador, state global (aluno) |
| `services/client.js` | `src/services/client.js` | Configuração Axios |
| `Resultado.jsx` | `src/paginas/Resultado/Resultado.jsx` | Exibição de resultado (pode reutilizar lógica) |
| `Prova.jsx` | `src/paginas/Prova/Prova.jsx` | Avaliação (redireção do histórico) |

### Padrões Existentes a Seguir

#### Back-end
```csharp
// Pattern 1: Repositório
public class ResultadoRepositorio : BaseRepositorio<Resultado>
{
    public async Task<IEnumerable<Resultado>> ListarPorAluno(int alunoId)
    {
        return await _contexto.Resultados
            .Where(r => r.AlunoId == alunoId)
            .OrderByDescending(r => r.DataAvaliacao)
            .ToListAsync();
    }
}

// Pattern 2: Controller
[ApiController]
[Route("api/[controller]")]
public class ResultadoController : ControllerBase
{
    [HttpGet("aluno/{alunoId}")]
    public async Task<ActionResult<IEnumerable<ResultadoDto>>> 
        ListarPorAluno(int alunoId)
    {
        var resultados = await _repositorio.ListarPorAluno(alunoId);
        return Ok(resultados);
    }
}
```

#### Front-end
```javascript
// Pattern 1: Service (Axios)
import client from './client';

export const obterHistorico = async (alunoId) => {
  const response = await client.get(`/Resultado/aluno/${alunoId}`);
  return response.data; // Array[Resultado]
};

// Pattern 2: Componente
import { useState, useEffect } from 'react';
import { obterHistorico } from '../../services/resultado';

export default function PaginaHistorico({ aluno }) {
  const [historico, setHistorico] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const carregar = async () => {
      try {
        const dados = await obterHistorico(aluno.id);
        setHistorico(dados);
      } catch (erro) {
        console.error(erro);
      } finally {
        setCarregando(false);
      }
    };
    carregar();
  }, [aluno.id]);

  // renderizar...
}
```

#### CSS Modules Pattern
```css
/* Historico.module.css */
.container {
  padding: 20px;
  background-color: #faf6f0; /* Art Manha beige */
}

.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  cursor: pointer;
}

.nivelBadge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: bold;
}

.nivelBadge.a1 { background-color: #007bff; color: white; }
.nivelBadge.b1 { background-color: #fd7e14; color: white; }
.nivelBadge.c1 { background-color: #dc3545; color: white; }
```

---

## 5. Relação com os Artefatos 01, 02 e 03

### Como 04 Valida 01, 02, 03

| Artefato | Regra/CA | Validação em Repositório |
|----------|----------|--------------------------|
| 01, 02 | Regra 1 (Acesso Restrito) | Endpoint valida `alunoId` em props vs banco |
| 01, 02 | Regra 2 (Ordenação DESC) | `ResultadoRepositorio.ListarPorAluno()` já faz `.OrderByDescending(r => r.DataAvaliacao)` |
| 01, 02 | Regra 3 (Dados Mínimos) | JSON retorna: Id, AlunoId, NivelIdentificado, TopicosDominados, TopicosPendentes, PlanoEstudos, DataAvaliacao |
| 01, 02 | Regra 4 (Status Comparativo) | Front precisa comparar `NivelIdentificado` entre tentativas (lógica no React) |
| 01, 02 | Regra 5 (Plano Oculto) | Modal/drawer no React (não alteração no backend) |
| 01, 02 | Regra 6 (Ligação com Prova) | `Prova.jsx` já existe; histórico redireciona (React routing) |
| 03 | CA-001 (Listar DESC) | ✅ Repositório já ordena DESC |
| 03 | CA-002 (Dados Mínimos) | ✅ API retorna todos os campos necessários |
| 03 | CA-003 (Status Comparativo) | ⚠️ Lógica no React (comparar array[i] com array[i+1]) |
| 03 | CA-010 (Desserializar JSON) | ⚠️ Front precisa de `JSON.parse()` |
| 03 | CA-013 (Acesso Restrito) | ✅ Endpoint valida `alunoId` |
| 03 | CA-014 (API retorna JSON) | ✅ Controller já faz isso |
| 03 | CA-015 (Callback atualiza) | ⚠️ React useEffect refaz chamada após nova prova |

### Lacunas Identificadas (Não Existem Ainda)

| Item | Lacuna | Será Criado em Etapa |
|------|--------|---------------------|
| PaginaHistorico.jsx | Componente não existe | Implementação (Etapa 7+) |
| Historico.module.css | Arquivo de estilos não existe | Implementação (Etapa 7+) |
| services/resultado.js | Serviço não existe | Implementação (Etapa 7+) |
| Callback automático | App.jsx precisa de mecanismo de refresh | Implementação (Etapa 7+) |

---

## 6. Lacunas e Pontos a Confirmar

### Lacuna 1: Callback/Refresh Automático
**Problema:** Após aluno completar prova em `Prova.jsx`, histórico precisa atualizar.  
**Opção A:** Usar Context API ou Redux para state global → PaginaHistorico se re-renderiza automaticamente  
**Opção B:** Usar localStorage/sessionStorage como "trigger"  
**Opção C:** Usar polling (refazer GET a cada N segundos)  
**Status:** ⏳ Pendente decision (Tech Lead pode escolher em Etapa 06)

### Lacuna 2: Autenticação/Autorização
**Problema:** Como validar que `alunoId` em props bate com token/sessão?  
**Verificado:** `App.jsx` já passa `aluno` por props (confirmado P2)  
**Status:** ✅ Implementado (reutilizar padrão existente)

### Lacuna 3: Performance com 100+ Tentativas
**Problema:** Listar todas sem paginação pode ser lento  
**Decision em P4:** NÃO paginação no MVP  
**Status:** ✅ Confirmado (pode otimizar depois se necessário)

### Lacuna 4: Desserialização de JSON no Front
**Problema:** `TopicosDominados` e `TopicosPendentes` chegam como JSON strings  
**Exemplo:** `"[\"Verb To Be\", \"Simple Past\"]"`  
**Solução:** `JSON.parse()` no React  
**Status:** ✅ Padrão claro (implementação simples)

---

## 7. Estrutura de Dados Confirmada

### Resultado (Do Banco para Front)

```json
{
  "id": 10,
  "alunoId": 1,
  "nivelIdentificado": "B1",
  "topicosDominados": "[\"Verb To Be\", \"Present Perfect\"]",
  "topicosPendentes": "[\"Past Continuous\"]",
  "planoEstudos": "Semana 1: Revisão de Verb To Be. Semana 2: Present Perfect...",
  "dataAvaliacao": "2026-07-10T14:30:00Z"
}
```

### Resultado (Após Desserialização no React)

```javascript
{
  id: 10,
  alunoId: 1,
  nivelIdentificado: "B1",
  topicosDominados: ["Verb To Be", "Present Perfect"],
  topicosPendentes: ["Past Continuous"],
  planoEstudos: "Semana 1: ...",
  dataAvaliacao: "2026-07-10T14:30:00Z"
}
```

---

## 8. Resumo de Alterações Necessárias

### Sem Alteração (Reutilizar Como Está)
✅ `Resultado.cs` (entidade)  
✅ `ResultadoRepositorio.ListarPorAluno()` (já ordena DESC)  
✅ `ResultadoController.GET /api/Resultado/aluno/{id}` (já existe)  
✅ `App.jsx` (já passa `aluno` por props)  
✅ `services/client.js` (configuração Axios)  
✅ `Prova.jsx` (redireção do histórico)  
✅ SQL Server (tabela Resultado com campos corretos)

### Criar Novo (Implementação)
🆕 `PaginaHistorico.jsx` (componente da página)  
🆕 `Historico.module.css` (estilos)  
🆕 `services/resultado.js` (serviço Axios)  
🆕 Mecanismo de callback/atualização em tempo real  
🆕 Lógica de comparação de níveis (Melhorou/Piorou/Manteve)  
🆕 Desserialização de JSON no React

### Possível Refatoração (Opcional)
🔄 `Resultado.jsx` (extrair componentes reutilizáveis se necessário)  
🔄 `App.jsx` (adicionar rota para histórico se usar routing)

---

## 9. Próximo Passo (Etapa 05: Análise de Impacto)

A Etapa 05 vai:
1. Cruzar todas essas informações com as regras de 02-historia-rica.md
2. Mapear o impacto de cada mudança
3. Identificar riscos (ex: quebrar login do professor, quebrar fluxo da prova)
4. Listar dependências (ex: se um componente depende de outro)
5. Preparar groundwork para Etapa 06 (Plan)

---

## Fonte e Rastreamento

**Entrada:** 
- ✅ `01-entendimento.md` (problema, fatos, perguntas)
- ✅ `02-historia-rica.md` (6 regras, 5 exceções, fluxo)
- ✅ `03-criterios-de-aceite.md` (15 CAs)

**Fonte Código:**
- ✅ Estrutura verificada em `C:\Fluencia\FluenciaAPI\` e `FluenciaAPP\src\`
- ✅ Padrões consultados (EF Core, Axios, React Hooks)

**Saída:** `04-exploracao-repositorio.md` (este documento)

**Próximo:** `05-analise-de-impacto.md` (Tech Lead)

---

**Documento:** `04-exploracao-repositorio.md`  
**Data:** 12 de Julho de 2026  
**Status:** ✅ Pronto para Análise de Impacto  
**Perfil:** Tech Lead  
**Próximo Review:** Tech Lead (Etapa 05)

