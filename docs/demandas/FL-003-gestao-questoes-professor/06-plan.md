# FL-003: Plan - Gestão de Questões do Professor

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO

---

## 🎯 Objetivo

Implementar CRUD de questões com isolamento por professor e soft delete em 8 sub-etapas (~2 horas).

---

## 📋 8 Sub-etapas Ordenadas

### Sub-etapa 1: Atualizar Entidade Questao.cs (10 min)

**O Quê:**
- Add ProfessorId: int (FK)
- Add Ativa: bool (default true)
- Add DataAtualizacao: datetime

**Arquivos:** `Questao.cs`

**Validação:** Compile sem erro

---

### Sub-etapa 2: Criar QuestaoConfiguracoes.cs (5 min)

**O Quê:**
- Config EF: HasKey(q => q.Id)
- Property(q => q.ProfessorId).IsRequired()
- Property(q => q.Ativa).IsRequired().HasDefaultValue(true)
- HasIndex(q => q.ProfessorId)

**Arquivos:** `QuestaoConfiguracoes.cs` (novo)

**Validação:** Compile sem erro

---

### Sub-etapa 3: Criar Migration AddProfessorIdToQuestoes (5 min)

**O Quê:**
- `dotnet ef migrations add AddProfessorIdToQuestoes`
- `dotnet ef database update`

**Arquivos:** `Migrations/*/AddProfessorIdToQuestoes.*`

**Validação:** Migration aplicada, tabela atualizada

---

### Sub-etapa 4: Expandir IQuestaoRepositorio + Implementar (20 min)

**O Quê:**
- Interface: Add 4 métodos
  - `ListarPorProfessor(int professorId)`
  - `BuscarPorIdEProfessor(int id, int professorId)`
  - `DeletarSoft(int id)`
  - `Atualizar(Questao q)`
- Implementação em `QuestaoRepositorio.cs`

**Arquivos:**
- `IQuestaoRepositorio.cs` (interface)
- `QuestaoRepositorio.cs` (implementação)

**Validação:** Compile, queries otimizadas com índice

---

### Sub-etapa 5: Criar IQuestaoService + QuestaoService (15 min)

**O Quê:**
- Interface com métodos principais
- Serviço com validações:
  - ValidarQuestao() - campos obrigatórios, comprimento
  - ValidarOpcoesDuplicadas()
  - Autorização (professor A não edita B)

**Arquivos:**
- `IQuestaoService.cs` (novo)
- `QuestaoService.cs` (novo)

**Validação:** Compile sem erro

---

### Sub-etapa 6: Expandir QuestaoController (15 min)

**O Quê:**
- Endpoints:
  - GET `/api/questoes` → ListarPorProfessor
  - POST `/api/questoes` → Criar com validação
  - GET `/api/questoes/{id}` → Buscar + autorização
  - PUT `/api/questoes/{id}` → Editar + autorização
  - DELETE `/api/questoes/{id}` → Soft delete

**Arquivos:** `QuestaoController.cs`

**Validação:** Endpoints testáveis no Swagger

---

### Sub-etapa 7: Frontend - Criar GestaoQuestoes.jsx + Serviço (25 min)

**O Quê:**
- `questao.js` - Serviço Axios (CRUD)
- `GestaoQuestoes.jsx` - Componente com:
  - Lista de questões do professor
  - Modal criar/editar
  - Confirmação delete
  - Validações
- `GestaoQuestoes.module.css` - Responsivo

**Arquivos:**
- `src/services/questao.js` (novo)
- `src/paginas/GestaoQuestoes/GestaoQuestoes.jsx` (novo)
- `src/paginas/GestaoQuestoes/GestaoQuestoes.module.css` (novo)

**Validação:** Build sem erro, componente renderiza

---

### Sub-etapa 8: Integrar em PainelProfessor + Teste Build (10 min)

**O Quê:**
- Adicionar import `GestaoQuestoes` em `PainelProfessor.jsx`
- Adicionar aba "Questões" ao dashboard
- Teste build completo:
  - `dotnet build` → 0 erros
  - `npm run build` → 0 erros
  - `npm run lint` → 0 warnings novos

**Arquivos:** `PainelProfessor.jsx`, `Program.cs` (DI)

**Validação:** Build OK, sem breaking changes

---

## ⏱️ Timeline Estimado

| Sub-etapa | Tempo | Acumulado |
|-----------|-------|-----------|
| 1 | 10 min | 10 min |
| 2 | 5 min | 15 min |
| 3 | 5 min | 20 min |
| 4 | 20 min | 40 min |
| 5 | 15 min | 55 min |
| 6 | 15 min | 70 min |
| 7 | 25 min | 95 min |
| 8 | 10 min | 105 min |

**Total:** ~1h 45 min (buffer: 15 min) = **2h**

---

## 🔀 Dependências

```
1 (Questao.cs)
  ↓
2 (QuestaoConfiguracoes) + 3 (Migration)
  ↓
4 (Repositório)
  ↓
5 (Serviço)
  ↓
6 (Controller)
  ↓
7 (Frontend) + 8 (Integração) paralelo
```

---

## ✅ Critérios de Sucesso

- ✅ 8 sub-etapas concluídas
- ✅ 15/15 CAs testados (Etapa 7)
- ✅ Build 0 erros
- ✅ Lint 0 warnings novos
- ✅ Código review OK

---

**Documento:** `06-plan.md`  
**Status:** ✅ COMPLETO  
**Próximo:** Etapa 7 (Execução)


