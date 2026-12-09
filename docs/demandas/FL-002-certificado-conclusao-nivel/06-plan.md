# FL-002: Plano de Implementação - Certificado de Conclusão de Nível

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 6 - Tech Lead)

---

## 🎯 Objetivo

Decompor FL-002 em 8 sub-etapas pequenas, ordenadas e testáveis.

---

## 📋 8 Sub-etapas de Implementação

### 🔵 Sub-etapa 06-01: Criar Entidade `Certificado.cs`

**Ação:** Criar modelo de dados no backend

**Arquivo:** `Fluencia.Dominio\Entidades\Certificado.cs`

```csharp
public class Certificado
{
    public int Id { get; set; }
    public int AlunoId { get; set; }
    public string Nivel { get; set; } // A1-C2
    public DateTime DataConclusao { get; set; }
    public DateTime DataEmissao { get; set; }
    public string CodigoUnico { get; set; } // FL-YYYY-NN-XXXXX
    public string StatusAprovacao { get; set; } // "aprovado"
    public string PdfUrl { get; set; }
    
    // FK
    public Aluno Aluno { get; set; }
}
```

**Critério de Sucesso:**
- ✅ Arquivo criado
- ✅ Propriedades corretas
- ✅ Sem erros de compilação

**Tempo:** 5 min

---

### 🔵 Sub-etapa 06-02: Criar Repositório `CertificadoRepositorio`

**Ação:** Implementar data access layer

**Arquivo:** `Fluencia.Repositorio\CertificadoRepositorio.cs`

```csharp
public class CertificadoRepositorio : BaseRepositorio<Certificado>, ICertificadoRepositorio
{
    public async Task<Certificado> BuscarPorAlunoNivel(int alunoId, string nivel)
    {
        // SELECT * FROM Certificados WHERE AlunoId = ? AND Nivel = ?
    }
    
    public async Task<IEnumerable<Certificado>> ListarPorAluno(int alunoId)
    {
        // SELECT * FROM Certificados WHERE AlunoId = ? ORDER BY Nivel
    }
}

public interface ICertificadoRepositorio : IRepositorio<Certificado>
{
    Task<Certificado> BuscarPorAlunoNivel(int alunoId, string nivel);
    Task<IEnumerable<Certificado>> ListarPorAluno(int alunoId);
}
```

**Critério de Sucesso:**
- ✅ Interface criada
- ✅ Implementação herda BaseRepositorio
- ✅ 2 métodos customizados
- ✅ Sem erros de compilação

**Tempo:** 10 min

---

### 🔵 Sub-etapa 06-03: Criar `PDFService` (Gerador PDF)

**Ação:** Implementar geração de PDF com iTextSharp

**Arquivo:** `Fluencia.Servicos\PDFService.cs`

```csharp
public class PDFService
{
    public byte[] GerarCertificadoPDF(Certificado certificado, Aluno aluno)
    {
        // Usar iTextSharp para gerar PDF profissional
        // 1. Criar documento
        // 2. Adicionar logo/background
        // 3. Adicionar dados (nome, nível, data, código)
        // 4. Retornar bytes
        
        var pdfBytes = document.ToByteArray();
        return pdfBytes;
    }
}
```

**Critério de Sucesso:**
- ✅ PDF gerado com dados corretos
- ✅ Design profissional (logo, cores)
- ✅ Sem erros ao gerar
- ✅ PDF válido (pode abrir)

**Tempo:** 30 min (maior complexidade)

---

### 🔵 Sub-etapa 06-04: Criar `CertificadoService` (Orquestração)

**Ação:** Implementar lógica de negócio

**Arquivo:** `Fluencia.Servicos\CertificadoService.cs`

```csharp
public class CertificadoService
{
    public async Task<Certificado> GerarCertificado(int alunoId, string nivel)
    {
        // 1. Verificar se já existe (D1)
        var existente = await _repo.BuscarPorAlunoNivel(alunoId, nivel);
        if (existente != null) return existente; // Reutilizar
        
        // 2. Criar novo certificado
        var aluno = await _alunoRepo.BuscarPorId(alunoId);
        var certificado = new Certificado
        {
            AlunoId = alunoId,
            Nivel = nivel,
            CodigoUnico = GerarCodigoUnico(nivel),
            DataConclusao = DateTime.Now,
            DataEmissao = DateTime.Now,
            StatusAprovacao = "aprovado"
        };
        
        // 3. Gerar PDF
        var pdfBytes = _pdfService.GerarCertificadoPDF(certificado, aluno);
        certificado.PdfUrl = SalvarPDF(pdfBytes, certificado.CodigoUnico);
        
        // 4. Salvar
        await _repo.Adicionar(certificado);
        await _repo.SaveAsync();
        
        return certificado;
    }
    
    private string GerarCodigoUnico(string nivel)
    {
        // FL-2026-B1-00001
        var ano = DateTime.Now.Year;
        var sequencial = GerarSequencial(nivel);
        return $"FL-{ano}-{nivel}-{sequencial:D5}";
    }
}
```

**Critério de Sucesso:**
- ✅ Detecta existente (reutiliza)
- ✅ Gera código único
- ✅ Chama PDFService
- ✅ Salva no DB
- ✅ Sem erros

**Tempo:** 15 min

---

### 🔵 Sub-etapa 06-05: Integrar `CertificadoService` em `ResultadoService`

**Ação:** Trigger automático quando 80%+

**Arquivo:** `Fluencia.Servicos\ResultadoService.cs` (MODIFICAR)

```csharp
public async Task<Resultado> ProcessarResultado(int provaId, int alunoId)
{
    var resultado = new Resultado { ... };
    
    // FL-002: Se elegível (80%+), gerar certificado
    if (resultado.PercentualAcertos >= 80)
    {
        try
        {
            await _certificadoService.GerarCertificado(alunoId, resultado.NivelIdentificado);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Erro ao gerar certificado: {ex.Message}");
            // Não bloqueia resultado
        }
    }
    
    return resultado;
}
```

**Critério de Sucesso:**
- ✅ Try/catch implementado
- ✅ Não bloqueia resultado
- ✅ Log de erro
- ✅ Teste com aluno 80%+

**Tempo:** 10 min

---

### 🔴 Sub-etapa 06-06: Criar `CertificadoController` (Endpoints)

**Ação:** Implementar API endpoints

**Arquivo:** `Fluencia.Api\Controllers\CertificadoController.cs`

```csharp
[ApiController]
[Route("api/[controller]")]
public class CertificadoController : ControllerBase
{
    [HttpGet("meus")]
    public async Task<IActionResult> ListarMeus()
    {
        // GET /api/certificado/meus
        // Retorna lista de certificados do aluno logado
    }
    
    [HttpGet("{id}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        // GET /api/certificado/1
    }
    
    [HttpGet("{id}/pdf")]
    public async Task<IActionResult> BaixarPDF(int id)
    {
        // GET /api/certificado/1/pdf
        // Retorna arquivo PDF para download
    }
    
    [HttpPost("{id}/reemitir")]
    public async Task<IActionResult> Reemitir(int id)
    {
        // POST /api/certificado/1/reemitir
    }
}
```

**Critério de Sucesso:**
- ✅ 4 endpoints implementados
- ✅ Autorização (aluno pode ver apenas seus certs)
- ✅ Erro handling (404, 403, etc)
- ✅ Teste com curl/Postman

**Tempo:** 15 min

---

### 🟢 Sub-etapa 06-07: Criar Frontend `certificado.js` + `MeusCertificados.jsx`

**Ação:** Implementar componente React e service

**Arquivos:**
- `src/services/certificado.js`
- `src/paginas/MeusCertificados/MeusCertificados.jsx`
- `src/paginas/MeusCertificados/MeusCertificados.module.css`

```javascript
// certificado.js
export const obterMeusCertificados = async (alunoId) => {
  const response = await HttpClient.get(`/api/certificado/meus`);
  return response.data || [];
};

export const baixarCertificadoPDF = async (certificadoId) => {
  window.open(`/api/certificado/${certificadoId}/pdf`, '_blank');
};

// MeusCertificados.jsx
export default function MeusCertificados({ aluno }) {
  const [certificados, setCertificados] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!aluno?.id) return;
    const carregar = async () => {
      const certs = await obterMeusCertificados(aluno.id);
      setCertificados(certs);
      setCarregando(false);
    };
    carregar();
  }, [aluno?.id]);

  return (
    <div className={styles.container}>
      <h1>Meus Certificados</h1>
      {certificados.map(cert => (
        <div key={cert.id} className={styles.card}>
          <h2>{cert.nivel}</h2>
          <p>{new Date(cert.dataConclusao).toLocaleDateString('pt-BR')}</p>
          <button onClick={() => baixarCertificadoPDF(cert.id)}>
            Baixar PDF
          </button>
        </div>
      ))}
    </div>
  );
}
```

**Critério de Sucesso:**
- ✅ Service criado (Axios)
- ✅ Componente carrega certificados
- ✅ Botão download funciona
- ✅ CSS responsivo
- ✅ Sem erros de lint

**Tempo:** 20 min

---

### 🟡 Sub-etapa 06-08: Integração em `App.jsx` + Testes Básicos

**Ação:** Adicionar rota e testar fluxo completo

**Arquivo:** `src/App.jsx` (MODIFICAR)

```javascript
{aluno && (
  <Route path="/certificados" element={<MeusCertificados aluno={aluno} />} />
)}
```

**Testes Básicos:**
1. ✅ Aluno faz prova (80%+)
2. ✅ Certificado criado no DB
3. ✅ Acessa "/certificados"
4. ✅ Lista certificado
5. ✅ Download PDF funciona
6. ✅ PDF tem dados corretos

**Critério de Sucesso:**
- ✅ Rota adicionada
- ✅ Fluxo end-to-end funciona
- ✅ Sem console errors
- ✅ PDF válido

**Tempo:** 15 min

---

## 📊 Resumo de Sub-etapas

| Sub | Descrição | Tempo | Complexidade |
|-----|-----------|-------|--------------|
| 06-01 | Entidade Certificado | 5 min | ✅ Baixa |
| 06-02 | Repositório | 10 min | ✅ Baixa |
| 06-03 | PDFService | 30 min | ⚠️ Média |
| 06-04 | CertificadoService | 15 min | ⚠️ Média |
| 06-05 | Integrar em ResultadoService | 10 min | ✅ Baixa |
| 06-06 | CertificadoController | 15 min | ✅ Baixa |
| 06-07 | Frontend (service + componente) | 20 min | ✅ Baixa |
| 06-08 | Integração + Testes | 15 min | ✅ Baixa |

**Total:** ~120 minutos (~2 horas)

---

## 🔄 Fluxo de Execução

```
Começar
  ↓
06-01: Entidade (5 min)
  ↓
06-02: Repositório (10 min)
  ↓
06-03: PDFService (30 min) ← Maior tempo
  ↓
06-04: CertificadoService (15 min)
  ↓
06-05: Integrar em ResultadoService (10 min)
  ↓
06-06: CertificadoController (15 min)
  ↓
Database: Executar migration (5 min)
  ↓
Testar Backend (10 min):
  - Curl: POST /api/resultado (gerar resultado 80%+)
  - Curl: GET /api/certificado/meus (listar)
  - Curl: GET /api/certificado/1/pdf (download)
  ↓
06-07: Frontend (20 min)
  ↓
06-08: Integração + Testes (15 min)
  ↓
Fim
```

---

## ✅ Checklist Etapa 6

- [x] 8 sub-etapas definidas
- [x] Ordem de execução
- [x] Tempo estimado por sub-etapa
- [x] Critério de sucesso para cada
- [x] Código-skeleton para cada
- [x] Fluxo visual

---

**Documento:** `06-plan.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 6)

**Próximo:** Etapa 7 (Execução - Tech Lead)

