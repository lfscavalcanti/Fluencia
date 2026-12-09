# FL-003: História Rica - Gestão de Questões do Professor

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO

---

## 📖 Decisões Confirmadas

| Decisão | Escolhido | Racional |
|---------|-----------|----------|
| D1 - Prioridade | Alta (após FL-002) | Alunos precisam de provas para gerar certificados |
| D2 - Quem cria | Apenas professores | Sistema já tem autenticação por código |
| D3 - Privacidade | Privadas por professor | Alinhado com isolamento existente (alunos por email) |
| D4 - Campos | Mínimo + tópico | Já existem em Questao.cs: texto, opções, nível, tópico |
| D5 - Versionamento | Não (MVP) | Soft delete suficiente para MVP |
| D6 - Relatórios | Fase 2 | Focus em CRUD primeiro |
| D7 - Importação | Fase 2 | Manual OK para MVP |
| D8 - Complexidade | MVP (1-2 semanas) | Padrão do projeto (FL-001 ~ 1 sem) |

---

## 👤 Personas

**Principal:** Professor (autenticado via código 4-dígitos)

**Usuários Secundários:**
- Aluno (vê questões em prova, não em editor)
- PM/Admin (gerencia professores, não questões)

---

## 🎬 3 Fluxos de Trabalho

### Fluxo 1: Listar Minhas Questões

```
Professor faz login
  ↓
Clica em "Meus Painel" (já existe)
  ↓
Vê abas: "Alunos", "Questões", "Provas", "Relatórios"
  ↓
Clica em "Questões"
  ↓
Sistema lista SUAS questões (isolado por ProfessorId)
  ↓
Vê cards com:
  - Texto da questão (primeiras 50 chars)
  - Nível (A1, A2, B1, B2, C1, C2)
  - Tópico (grammatical)
  - Ações: Visualizar, Editar, Deletar
  ↓
Professor escolhe ação
```

### Fluxo 2: Criar Nova Questão

```
Professor em "Questões" → Clica "Criar Nova"
  ↓
Formulário abre com campos:
  - Texto da questão (textarea, obrigatório)
  - Opção A, B, C, D (4x text, obrigatório)
  - Resposta correta (dropdown: A/B/C/D, obrigatório)
  - Nível (dropdown: A1-C2, obrigatório)
  - Tópico (dropdown: lista de tópicos, obrigatório)
  - Ativa (checkbox, default=true)
  ↓
Professor preenche e clica "Salvar"
  ↓
Validação:
  - Sem campos vazios
  - Respostas não duplicadas
  - Comprimento texto < 1000 chars
  ↓
Questão salva em DB
  ↓
Sistema mostra: "Questão criada com sucesso! ID: #123"
  ↓
Redireciona para lista
```

### Fluxo 3: Editar Questão Existente

```
Professor em lista → Clica "Editar" em uma questão
  ↓
Formulário pré-preenchido com dados atuais
  ↓
Professor altera (ex: corrige tópico)
  ↓
Clica "Salvar Alterações"
  ↓
Validação idem ao Fluxo 2
  ↓
Questão atualizada
  ↓
Mostra: "Questão atualizada com sucesso!"
  ↓
Redireciona para lista
```

---

## 📋 5 Regras de Negócio Confirmadas

**R1 - Isolamento por Professor:**
- Professor A vê apenas suas questões (WHERE ProfessorId = X)
- Questões de Professor B não aparecem em listagem de A
- Mesmo com código 4-dígitos diferentes

**R2 - Questão Pode Ser Reutilizada:**
- Uma questão pode estar em múltiplas provas
- Se professor edita questão, afeta todas as provas que a usam
- Não há versionamento (MVP)

**R3 - Soft Delete:**
- "Deletar" marca questão como Ativa = false
- Questão desaparece da lista do professor
- Mas permanece em provas já criadas (para histórico)
- Admin pode purgar (Fase 2)

**R4 - Validação Obrigatória:**
- Texto questão: 1-1000 caracteres
- Opções: 1-500 caracteres cada, nenhuma vazia
- Resposta correta: Deve ser A, B, C ou D
- Nível: A1, A2, B1, B2, C1, C2
- Tópico: Apenas tópicos pré-definidos (da lista)

**R5 - Sem Duplicação de Opções:**
- Sistema avisa se opções A e B são iguais
- Não permite salvar (validação frontend + backend)

---

## 7 Campos Principais

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| Id | int | Sim (auto) | Identificador único |
| ProfessorId | int | Sim | Qual professor criou |
| Texto | string | Sim | Enunciado da questão (max 1000) |
| OpcaoA | string | Sim | Resposta A (max 500) |
| OpcaoB | string | Sim | Resposta B (max 500) |
| OpcaoC | string | Sim | Resposta C (max 500) |
| OpcaoD | string | Sim | Resposta D (max 500) |
| RespostaCorreta | char | Sim | A, B, C ou D |
| Nivel | string | Sim | A1, A2, B1, B2, C1, C2 |
| Topico | string | Sim | Present Perfect, Passive Voice, etc |
| Ativa | bool | Sim (default true) | Soft delete |
| DataCriacao | datetime | Sim (auto) | Auditoria |
| DataAtualizacao | datetime | Sim (auto) | Auditoria |

---

## 🎨 UX Mockup

### Página: "Minhas Questões"

```
┌─────────────────────────────────────────────────┐
│ Dashboard do Professor - Código 0001             │
├─────────────────────────────────────────────────┤
│ [Alunos] [Questões*] [Provas] [Relatórios]     │
├─────────────────────────────────────────────────┤
│                                                  │
│ Minhas Questões (28 ativas)                     │
│                 [+ Criar Nova Questão]          │
│                                                  │
│ ┌─── Questão #15 ───────────────────────────┐  │
│ │ "What is the past participle of..."       │  │
│ │ Nível: B1 | Tópico: Past Participles      │  │
│ │ [👁 Ver] [✏️ Editar] [🗑️ Deletar]         │  │
│ └────────────────────────────────────────────┘  │
│                                                  │
│ ┌─── Questão #14 ───────────────────────────┐  │
│ │ "Choose the correct form:"                │  │
│ │ Nível: A2 | Tópico: Present Simple        │  │
│ │ [👁 Ver] [✏️ Editar] [🗑️ Deletar]         │  │
│ └────────────────────────────────────────────┘  │
│                                                  │
│ ... (mais questões)                            │
│                                                  │
└─────────────────────────────────────────────────┘
```

### Modal: "Criar/Editar Questão"

```
┌────────────────────────────────────┐
│ Criar Nova Questão                 │
├────────────────────────────────────┤
│ Texto da questão:                  │
│ [__________________________________]│
│                                    │
│ Respostas:                         │
│ A: [____________]                  │
│ B: [____________]                  │
│ C: [____________]                  │
│ D: [____________]                  │
│                                    │
│ Resposta correta: [A ▼]            │
│                                    │
│ Nível: [B1 ▼]                      │
│ Tópico: [Present Simple ▼]         │
│                                    │
│ ☑ Questão ativa                    │
│                                    │
│ [Cancelar]  [Salvar]               │
└────────────────────────────────────┘
```

---

## 📱 Responsividade

- Mobile: Cards empilhadas, modal com scroll
- Tablet: Grid 2 colunas
- Desktop: Grid 3+ colunas

---

## 🔒 Segurança

- ✅ Professor logado valida ProfessorId em todas operações
- ✅ Aluno NÃO acessa endpoints de professor
- ✅ Validação XSS (sanitiza texto)
- ✅ Validação SQL (EF Core parametrizado)

---

## ✅ Critérios de Aceite (CAs) - Prévia

*Detalhado em Etapa 3*

```
CA-001: Listar questões do professor logado
CA-002: Criar questão com validação
CA-003: Editar questão
CA-004: Deletar questão (soft delete)
CA-005: Visualizar questão
CA-006: Validação de duplicação de opções
CA-007: Isolamento: Professor A não vê B
CA-008: Integração com Prova (questão link)
CA-009: Performance: listar < 100ms
CA-010: UX: Cards responsivos
CA-011: Mensagens de erro claras
CA-012: Auditoria: DataCriacao + DataAtualizacao
... (12+ total)
```

---

## 🎯 Conclusão

**FL-003 é um CRUD profissional com isolamento e soft delete:**
- MVP focado em Create, Read, Update, Delete
- Integração clara com Prova (reutilização)
- Padrão alinhado com FL-001 + FL-002

---

**Documento:** `02-historia-rica.md`  
**Status:** ✅ COMPLETO  
**Próximo:** Etapa 3 (Critérios de Aceite)


