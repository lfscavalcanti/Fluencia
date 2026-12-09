# FL-002: Entendimento - Certificado de Conclusão de Nível

**Data:** 09 de Dezembro de 2026  
**Status:** ⏳ EM PROGRESSO (Etapa 1 - PO)

---

## 🎯 Objetivo

Explorar e mapear a demanda **FL-002 (Certificado de Conclusão de Nível)** respondendo às 15 perguntas principais, separando **fatos**, **hipóteses** e **questões abertas**.

---

## 📋 15 Perguntas Principais (SPEC360)

### 🔍 P1: PROBLEMA - Por que?

**Pergunta:** Qual é o problema que queremos resolver?

**Resposta:** 
Alunos que concluem um nível CEFR (A1, A2, B1, B2, C1, C2) precisam de **prova de conclusão** (certificado) para:
- Comprovar aprendizado a terceiros
- Arquivar progresso pessoal
- Usar em currículum/candidaturas

Hoje, não há forma de o aluno **comprar/emitir certificado** ou **visualizar histórico de certificados**.

**Tipo:** ✅ **FATO** (problema real existe)

---

### 🎯 P2: OBJETIVO - O Que?

**Pergunta:** Qual é o resultado esperado?

**Resposta:**
Sistema deve permitir:
1. **Detectar conclusão de nível** quando aluno atinge 80%+ de acertos em prova final
2. **Gerar certificado digital** com:
   - Nome do aluno
   - Nível CEFR atingido (A1-C2)
   - Data de conclusão
   - Código único do certificado (rastreável)
   - Logo da Fluência/Art Manha
3. **Permitir aluno visualizar** seus certificados
4. **Permitir aluno baixar** PDF do certificado
5. **Permitir aluno compartilhar** (LinkedIn, email, etc)

**Tipo:** ✅ **FATO** (objetivo claro)

---

### 👥 P3: STAKEHOLDERS - Quem?

**Pergunta:** Quem são os envolvidos?

**Respostas:**

| Stakeholder | Papel | Interesse |
|-------------|-------|-----------|
| Aluno | End User | Obter/visualizar certificado |
| Professor | Validador | Revisar certificados emitidos |
| Admin/PM | Decisor | Configurar regras, design certificado |
| Art Manha | Negócio | Aumentar valor percebido do programa |

**Tipo:** ✅ **FATO** (stakeholders mapeados)

---

### 📍 P4: CONTEXTO - Onde?

**Pergunta:** Em qual contexto acontece?

**Respostas:**
- **Quando:** Após aluno completar nível e passar prova final (80%+)
- **Onde:** Sistema Fluência (web)
- **Como:** Aluno vê opção "Visualizar Certificados" no dashboard
- **Resultado:** Certificado PDF gerado/baixável

**Tipo:** ✅ **FATO** (contexto mapeado)

---

### 🔄 P5: FLUXO - Como?

**Pergunta:** Como o usuário interage?

**Resposta (Fluxo Principal):**
```
1. Aluno faz prova do nível X
2. Acerta 80%+
3. Sistema detecta "Nível Concluído"
4. Sistema oferece: "Gerar Certificado?"
5. Aluno confirma
6. Sistema gera PDF com dados do certificado
7. Aluno vê "Certificado Pronto" com opções:
   - Visualizar
   - Baixar
   - Compartilhar (LinkedIn, email)
8. Aluno pode acessar histórico de certificados anytime
```

**Tipo:** ⚠️ **HIPÓTESE** (fluxo proposto, precisa validar)

---

### 🔐 P6: REGRAS & CONSTRAINTS

**Pergunta:** Quais são as regras de negócio?

**Respostas (Conhecidas):**

| Regra | Status | Nota |
|------|--------|------|
| Certificado emitido se 80%+ acertos | ✅ CONFIRMADO | Vem de FL-001 (Histórico) |
| Um certificado por nível por aluno | ⚠️ HIPÓTESE | Aluno pode fazer B1 2x, qual emitir? |
| Certificado é válido eternamente | ⚠️ HIPÓTESE | Sem expiração? |
| Aluno pode emitir múltiplos PDFs | ⚠️ HIPÓTESE | Sem limite de downloads? |
| Professor aprova certificado? | ❓ ABERTO | Precisa validação humana? |
| Sistema gera automaticamente? | ⚠️ HIPÓTESE | Sem aprovação? |

**Tipo:** ⚠️ **HIPÓTESES** (precisa clarificar com stakeholder)

---

### 💡 P7: DADOS - Quais Informações?

**Pergunta:** Que dados são necessários?

**Respostas (Mapeados):**

**Dados Existentes (vêm de FL-001):**
```
- aluno.nome
- aluno.email
- resultado.nivelIdentificado (A1-C2)
- resultado.dataAvaliacao
- resultado.acertos (%)
```

**Dados Novos (precisam ser criados):**
```
- certificado.id (UUID)
- certificado.alunoId (FK)
- certificado.nivel (A1-C2)
- certificado.dataConclusao
- certificado.statusAprovacao (pendente/aprovado/rejeitado)
- certificado.pdfUrl (caminho do PDF gerado)
- certificado.codigoUnico (rastreável)
- certificado.dataEmissao
```

**Tipo:** ✅ **FATO** (dados mapeados)

---

### 🏗️ P8: ARQUITETURA - Sistema Existente?

**Pergunta:** Que já existe no sistema?

**Respostas:**

**Backend (já existe):**
- ✅ Modelo `Resultado.cs` (nível, data, acertos)
- ✅ Repositório para Resultado
- ✅ Endpoints API para resultado
- ✅ Autenticação/autorização

**Frontend (já existe):**
- ✅ Dashboard do aluno
- ✅ Padrão CSS Modules
- ✅ Padrão React (useState, useEffect)
- ✅ Service layer com Axios
- ✅ Integração com API

**Novo (precisa criar):**
- ❌ Entidade `Certificado.cs` (backend)
- ❌ Repositório `CertificadoRepositorio.cs` (backend)
- ❌ Service `CertificadoService.cs` (backend)
- ❌ Endpoints `CertificadoController.cs` (backend)
- ❌ Gerador de PDF (backend)
- ❌ Página "Meus Certificados" (frontend)
- ❌ Service `certificado.js` (frontend)
- ❌ UI para visualizar/baixar (frontend)

**Tipo:** ✅ **FATO** (arquitetura mapeada)

---

### ⚡ P9: PERFORMANCE & ESCALA

**Pergunta:** Qual é o impacto esperado?

**Respostas (Estimadas):**

| Item | Estimativa | Nota |
|------|-----------|------|
| **Alunos por dia concluindo nível** | 10-50 | Baixo impacto inicial |
| **Certificados em 1 ano** | 1,000-5,000 | Escala pequena |
| **Tamanho PDF** | 100-200 KB | Leve |
| **Tempo geração PDF** | 1-2 seg | Aceitável |
| **Armazenamento necessário** | 500 MB/ano | Mínimo |

**Tipo:** ⚠️ **HIPÓTESE** (números precisam validar)

---

### 🔒 P10: SEGURANÇA & PRIVACIDADE

**Pergunta:** Há riscos ou regulações?

**Respostas:**

**Riscos Identificados:**
1. **Certificado falsificado** → Alguém falsifica código único
   - **Mitigação:** Código único com hash + validação backend
   
2. **Vazamento de dados** → PDF com dados pessoais vaza
   - **Mitigação:** Apenas aluno/professor veem certificado
   
3. **Acesso não autorizado** → Usuário X vê certificado de Y
   - **Mitigação:** Verificar autenticação + autorização
   
4. **Replicação de certificado** → Aluno copia PDF e altera
   - **Mitigação:** Certificado digital com assinatura/blockchain (futuro)

**Regulações (LGPD/GDPR):**
- ✅ Dados pessoais no PDF protegidos
- ✅ Aluno pode solicitar exclusão

**Tipo:** ⚠️ **HIPÓTESE + FATO** (riscos identificados, mitigações propostas)

---

### 🎨 P11: UX/UI - Como Visualizar?

**Pergunta:** Qual deve ser a experiência do usuário?

**Respostas (Propostas):**

**Dashboard do Aluno (novo seção):**
```
┌─ MEUS CERTIFICADOS ─────────────────┐
│                                      │
│ ✅ Nível B1 - Concluído em 10/01    │
│    [Visualizar] [Baixar PDF]         │
│                                      │
│ ✅ Nível A1 - Concluído em 05/01    │
│    [Visualizar] [Baixar PDF]         │
│                                      │
│ ⏳ Nível A2 - Em Progresso (60%)     │
│                                      │
└──────────────────────────────────────┘
```

**PDF Certificado:**
```
┌─────────────────────────────────────┐
│          ART MANHA / FLUÊNCIA        │
│      Certificado de Conclusão        │
│                                      │
│  Certificamos que                   │
│                                      │
│  [NOME DO ALUNO]                    │
│                                      │
│  Completou com sucesso o nível      │
│          [NÍVEL CEFR]                │
│                                      │
│  Código: FL-2026-B1-001234           │
│  Data: 10 de Dezembro de 2026         │
│                                      │
│  _____________                       │
│  Assinatura Digital                  │
│                                      │
└─────────────────────────────────────┘
```

**Tipo:** ⚠️ **HIPÓTESE** (design proposto, precisa validar)

---

### 🚀 P12: MVP vs COMPLETO - Escopo?

**Pergunta:** Qual é o escopo da entrega?

**Respostas (Propostas):**

**MVP (Escopo Mínimo - Primeira Release):**
- ✅ Detectar conclusão de nível (80%+)
- ✅ Gerar certificado digital (PDF)
- ✅ Visualizar certificados (aluno)
- ✅ Baixar PDF
- ✅ Um certificado por nível (primeira vez)

**Futuro (Fora do MVP):**
- ❌ Reemitir certificado (aluno pode emitir múltiplos)
- ❌ Compartilhar direto em LinkedIn (integração)
- ❌ Certificado com assinatura digital
- ❌ Dashboard professor (revisar certificados)
- ❌ Histórico de certificados revogados

**Tipo:** ⚠️ **HIPÓTESE** (escopo proposto)

---

### 📅 P13: TIMELINE & PRIORIDADE

**Pergunta:** Qual é a urgência?

**Respostas (Estimadas):**

| Item | Estimativa |
|------|-----------|
| **Prioridade** | Alta (após FL-001 completo) |
| **Tempo Implementação** | 2-3 dias (3-4 horas/dia Tech Lead) |
| **Tempo Testes** | 1 dia |
| **Data Target** | 20 de Dezembro de 2026 |

**Tipo:** ⚠️ **HIPÓTESE** (timeline precisa validar com PM)

---

### 🔗 P14: DEPENDÊNCIAS & BLOQUEADORES

**Pergunta:** De que mais depende?

**Respostas:**

**Dependências:**
- ✅ FL-001 (Histórico) deve estar em produção
  - Precisa de `Resultado` com acertos (%)
  - Precisa de endpoint GET histórico
  
**Bloqueadores Identificados:**
1. ⚠️ Formato/Template do certificado não definido
   - **Ação:** PM/Design define template
   
2. ⚠️ Regra de "uma vez ou múltiplas vezes?" não clara
   - **Ação:** PM decide se aluno emite certificado multiple times por nível
   
3. ⚠️ Aprovação professor necessária?
   - **Ação:** PM decide se certificado é automático ou manual

**Tipo:** ⚠️ **HIPÓTESE** (bloqueadores identificados)

---

### 💰 P15: VALOR & ROI

**Pergunta:** Qual é o valor para negócio?

**Respostas:**

**Benefícios:**
1. **Valor para Aluno:** Prova tangível de aprendizado
2. **Valor para Negócio:** 
   - Aumenta percepção de qualidade
   - Alunos mais propensos a completar níveis
   - Fidelização (aluno coleciona certificados)
3. **Diferencial Competitivo:** Plataformas competitors cobram por certificado
   - Fluência oferece **grátis** = vantagem

**ROI Esperado:**
- 📊 +15% de alunos completando níveis
- 📊 +10% de retention (alunos volta para próximo nível)
- 💰 Oportunidade futura: cobrar certificado premium (assinado/físico)

**Tipo:** ⚠️ **HIPÓTESE** (números precisam validar)

---

## 📊 Resumo: Fatos vs Hipóteses vs Aberto

### ✅ FATOS (Confirmados - 7)
1. P1: Problema existe (alunos querem certificado)
2. P2: Objetivo claro (gerar + visualizar + baixar)
3. P3: Stakeholders mapeados
4. P4: Contexto definido
5. P7: Dados conhecidos (vêm de FL-001)
6. P8: Arquitetura identificada
7. P10: Riscos mapeados (com mitigações)

### ⚠️ HIPÓTESES (Precisam Validar - 6)
1. P5: Fluxo proposto (precisa validar UX)
2. P6: Regras de negócio (um certificado vs múltiplos?)
3. P9: Performance (números estimados)
4. P11: UI/Design (mockup proposto)
5. P12: Escopo MVP (definir limite)
6. P13: Timeline (5-7 dias estimado)

### ❓ ABERTO (Aguardando Decisão - 2)
1. P6: Professor aprova certificado automático?
2. P14: Template/Design do certificado definido?

---

## 🎯 Próximas Ações (Etapa 2)

### Validações Necessárias (com PM/Stakeholder)

**Questão 1: Regras de Certificado**
```
Aluno pode emitir certificado múltiplas vezes por nível?
[ ] SIM - Uma vez por nível, ponto
[ ] NÃO - Aluno pode fazer prova B1 novamente e gerar novo cert?
[ ] ? - PM decide
```

**Questão 2: Aprovação Humana**
```
Certificado é automático ou professor aprova?
[ ] AUTOMÁTICO - Passa em 80%, certificado sai
[ ] MANUAL - Professor revisa e aprova
[ ] ? - PM decide
```

**Questão 3: Certificado Premium**
```
Futuro: Cobrar por certificado físico/assinado?
[ ] SIM - Oferecer opção paga no futuro
[ ] NÃO - Sempre grátis
[ ] ? - PM decide
```

---

## 📝 Decisões Requeridas (antes de Etapa 2)

| Decisão | Opções | Recomendação | Status |
|---------|--------|--------------|--------|
| **D1: Múltiplos certificados por nível?** | Sim/Não | Sim (aluno pode retomar) | ⏳ Aguardando PM |
| **D2: Aprovação professor?** | Auto/Manual | Auto (gera na hora) | ⏳ Aguardando PM |
| **D3: Template certificado?** | Design/Padrão | Design novo | ⏳ Aguardando Design |

---

## ✅ Checklist Etapa 1

- [x] 15 Perguntas respondidas
- [x] Fatos, Hipóteses, Abertos separados
- [x] Stakeholders mapeados
- [x] Arquitetura explorada
- [x] Dados identificados
- [x] Riscos mapeados
- [x] UX/UI proposta
- [x] Dependências identificadas
- [ ] Decisões PM recebidas (próxima)

---

## 📋 Resumo Executivo (Para PM)

**FL-002: Certificado de Conclusão de Nível**

✅ **Status:** Conceito mapeado  
✅ **Complexidade:** Baixa-Média  
✅ **Dependência:** FL-001 (pronto)  
⏳ **Decisões Pendentes:** 3 (Regras, Aprovação, Template)  
📅 **Timeline Estimada:** 5-7 dias (após decisões)  

**Próximo:** PM valida decisões e autoriza Etapa 2

---

**Documento:** `01-entendimento.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 1)

**Autor:** PO (Kiro)  
**Próximo:** Etapa 2 (História Rica - após validações PM)

