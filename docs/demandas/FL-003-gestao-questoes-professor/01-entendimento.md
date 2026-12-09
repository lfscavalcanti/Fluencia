# FL-003: Entendimento - Gestão de Questões do Professor

**Data:** 09 de Dezembro de 2026  
**Status:** ⏳ AGUARDANDO DECISÕES DE NEGÓCIO

---

## 🎯 Demanda Inicial

**Título:** Gestão de Questões do Professor  
**Escopo:** Permitir que professores criem, editem, deletem e organizem questões de múltipla escolha para provas.

---

## 🔍 15 Perguntas Principais

### P1-P5: Escopo e Funcionalidades

**P1: Qual é a prioridade desta demanda?**
- Opção A: Alta (começar imediatamente)
- Opção B: Média (depois de outra)
- Opção C: Baixa (roadmap futuro)

**P2: Questões podem ser criadas por alunos ou apenas por professores?**
- Opção A: Apenas professores (autorizado por código 4-dígitos)
- Opção B: Alunos + Professores (com aprovação)
- Opção C: Sistema automatizado (IA gera)

**P3: Questões são específicas de um professor ou compartilhadas entre todos?**
- Opção A: Privadas (cada professor vê suas próprias)
- Opção B: Compartilhadas (todos veem, mas editam apenas próprias)
- Opção C: Ambas (privadas + biblioteca compartilhada)

**P4: Que campos a questão deve ter?**
- Opção A: Mínimo (texto, 4 opções, resposta correta, nível CEFR)
- Opção B: Padrão (+ tópico gramatical, dificuldade)
- Opção C: Completo (+ tags, contexto, ID original, histórico de edições)

**P5: Deve haver limite de questões por professor?**
- Opção A: Não (ilimitado)
- Opção B: Sim (máx 500 ativas)
- Opção C: Por plano (assinatura determina limite)

---

### P6-P10: Fluxo de Trabalho

**P6: Como o professor acessa a gestão de questões?**
- Opção A: Dashboard do professor (menu principal)
- Opção B: Integrado na criação de provas
- Opção C: Ambas (dashboard + inline)

**P7: Deve haver modo de visualização prévia (aluno)?**
- Opção A: Não (professor vê como admin)
- Opção B: Sim (prototipagem antes de usar)
- Opção C: Sim + teste com alunos-piloto

**P8: Deve haver versionamento de questões?**
- Opção A: Não (replace simples)
- Opção B: Sim (manter histórico, poder reverter)
- Opção C: Sim + rastrear mudanças (quem editou, quando)

**P9: Deve haver validação de questão antes de usar em prova?**
- Opção A: Não (usar direto)
- Opção B: Sim (verificar por bugs - opções duplicadas, etc)
- Opção C: Sim + análise estatística (% acerto esperado por nível)

**P10: Deve haver relatório de performance de questão?**
- Opção A: Não (foco em CRUD apenas)
- Opção B: Sim (% alunos que acertaram, tempo médio)
- Opção C: Sim + sugestões de melhoria (IA analisa questão difícil)

---

### P11-P15: Restrições e Integração

**P11: Questões deletadas devem ser:?**
- Opção A: Permanentemente removidas (delete físico)
- Opção B: Arquivadas (soft delete, escondidas)
- Opção C: Ambas (soft delete por padrão, admin pode purgar)

**P12: Deve haver permissionamento granular (professor A não vê questões de B)?**
- Opção A: Não (simplificar - todos veem tudo)
- Opção B: Sim (isolamento completo)
- Opção C: Sim + compartilhamento voluntário (opt-in)

**P13: Integração com provas existentes:?**
- Opção A: Questões podem ser linkadas a múltiplas provas
- Opção B: Questões são copiadas em cada prova (não compartilham)
- Opção C: Ambas (reutilizar OU copiar conforme professor prefere)

**P14: Deve haver importação em massa (CSV/Excel)?**
- Opção A: Não (manual apenas)
- Opção B: Sim (upload de arquivo)
- Opção C: Sim + IA parse (texto livre + GPT estrutura)

**P15: Qual é a complexidade esperada?**
- Opção A: MVP (CRUD básico, 1-2 semanas)
- Opção B: Padrão (+ validação + performance, 2-3 semanas)
- Opção C: Completo (+ versionamento + IA, 3-4 semanas)

---

## 📊 Mapeamento de Respostas

| Pergunta | Fatos | Hipóteses | Abertas |
|----------|-------|-----------|---------|
| P1 (Prioridade) | - | Alta (após FL-002) | ❓ |
| P2 (Quem cria) | Professores têm código 4-dígitos | Apenas professores | ❓ |
| P3 (Privacidade) | Sistema atual isolado por aluno | Privadas por professor | ❓ |
| P4 (Campos) | Questao.cs tem: texto, opções, nível | Mínimo OK + tópico | ❓ |
| P5 (Limite) | Não mencionado | Sem limite (MVP) | ❓ |
| P6 (Acesso) | Dashboard do professor existe | Menu principal (+1 aba) | ❓ |
| P7 (Prévia) | Não existe em FL-001 | Não prioritário | ❓ |
| P8 (Versionamento) | Questões atuais sem histórico | Não prioritário (MVP) | ❓ |
| P9 (Validação) | Questões usadas diretamente em prova | Validação básica | ❓ |
| P10 (Relatório) | Resultado.cs guarda dados | Não prioritário (Fase 2) | ❓ |
| P11 (Delete) | Sistema SLA: alunos deletados | Soft delete padrão | ❓ |
| P12 (Permissão) | Alunos isolados por email | Sim (isolamento OK) | ❓ |
| P13 (Provas) | Prova.cs tem QuestaoIds | Ambas (reutilizar OK) | ❓ |
| P14 (Importação) | Sem precedente em FL-001 | Não prioritário (Fase 2) | ❓ |
| P15 (Complexidade) | 1 semana para FL-001 | MVP (semana 1-2) | ❓ |

---

## 🏗️ Hipóteses de Negócio (Propostas)

Com base em FL-001 + FL-002 + padrões do projeto:

**H1 - Escopo MVP:**
- ✅ CRUD de Questões (Create, Read, Update, Delete)
- ✅ Isolamento por professor (via código)
- ✅ Integração com Prova (questões linkadas)
- ✅ Sem versionamento, sem relatórios, sem IA

**H2 - Interface:**
- ✅ Dashboard do Professor → "Minhas Questões" (lista)
- ✅ Botões: Criar, Editar, Deletar, Visualizar
- ✅ Formulário com: Texto, 4 Opções, Resposta Correta, Nível, Tópico

**H3 - Dados:**
- ✅ Soft delete (Questao.Ativa = true/false)
- ✅ Sem versionamento
- ✅ Questão pode ser usada em múltiplas provas

**H4 - Performance:**
- ✅ Listar questões: < 100ms
- ✅ Criar questão: < 500ms
- ✅ Editar questão: < 500ms

**H5 - Segurança:**
- ✅ Professor A não vê questões de Professor B
- ✅ Aluno não consegue acessar editor
- ✅ Validação de entrada (XSS, SQL injection)

---

## 🎯 Decisões Recomendadas

**Para avançar para Etapa 2, PM deve responder:**

1. **Prioridade?** A / B / C
2. **Quem cria questões?** A / B / C
3. **Privacidade de questões?** A / B / C
4. **Campos mínimos?** A / B / C
5. **Versionamento necessário?** Não prioritário
6. **Relatórios de performance?** Fase 2
7. **Importação CSV?** Fase 2
8. **Complexidade alvo?** MVP (1-2 sem)

---

## 📝 Próximos Passos

1. ✅ PM/Stakeholder revisam `01-entendimento.md`
2. ✅ PM responde 15 perguntas (ou reduz para decisões-chave)
3. ✅ Tech Lead recolhe 3-5 decisões críticas
4. ✅ Avança para `02-historia-rica.md`

---

**Documento:** `01-entendimento.md`  
**Status:** ⏳ AGUARDANDO DECISÕES  
**Próximo:** PM responde + Etapa 2


