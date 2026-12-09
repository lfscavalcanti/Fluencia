# Índice de Demandas - Projeto Fluência

Rastreamento centralizado de todas as demandas do Fluência com status de cada etapa SPEC360.

---

## 📊 Status Geral

| Demanda | Usuário | Status | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | Última Atualização |
|---------|---------|--------|----|----|----|----|----|----|----|----|----|----|-------------------|
| FL-001: Histórico Tentativas | Aluno | 🟡 Em Andamento | ✅ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | 12/07/2026 |
| FL-002: Certificado | Aluno | 🔴 Não Iniciado | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | - |
| FL-003: Gestão Questões | Professor | 🔴 Não Iniciado | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | - |
| FL-004: Relatório Turma | Professor | 🔴 Não Iniciado | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | - |
| FL-005: Recuperação Senha | Professor | 🔴 Não Iniciado | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | ⏳ | - |

**Legenda:**
- ✅ Concluído
- 🟡 Em andamento
- ⏳ Pendente
- ❌ Bloqueado
- 🔴 Não iniciado

---

## 🎯 FL-001: Histórico de Tentativas do Aluno

**Usuário:** Aluno  
**Descrição:** Aluno pode visualizar histórico consolidado de todas as suas tentativas com data, nível, tópicos e plano de estudos.

**Status Atual:** 🟡 Em Andamento (Etapa 1 Concluída)

### Etapas

| # | Artefato | Status | Localização | Notas |
|---|----------|--------|-------------|-------|
| 01 | Entendimento | ✅ Concluído | `FL-001-historico-tentativas-aluno/01-entendimento.md` | Pronto para validação de negócio |
| 02 | História Rica | ⏳ Pendente | - | Aguarda decisões P1-P4 |
| 03 | Critérios de Aceite | ⏳ Pendente | - | Depende de 02 |
| 04 | Exploração Repositório | ⏳ Pendente | - | Depende de Tech Lead |
| 05 | Análise de Impacto | ⏳ Pendente | - | Depende de 04 |
| 06 | Plan | ⏳ Pendente | - | Depende de 05 |
| 07 | Execução | ⏳ Pendente | - | Durante implementação |
| 08 | Validação | ⏳ Pendente | - | Opcional |
| 09 | Review e Testes | ⏳ Pendente | - | Após implementação |
| 10 | Entrega | ⏳ Pendente | - | Consolidação final |

### Decisões Pendentes (Bloqueiam Etapa 2)

| ID | Pergunta | Prioridade | Responsável |
|----|----------|-----------|-------------|
| P1 | Status "Melhorou/Piorou/Manteve" aparece? | 🔴 CRÍTICA | PM |
| P2 | Aluno logado por props ou busca na API? | 🟡 MÉDIA | Tech Lead |
| P3 | TopicosDominados em qual formato (JSON)? | 🟡 MÉDIA | Tech Lead |
| P4 | Paginação desde primeira versão? | 🟢 BAIXA | PM/Tech Lead |

### Próximas Ações

1. ✍️ **Responsável:** PM  
   **Ação:** Responder P1 (decisão crítica)  
   **Prazo:** ASAP

2. ✍️ **Responsável:** Tech Lead  
   **Ação:** Verificar P2, P3 consultando código  
   **Prazo:** Após P1

3. ✍️ **Responsável:** PO  
   **Ação:** Iniciar Etapa 2 (02-historia-rica.md) após decisões

---

## 🎯 FL-002: Certificado de Conclusão de Nível

**Usuário:** Aluno  
**Descrição:** Aluno recebe certificado (PDF/imagem) ao atingir nível B1+ ou completar 10 testes.

**Status Atual:** 🔴 Não Iniciado

### Prioridade
Média (depende de FL-001 ser liberado)

### Próximas Ações
⏳ Aguardar aprovação de FL-001 antes de iniciar

---

## 🎯 FL-003: Gestão Avançada de Questões

**Usuário:** Professor  
**Descrição:** Professor pode editar, deletar e desativar questões da prova (além de cadastrar).

**Status Atual:** 🔴 Não Iniciado

### Prioridade
Alta (valor pedagógico)

### Próximas Ações
⏳ Iniciar após FL-001 estabilizar (pode ser paralelo)

---

## 🎯 FL-004: Relatório de Desempenho da Turma

**Usuário:** Professor  
**Descrição:** Dashboard com agregação de alunos, tópicos mais errados, distribuição de níveis CEFR.

**Status Atual:** 🔴 Não Iniciado

### Prioridade
Média-Alta (valor para escola)

### Próximas Ações
⏳ Aguardar FL-003 concluído + dados consolidados

---

## 🎯 FL-005: Recuperação de Senha do Professor

**Usuário:** Professor  
**Descrição:** Professor perde código/senha de 4 dígitos → fluxo de reset via email.

**Status Atual:** 🔴 Não Iniciado

### Prioridade
Baixa-Média (suporte/segurança)

### Próximas Ações
⏳ Iniciar após core do sistema estabilizar

---

## 📈 Roadmap Recomendado

```
SPRINT 1 (Semana 1-2):
  ✅ FL-001: Histórico Tentativas (01-03 finalizadas)
  
SPRINT 2 (Semana 3-4):
  ✅ FL-001: Implementação (04-10 finalizadas)
  🟡 FL-003: Gestão Questões (iniciar em paralelo)
  
SPRINT 3 (Semana 5-6):
  ✅ FL-003: Implementação
  🟡 FL-002: Certificado (iniciar)
  
SPRINT 4 (Semana 7-8):
  ✅ FL-002: Implementação
  🟡 FL-004: Relatório Turma (iniciar)
  
SPRINT 5 (Semana 9+):
  ✅ FL-004: Implementação
  🟡 FL-005: Recuperação Senha
```

---

## 🔗 Referências Rápidas

- **AGENTS.md:** `C:\Fluencia\AGENTS.md` - Personas e instruções
- **Personas:** `C:\Fluencia\personas\*.md`
- **Documentação:** `C:\Fluencia\docs\Documentacao_Completa_Fluencia.md`
- **Material Didático:** `C:\Fluencia\docs\Material_NotebookLM_Fluencia.txt`

---

## 📝 Manutenção

**Atualizar este documento quando:**
- Uma etapa de demanda for concluída
- Uma decisão pendente for respondida
- Uma nova demanda for identificada
- Status de qualquer demanda mudar

**Responsável:** PO ou Tech Lead  
**Frequência:** Fim de cada sprint (semanal)

---

**Documento:** INDEX.md (Demandas)  
**Versão:** 1.0  
**Data:** 12 de Julho de 2026  
**Status:** ✅ Ativo

