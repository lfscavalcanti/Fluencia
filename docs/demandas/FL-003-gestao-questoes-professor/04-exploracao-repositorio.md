# FL-003: Exploração de Repositório - Gestão de Questões do Professor

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO

---

## 🗺️ Arquitetura Existente Relacionada

### Backend - Dominio (Entidades)

**Entidades Pré-existentes:**

```
Questao.cs (JÁ EXISTE)
├── Id: int
├── Texto: string
├── OpcaoA, B, C, D: string
├── RespostaCorreta: char (A/B/C/D)
├── Nivel: string (A1-C2)
├── Topico: string (grammatical)
├── DataCriacao: datetime
└── (SEM ProfessorId - FALTA!)

Professor.cs (JÁ EXISTE)
├── Id: int
├── Codigo: string (4-dígitos)
├── Nome: string
├── Email: string
└── ...

Prova.cs (JÁ EXISTE)
├── Id: int
├── Titulo: string
├── QuestaoIds: List<int> (ou FK table)
└── ...
```

**Necessário Adicionar:**
- `Questao.ProfessorId: int` (FK)
- `Questao.Ativa: bool` (soft delete)
- `Questao.DataAtualizacao: datetime` (auditoria)

---

### Backend - Repositorio

**Arquivos Existentes:**
- `IQuestaoRepositorio.cs` (interface)
- `QuestaoRepositorio.cs` (implementação)
- `BaseRepositorio.cs` (padrão herdado)

**Métodos Atuais em IQuestaoRepositorio:**
```csharp
Task<Questao> BuscarPorId(int id);
Task<List<Questao>> ListarTodas();
Task Adicionar(Questao questao);
// (SEM filtro por professor, SEM soft delete)
```

**Necessário Adicionar:**
```csharp
Task<List<Questao>> ListarPorProfessor(int professorId);  // Novo
Task<Questao> BuscarPorIdEProfessor(int id, int prof);     // Novo (autorização)
Task DeletarSoft(int id);                                  // Novo (Ativa=false)
Task Atualizar(Questao questao);                           // Novo
```

---

### Backend - Servicos

**Arquivos Existentes:**
- `AvaliacaoService.cs` (calcula resultado)
- `PlanoService.cs` (gera plano)
- `AiService.cs` (GitHub Models)

**Novo:**
- `QuestaoService.cs` (orquestração + validações)

**Responsabilidades:**
- Validar questão (comprimento, opções duplicadas)
- Autorizar (professor A não edita questão de B)
- Coordenar com repositório

---

### Backend - Api

**Controllers Existentes:**
- `AlunoController.cs`
- `QuestaoController.cs` (BÁSICO - SEM EDIÇÃO)
- `ProfessorController.cs` (dashboard)
- `ResultadoController.cs`

**Necessário Expandir:**
- `QuestaoController.cs`:
  - GET `/api/questoes` → listar do professor
  - POST `/api/questoes` → criar
  - PUT `/api/questoes/{id}` → editar
  - DELETE `/api/questoes/{id}` → soft delete
  - GET `/api/questoes/{id}` → visualizar

---

### Frontend - Estrutura

**Pastas Existentes:**
```
src/
├── paginas/
│   ├── Historico/
│   ├── MeusCertificados/
│   ├── PainelProfessor/  ← USAR ESTE
│   ├── Prova/
│   └── ...
├── services/
│   ├── aluno.js
│   ├── resultado.js
│   ├── certificado.js
│   └── professor.js  ← EXPANDIR
└── ...
```

**Novo Componente:**
- `src/paginas/GestaoQuestoes/GestaoQuestoes.jsx`
- `src/paginas/GestaoQuestoes/GestaoQuestoes.module.css`

**Expandir Serviço:**
- `src/services/questao.js` (novo arquivo)

---

### Database

**Tabela Existente: Questoes**

```sql
CREATE TABLE Questoes (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Texto NVARCHAR(1000) NOT NULL,
    OpcaoA NVARCHAR(500) NOT NULL,
    OpcaoB NVARCHAR(500) NOT NULL,
    OpcaoC NVARCHAR(500) NOT NULL,
    OpcaoD NVARCHAR(500) NOT NULL,
    RespostaCorreta CHAR(1) NOT NULL,
    Nivel NVARCHAR(2) NOT NULL,
    Topico NVARCHAR(100) NOT NULL,
    DataCriacao DATETIME NOT NULL
    -- FALTAM: ProfessorId, Ativa, DataAtualizacao
);
```

**Modificações Necessárias:**
```sql
ALTER TABLE Questoes ADD
    ProfessorId INT NOT NULL (FK to Professores),
    Ativa BIT NOT NULL DEFAULT 1,
    DataAtualizacao DATETIME NOT NULL;

CREATE INDEX idx_QuestoesProfessor ON Questoes(ProfessorId);
```

---

## 🔧 Arquivos a Criar/Modificar

### Criar (Backend)

| Arquivo | Tipo | Padrão |
|---------|------|--------|
| `QuestaoConfiguracoes.cs` | Config EF | Igual a `ResultadoConfiguracoes.cs` |
| `QuestaoService.cs` | Serviço | Igual a `AvaliacaoService.cs` |
| `IQuestaoService.cs` | Interface | Novo |

### Modificar (Backend)

| Arquivo | O Quê | Impacto |
|---------|-------|--------|
| `Questao.cs` | Add ProfessorId, Ativa, DataAtualizacao | Schema |
| `IQuestaoRepositorio.cs` | Add 4 métodos | Interface |
| `QuestaoRepositorio.cs` | Implementar 4 métodos | Repositório |
| `QuestaoController.cs` | Add 4 endpoints | API |
| `Program.cs` | Register IQuestaoService | DI |
| `FluenciaContexto.cs` | Config Questao (ModelBuilder) | Context |

### Criar (Frontend)

| Arquivo | Tipo | Padrão |
|---------|------|--------|
| `GestaoQuestoes.jsx` | Componente | Igual a `MeusCertificados.jsx` |
| `GestaoQuestoes.module.css` | Estilos | Novo |
| `questao.js` | Serviço | Igual a `certificado.js` |

### Modificar (Frontend)

| Arquivo | O Quê | Impacto |
|---------|-------|--------|
| `PainelProfessor.jsx` | Add tab "Questões" | Integração |

---

## 📊 10 Arquivos a Modificar/Criar

### Backend (C#)

1. ✅ `Questao.cs` - Adicionar 3 campos
2. ✅ `QuestaoConfiguracoes.cs` - Novo (config EF)
3. ✅ `IQuestaoRepositorio.cs` - Adicionar 4 métodos
4. ✅ `QuestaoRepositorio.cs` - Implementar 4 métodos
5. ✅ `IQuestaoService.cs` - Novo (interface)
6. ✅ `QuestaoService.cs` - Novo (orquestração)
7. ✅ `QuestaoController.cs` - Adicionar 4 endpoints
8. ✅ `Program.cs` - Registrar IQuestaoService
9. ✅ `FluenciaContexto.cs` - Add Config
10. ✅ Migration: `AddProfessorIdToQuestoes`

### Frontend (React)

11. ✅ `questao.js` - Novo (serviço)
12. ✅ `GestaoQuestoes.jsx` - Novo (componente)
13. ✅ `GestaoQuestoes.module.css` - Novo (estilos)
14. ✅ `PainelProfessor.jsx` - Modificar (tab)

---

## 🎯 Dependências de Implementação

```
Questao.cs (add ProfessorId)
    ↓
QuestaoConfiguracoes.cs (add config)
    ↓
Migration: AddProfessorIdToQuestoes
    ↓
IQuestaoRepositorio.cs (add métodos)
    ↓
QuestaoRepositorio.cs (implementar)
    ↓
IQuestaoService.cs (orquestração)
    ↓
QuestaoService.cs (validações)
    ↓
QuestaoController.cs (endpoints)
    ↓
Program.cs (register DI)
    ↓
Frontend: questao.js → GestaoQuestoes.jsx → PainelProfessor.jsx
```

---

## 🔐 Padrões a Manter

**Arquitetura:**
- ✅ Camadas: Dominio → Repositorio → Servicos → Api
- ✅ DI: Registrar em Program.cs
- ✅ EF Core: Configuração em ModelBuilder

**Padrões de Código:**
- ✅ Async/await em Repositorio + Serviço
- ✅ Try/catch em Controller
- ✅ Validação em Serviço
- ✅ Index em FK (ProfessorId)

**Frontend:**
- ✅ Hooks: useState, useEffect
- ✅ Axios com HttpClient
- ✅ CSS Modules
- ✅ Responsivo (mobile-first)

---

**Documento:** `04-exploracao-repositorio.md`  
**Status:** ✅ COMPLETO  
**Próximo:** Etapa 5 (Análise de Impacto)


