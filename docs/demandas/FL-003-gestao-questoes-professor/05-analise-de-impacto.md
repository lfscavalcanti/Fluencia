# FL-003: Análise de Impacto - Gestão de Questões do Professor

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO

---

## 📊 Componentes Afetados

| Componente | Tipo | Risco | Impacto |
|-----------|------|-------|--------|
| Questao.cs | Entidade | Baixo | Add 3 campos (backward compatible) |
| QuestaoRepositorio | Repositório | Baixo | Add 4 métodos (não quebra existentes) |
| QuestaoController | Controller | Médio | Add 4 endpoints (novo surface area) |
| PainelProfessor.jsx | Frontend | Baixo | Add 1 aba (isolado) |
| Prova.cs | Entidade | Médio | Usar questões filtradas por professor |

---

## 🎯 Dependências

**Adicionadas:**
- Nenhuma nova dependência NuGet
- Nenhuma nova dependência npm

**Mantidas:**
- EF Core (existente)
- Axios (existente)
- React (existente)

---

## ⚠️ 4 Riscos Identificados

### Risco 1: Questões Órfãs em Provas

**Descrição:** Se professor deleta questão, prova que a usava fica com referência quebrada.

**Probabilidade:** Alta (soft delete não funciona sem verificação)

**Impacto:** Alta (prova quebra ao tentar usar questão deletada)

**Mitigação:**
- ✅ Questão deletada (Ativa=false) permanece em prova
- ✅ Prova carrega com badge "Questão deletada"
- ✅ Professor recebe aviso antes de deletar

**Status:** ✅ Mitigado

---

### Risco 2: Performance - Listar 1000+ Questões

**Descrição:** Professor com muitas questões pode ter listagem lenta.

**Probabilidade:** Baixa (geralmente <500 questões)

**Impacto:** Média (UX degradada)

**Mitigação:**
- ✅ Índice em (ProfessorId) criado
- ✅ Paginação de 10 itens
- ✅ Lazy load em frontend
- ✅ Cache opcional

**Status:** ✅ Mitigado

---

### Risco 3: Autorização - Professor A Acessa Questão de B

**Descrição:** Se endpoint not protegido, A consegue GET /api/questoes/B.

**Probabilidade:** Média (padrão novo)

**Impacto:** Alto (vazamento de dados)

**Mitigação:**
- ✅ Validação em QuestaoController: `if (questao.ProfessorId != professorId) throw 403`
- ✅ Query sempre filtra por ProfessorId
- ✅ Teste de autorização (CA-009)

**Status:** ✅ Mitigado

---

### Risco 4: Validação de Duplicação de Opções

**Descrição:** Se validação frontend falhar, backend permite opções iguais.

**Probabilidade:** Baixa (dupla validação)

**Impacto:** Baixa (questão ruim, não crítica)

**Mitigação:**
- ✅ Validação frontend (highlight erro)
- ✅ Validação backend (reject request)

**Status:** ✅ Mitigado

---

## 🔄 Fluxos Afetados

### Fluxo 1: Aluno Faz Prova

```
Antes:  Aluno → Prova → Questões (tudo public)
Depois: Aluno → Prova → Questões (WHERE Ativa=true, se não deletada)
```

**Impacto:** ✅ Mínimo (apenas filtra deletadas)

---

### Fluxo 2: Professor Cria Prova

```
Antes:  Professor → Seleciona questões (todas)
Depois: Professor → Seleciona questões SUAS (WHERE ProfessorId=X, Ativa=true)
```

**Impacto:** ✅ Mínimo (apenas filtra)

---

### Fluxo 3: Relatório de Resultado (Futuro)

```
Resultado referencia Questao.Id
Se questão deletada (Ativa=false), ainda aparece no resultado histórico
```

**Impacto:** ✅ Nenhum (soft delete preserva histórico)

---

## 📈 Métricas de Risco Geral

| Métrica | Antes | Depois | Risco |
|---------|-------|--------|-------|
| Componentes | 8 | 10 | +25% (novo) |
| Endpoints | 15 | 19 | +27% (novo) |
| Tabelas afetadas | 1 | 2 | +100% (Questao + Prova) |
| Linhas DB schema | ~50 | ~60 | +20% |
| Pontos de autenticação | 10 | 12 | +20% |

**Risco Geral:** 🟡 **MÉDIO** (mitigável)

---

## ✅ 3 Decisões Técnicas

### Decision 1: Soft Delete vs Hard Delete

**Escolha:** Soft delete (Ativa = false)

**Racional:**
- Questões em provas histórico precisam permanecer
- Auditoria é preservada
- Reversível em Fase 2 (admin restore)

---

### Decision 2: Isolamento a Nível de Query vs Autorização

**Escolha:** Ambos (defense in depth)

**Racional:**
- Query filtra ProfessorId (simplifica)
- Controller valida novamente (segurança)
- Dois níveis de proteção

---

### Decision 3: Paginação vs Carregamento Único

**Escolha:** Paginação de 10 itens

**Racional:**
- Menos peso no DOM
- Melhor UX em mobile
- Performance previsível

---

## 🎯 Conclusão

**Impacto Total:** Baixo para médio, mitigável

- ✅ Sem breaking changes em endpoints existentes
- ✅ Schema update é additive (apenas add columns)
- ✅ Soft delete preserva histórico
- ✅ 4 riscos identificados e mitigados
- ✅ Padrão alinhado com arquitetura existente

---

**Documento:** `05-analise-de-impacto.md`  
**Status:** ✅ COMPLETO  
**Próximo:** Etapa 6 (Plan)


