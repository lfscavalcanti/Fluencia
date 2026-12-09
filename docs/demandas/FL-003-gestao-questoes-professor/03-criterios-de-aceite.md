# FL-003: Critérios de Aceite - Gestão de Questões do Professor

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO

---

## 📋 15 Critérios de Aceite (CAs) em BDD

### CA-001: Listar Questões do Professor Logado

**Dado** que um professor com código 0001 está logado  
**Quando** acessa a página "Minhas Questões"  
**Então** vê apenas suas questões (WHERE ProfessorId = 0001)  
**E** não vê questões de outros professores  
**E** lista é paginada (10 por página)

---

### CA-002: Criar Questão com Validação

**Dado** que professor está em "Criar Nova Questão"  
**Quando** preenche: texto, 4 opções, resposta, nível, tópico  
**E** clica "Salvar"  
**Então** questão é criada no banco com:
- ProfessorId = 0001
- Ativa = true
- DataCriacao = hoje
- Todos os campos preenchidos

**E** mostra mensagem "Questão criada com sucesso! ID: #XYZ"  
**E** redireciona para lista

---

### CA-003: Validação de Campo Obrigatório

**Dado** que professor tenta salvar questão incompleta  
**E** deixa texto vazio  
**Quando** clica "Salvar"  
**Então** mostra erro "Texto da questão é obrigatório"  
**E** não salva questão

---

### CA-004: Validação de Duplicação de Opções

**Dado** que professor tenta criar questão  
**E** preenche: OpcaoA = "London", OpcaoB = "London"  
**Quando** clica "Salvar"  
**Então** mostra aviso "Opção A e B não podem ser iguais"  
**E** não salva questão  
**E** destaca opções duplicadas em vermelho

---

### CA-005: Editar Questão

**Dado** que professor clica "Editar" em questão #15  
**Quando** altera o texto para "New text"  
**E** clica "Salvar Alterações"  
**Então** questão é atualizada:
- Texto = "New text"
- DataAtualizacao = hoje
- ProfessorId permanece igual
- Ativa permanece igual

**E** mostra "Questão atualizada com sucesso!"

---

### CA-006: Deletar Questão (Soft Delete)

**Dado** que professor clica "Deletar" em questão #15  
**Quando** confirma delete (modal de confirmação)  
**Então** questão é marcada como Ativa = false  
**E** desaparece da lista do professor  
**E** mostra "Questão deletada com sucesso!"

---

### CA-007: Questão Deletada Permanece em Prova

**Dado** que questão #15 está em Prova "English B1"  
**E** professor deleta questão #15  
**Quando** prova "English B1" é visualizada  
**Então** questão #15 ainda aparece (não desaparece do histórico)  
**E** marca com badge "Deletada" ou similar

---

### CA-008: Visualizar Questão

**Dado** que professor clica "Ver" em questão #15  
**Quando** modal abre  
**Então** mostra:
- Texto completo
- 4 opções
- Resposta correta destacada (ex: em verde)
- Nível, Tópico
- Data criação

**E** botão "Fechar" fecha modal

---

### CA-009: Isolamento de Dados (Professor A vs B)

**Dado** que Professor A (código 0001) listou suas questões  
**E** Professor B (código 0002) usa mesmo sistema  
**Quando** Professor B acessa "Minhas Questões"  
**Então** vê APENAS suas questões  
**E** API retorna erro 403 se tenta GET /api/questoes/0001  
**E** dados de Professor A não são acessíveis

---

### CA-010: Questão Pode Estar em Múltiplas Provas

**Dado** que questão #15 foi criada por Professor A  
**Quando** Professor A cria "Prova 1" com questão #15  
**E** cria "Prova 2" com questão #15  
**Então** ambas as provas contêm a mesma questão  
**E** se questão #15 é editada, ambas as provas refletem mudança  
**E** (Soft delete não afeta provas, apenas esconde da lista)

---

### CA-011: Validação de Comprimento

**Dado** que professor tenta criar questão  
**Quando** texto > 1000 caracteres  
**Então** mostra erro "Texto não pode exceder 1000 caracteres"  
**E** mostra contador "X / 1000"

---

### CA-012: Auditoria - DataCriacao e DataAtualizacao

**Dado** que questão #15 foi criada em 09/12/2026 15:30  
**Quando** professor visualiza questão  
**Então** mostra "Criada em: 09 de Dez de 2026"

**E** quando edita questão em 09/12/2026 16:00  
**Então** mostra "Última atualização: 09 de Dez de 2026 às 16:00"

---

### CA-013: Performance - Listar < 100ms

**Dado** que professor com 100 questões ativas  
**Quando** carrega página "Minhas Questões"  
**Então** página carrega em < 100ms (medido em backend)  
**E** queries são otimizadas (índice em ProfessorId)

---

### CA-014: Responsividade - Mobile

**Dado** que professor acessa em mobile (320px)  
**Quando** carrega lista de questões  
**Então** cards empilham verticalmente (1 coluna)  
**E** botões estão bem espaçados (tappable)  
**E** texto não transborda

---

### CA-015: Integração com Prova

**Dado** que professor cria Prova "B1 Test"  
**E** seleciona questões da lista  
**Quando** salva prova  
**Então** prova referencia questões por ID  
**E** quando prova é usada (aluno faz teste), questões aparecem corretamente

---

## 📊 Resumo de Cobertura

| CA | Aspecto | Status |
|----|---------|--------|
| CA-001 | Listagem isolada | ✅ |
| CA-002 | Criar com validação | ✅ |
| CA-003 | Validação obrigatória | ✅ |
| CA-004 | Validação duplicação | ✅ |
| CA-005 | Editar questão | ✅ |
| CA-006 | Soft delete | ✅ |
| CA-007 | Questão em prova após delete | ✅ |
| CA-008 | Visualizar | ✅ |
| CA-009 | Isolamento (Professor A/B) | ✅ |
| CA-010 | Reutilização em múltiplas provas | ✅ |
| CA-011 | Validação de comprimento | ✅ |
| CA-012 | Auditoria (datas) | ✅ |
| CA-013 | Performance < 100ms | ✅ |
| CA-014 | Responsividade mobile | ✅ |
| CA-015 | Integração Prova | ✅ |

**Total:** 15/15 ✅

---

## 🔗 Mapeamento para Implementação

| CA | Backend | Frontend | Database |
|----|---------|----------|----------|
| CA-001 | GET /api/questoes (WHERE ProfessorId) | List render | Index(ProfessorId) |
| CA-002 | POST /api/questoes + validação | Form submit | Insert |
| CA-003 | Validação backend | Validação frontend | - |
| CA-004 | Comparação opções | Highlight erro | - |
| CA-005 | PUT /api/questoes/{id} | Form edit | Update |
| CA-006 | PATCH /api/questoes/{id}/delete | Confirm modal | Update (Ativa=false) |
| CA-007 | Questão.Ativa check em Prova | Badge deletada | Soft delete |
| CA-008 | GET /api/questoes/{id} | Modal + display | Select |
| CA-009 | Autenticação + 403 se ProfessorId ≠ | Frontend navega | Authorization |
| CA-010 | Questão.Id referenciado | Prova multiselect | FK(QuestaoId) |
| CA-011 | Length validation | Input counter | Varchar(1000) |
| CA-012 | DataCriacao, DataAtualizacao | Display format | Timestamps |
| CA-013 | Índice + query optimizada | Lazy load | Index(ProfessorId) |
| CA-014 | - | CSS Grid responsive | - |
| CA-015 | Prova.QuestaoIds array | Prova editor | FK relationship |

---

**Documento:** `03-criterios-de-aceite.md`  
**Status:** ✅ COMPLETO  
**Próximo:** Etapa 4 (Exploração Repositório)


