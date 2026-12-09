# FL-002: Exploração de Repositório - Certificado de Conclusão de Nível

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 4 - Tech Lead)

---

## 🎯 Objetivo

Mapear a arquitetura atual do Fluência e identificar onde FL-002 (Certificado) será integrado.

---

## 📂 Estrutura do Repositório

### Backend (C# .NET 6.0)

```
C:\Fluencia\FluenciaAPI\
├── Fluencia.Dominio\
│   └── Entidades\
│       ├── Aluno.cs ✅ EXISTE
│       ├── Resultado.cs ✅ EXISTE
│       ├── Prova.cs ✅ EXISTE
│       └── Certificado.cs ❌ NOVO (criar)
│
├── Fluencia.Repositorio\
│   ├── Interfaces\
│   │   ├── IAlunoRepositorio.cs ✅ EXISTE
│   │   ├── IResultadoRepositorio.cs ✅ EXISTE
│   │   └── ICertificadoRepositorio.cs ❌ NOVO (criar)
│   │
│   ├── Implementações\
│   │   ├── AlunoRepositorio.cs ✅ EXISTE
│   │   ├── ResultadoRepositorio.cs ✅ EXISTE
│   │   └── CertificadoRepositorio.cs ❌ NOVO (criar)
│   │
│   └── FluenciaContexto.cs ✅ EXISTE (adicionar DbSet<Certificado>)
│
├── Fluencia.Servicos\
│   ├── ResultadoService.cs ✅ EXISTE
│   ├── ProvaService.cs ✅ EXISTE
│   ├── AlunoService.cs ✅ EXISTE
│   └── CertificadoService.cs ❌ NOVO (criar)
│
├── Fluencia.Api\
│   ├── Controllers\
│   │   ├── ResultadoController.cs ✅ EXISTE
│   │   ├── ProvaController.cs ✅ EXISTE
│   │   ├── AlunoController.cs ✅ EXISTE
│   │   └── CertificadoController.cs ❌ NOVO (criar)
│   │
│   └── Startup.cs ou Program.cs ✅ EXISTE (adicionar dependency injection)
│
└── packages\
    └── iTextSharp ou SimilarPDF ❌ NOVO (para gerar PDF)
```

### Frontend (React + Vite)

```
C:\Fluencia\FluenciaAPP\src\
├── services\
│   ├── aluno.js ✅ EXISTE
│   ├── resultado.js ✅ EXISTE (criado em FL-001)
│   ├── professor.js ✅ EXISTE
│   └── certificado.js ❌ NOVO (criar)
│
├── paginas\
│   ├── CadastroAluno\ ✅ EXISTE
│   ├── Prova\ ✅ EXISTE
│   ├── Resultado\ ✅ EXISTE
│   ├── Historico\ ✅ EXISTE (criado em FL-001)
│   ├── PainelProfessor\ ✅ EXISTE
│   └── MeusCertificados\ ❌ NOVO (criar)
│       ├── MeusCertificados.jsx
│       ├── MeusCertificados.module.css
│       └── ComponentVisualizarCertificado.jsx (reutilizável)
│
├── App.jsx ✅ EXISTE (adicionar rota para certificados)
└── componentes\ (se houver)
    └── PDFViewer.jsx ❌ NOVO (opcional, visualizar PDF inline)
```

---

## 🔍 Análise de Componentes Existentes

### Backend - Padrão Estabelecido

#### Entidade Resultado.cs (Referência)

```csharp
// Localização: Fluencia.Dominio\Entidades\Resultado.cs

public class Resultado
{
    public int Id { get; set; }
    public int AlunoId { get; set; }
    public string NivelIdentificado { get; set; }
    public string TopicosDominados { get; set; }  // JSON string
    public string TopicosPendentes { get; set; }  // JSON string
    public string PlanoEstudos { get; set; }
    public DateTime DataAvaliacao { get; set; }
    
    // FK
    public Aluno Aluno { get; set; }
}
```

**Padrão observado:**
- Entidade simples com properties básicas
- Usar `string` para data, não `DateTime`? (verificar)
- JSON strings para arrays
- FK para Aluno

#### ResultadoRepositorio.cs (Referência)

```csharp
// Localização: Fluencia.Repositorio

public class ResultadoRepositorio : BaseRepositorio<Resultado>, IResultadoRepositorio
{
    public async Task<IEnumerable<Resultado>> ListarPorAluno(int alunoId)
    {
        // Implementação com EF Core ou Dapper
    }
    
    public async Task<Resultado> BuscarPorId(int id)
    {
        // Reutiliza BaseRepositorio
    }
}
```

**Padrão observado:**
- Herda de `BaseRepositorio<T>`
- Implementa `IRepositorio`
- Usa async/await
- Métodos específicos além do CRUD

#### ResultadoService.cs (Referência)

```csharp
// Localização: Fluencia.Servicos

public class ResultadoService
{
    private readonly IResultadoRepositorio _repo;
    
    public async Task<Resultado> ProcessarResultado(int provaId, int alunoId)
    {
        // Lógica de negócio
        // Calcula nível, tópicos, etc
    }
}
```

**Padrão observado:**
- Injeção de dependência via construtor
- Métodos async
- Lógica de negócio (não CRUD)

#### ResultadoController.cs (Referência)

```csharp
// Localização: Fluencia.Api\Controllers

[ApiController]
[Route("api/[controller]")]
public class ResultadoController : ControllerBase
{
    private readonly IResultadoRepositorio _repo;
    
    [HttpGet("aluno/{alunoId}")]
    public async Task<IActionResult> ObterPorAluno(int alunoId)
    {
        // GET /api/resultado/aluno/1
    }
}
```

**Padrão observado:**
- Route `api/[controller]`
- HttpGet, HttpPost, etc
- Retorna `IActionResult`
- OK(), BadRequest(), NotFound()

---

### Frontend - Padrão Estabelecido

#### Service - resultado.js (Referência de FL-001)

```javascript
// Localização: src/services/resultado.js

import { HttpClient } from './client';

export const obterHistorico = async (alunoId) => {
  try {
    const response = await HttpClient.get(`/api/Resultado/aluno/${alunoId}`);
    return response.data || [];
  } catch (error) {
    console.error('Erro ao buscar histórico:', error);
    throw error;
  }
};

export default { obterHistorico };
```

**Padrão observado:**
- Usa `HttpClient` wrapper
- Try/catch com console.error
- Fallback com `|| []`
- Named + default export

#### Component - Historico.jsx (Referência de FL-001)

```javascript
// Localização: src/paginas/Historico/Historico.jsx

import { useState, useEffect } from 'react';
import { obterHistorico } from '../../services/resultado';
import styles from './Historico.module.css';

export default function PaginaHistorico({ aluno }) {
  const [historico, setHistorico] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    // Carregar dados
  }, [aluno?.id]);

  // Render JSX
}
```

**Padrão observado:**
- useState para states
- useEffect com dependency array
- Try/catch em API calls
- Guard checks (if !aluno?.id)
- CSS Modules para estilos
- Props para dados

---

## 📊 Mapa de Integração - FL-002

### Ponto 1: Detectar Elegibilidade (Backend)

**Onde:** `ResultadoService.ProcessarResultado()`

```csharp
// Pseudo-código
public async Task<Resultado> ProcessarResultado(...)
{
    var resultado = new Resultado { ... };
    
    // FL-001: Já existe
    resultado.NivelIdentificado = CalcularNivel(...);
    
    // FL-002: NOVO - Verificar se elegível (80%+)
    if (resultado.PercentualAcertos >= 80)
    {
        // Trigger: Gerar certificado
        await _certificadoService.GerarCertificado(alunoId, resultado.NivelIdentificado);
    }
    
    return resultado;
}
```

### Ponto 2: Gerar Certificado (Backend)

**Onde:** `CertificadoService.GerarCertificado()`

```csharp
public async Task<Certificado> GerarCertificado(int alunoId, string nivel)
{
    // 1. Verificar se já existe (D1)
    var existente = await _repo.BuscarPorAluno(alunoId, nivel);
    if (existente != null)
        return existente; // Reutilizar
    
    // 2. Criar novo
    var certificado = new Certificado
    {
        AlunoId = alunoId,
        Nivel = nivel,
        CodigoUnico = GerarCodigoUnico(nivel),
        DataConclusao = DateTime.Now,
        StatusAprovacao = "aprovado"
    };
    
    // 3. Salvar
    await _repo.Adicionar(certificado);
    
    // 4. Gerar PDF
    await _pdfService.GerarPDF(certificado);
    
    return certificado;
}
```

### Ponto 3: Visualizar Certificados (Frontend)

**Onde:** Nova página `MeusCertificados.jsx`

```javascript
export default function MeusCertificados({ aluno }) {
  const [certificados, setCertificados] = useState([]);
  
  useEffect(() => {
    if (!aluno?.id) return;
    
    const carregar = async () => {
      const certs = await obterMeusCertificados(aluno.id);
      setCertificados(certs);
    };
    
    carregar();
  }, [aluno?.id]);
  
  // Render: lista de certificados
}
```

---

## 🔗 Dependências Identificadas

### Backend

```
✅ Existentes:
  - Fluencia.Dominio (criar Certificado.cs)
  - Fluencia.Repositorio (criar CertificadoRepositorio)
  - Fluencia.Servicos (criar CertificadoService)
  - Fluencia.Api (criar CertificadoController)
  - Entity Framework Core (já usado)
  - Dependency Injection (já configurado)

❌ Novos:
  - PDF Library (iTextSharp ou SimilarPDF)
  - Font files (se necessário para PDF profissional)
```

### Frontend

```
✅ Existentes:
  - React, Vite, Axios (via HttpClient)
  - CSS Modules
  - App.jsx para roteamento

❌ Novos:
  - PDF Viewer (pdfjs-dist ou react-pdf)
  - Opcional: componente para visualizar PDF inline
```

### Banco de Dados

```
❌ Nova tabela:
  CREATE TABLE Certificados (
    Id INT PRIMARY KEY IDENTITY,
    AlunoId INT FOREIGN KEY,
    Nivel VARCHAR(5),
    DataConclusao DATETIME,
    DataEmissao DATETIME,
    CodigoUnico VARCHAR(50) UNIQUE,
    StatusAprovacao VARCHAR(20),
    PdfUrl VARCHAR(500),
    CONSTRAINT UK_AlunoNivel UNIQUE (AlunoId, Nivel)
  )
```

---

## ⚙️ Configuração Necessária

### Backend - Dependency Injection

```csharp
// Program.cs ou Startup.cs

services.AddScoped<ICertificadoRepositorio, CertificadoRepositorio>();
services.AddScoped<CertificadoService>();
services.AddScoped<PDFService>();
```

### Backend - DbContext

```csharp
// FluenciaContexto.cs

public DbSet<Certificado> Certificados { get; set; }
```

### Frontend - Roteamento

```javascript
// App.jsx

{aluno && (
  <>
    <Route path="/certificados" element={<MeusCertificados aluno={aluno} />} />
  </>
)}
```

---

## 📋 Arquivos a Criar/Modificar

### Backend (7 arquivos)

| Arquivo | Tipo | Ação |
|---------|------|------|
| `Certificado.cs` | NOVO | Entidade |
| `ICertificadoRepositorio.cs` | NOVO | Interface |
| `CertificadoRepositorio.cs` | NOVO | Implementação |
| `CertificadoService.cs` | NOVO | Serviço |
| `CertificadoController.cs` | NOVO | Controller |
| `PDFService.cs` | NOVO | Utilitário (gerador PDF) |
| `FluenciaContexto.cs` | MODIFICADO | Adicionar DbSet |

### Frontend (5 arquivos)

| Arquivo | Tipo | Ação |
|---------|------|------|
| `certificado.js` | NOVO | Service |
| `MeusCertificados.jsx` | NOVO | Componente principal |
| `MeusCertificados.module.css` | NOVO | Estilos |
| `VisualizarCertificado.jsx` | NOVO | Sub-componente (optional) |
| `App.jsx` | MODIFICADO | Adicionar rota |

### Database (1 arquivo)

| Arquivo | Tipo | Ação |
|---------|------|------|
| `Migration_CreateCertificados.sql` | NOVO | Script SQL |

---

## 🏗️ Ordem de Implementação Recomendada

```
Fase 1: Backend (Base)
  1. Certificado.cs (entidade)
  2. ICertificadoRepositorio + CertificadoRepositorio
  3. PDFService (gerador PDF)
  4. CertificadoService (orquestração)
  5. Integração em ResultadoService (detectar 80%+)
  6. CertificadoController (endpoints)
  7. Dependency Injection + DbContext

Fase 2: Database
  8. Migration (criar tabela)
  9. Seed data (opcional)

Fase 3: Frontend
  10. certificado.js (service)
  11. MeusCertificados.jsx + CSS
  12. VisualizarCertificado.jsx (opcional)
  13. App.jsx (rota)
  14. Testes locais
```

---

## ✅ Checklist Etapa 4

- [x] Estrutura Backend mapeada
- [x] Estrutura Frontend mapeada
- [x] Padrões estabelecidos documentados
- [x] Pontos de integração identificados
- [x] Dependências listadas
- [x] Arquivos a criar/modificar listados
- [x] Ordem de implementação definida

---

**Documento:** `04-exploracao-repositorio.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 4)

**Próximo:** Etapa 5 (Análise de Impacto - Tech Lead)

