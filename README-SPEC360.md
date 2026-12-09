# 🚀 Bem-vindo ao SPEC360 Adaptado para Fluência

**Versão:** 1.0  
**Data:** 12 de Julho de 2026  
**Status:** ✅ Etapa 1 Concluída para FL-001

---

## 📌 O que é SPEC360?

SPEC360 é um método estruturado em **10 etapas** para transformar demandas de negócio em software entregável, preservando clareza, rastreabilidade e decisões humanas em cada passo.

No **Fluência**, adaptamos SPEC360 para:
- ✅ Manter controle de cada demanda com artefatos claros
- ✅ Separar papel do PO (negócio), Tech Lead (arquitetura) e QA (testes)
- ✅ Permitir revisões e validação humana em pontos críticos
- ✅ Reutilizar personas, regras e padrões em novas demandas

---

## 📂 Estrutura de Pastas

```
C:\Fluencia\
│
├── 📋 AGENTS.md                          ← Instruções reutilizáveis de personas
├── 📋 ETAPA1-CHECKLIST.md                ← Validação visual da Etapa 1
├── 📋 README-SPEC360.md                  ← Este arquivo
│
├── 📁 personas/                          ← Definições de cada role
│   ├── po.md ✅                          ← Product Owner (criado)
│   ├── tech-lead.md ⏳                   ← Liderança Técnica (próximo)
│   ├── qa.md ⏳                          ← Qualidade de Software (próximo)
│   ├── dotnet.md ⏳                      ← Especialista .NET (próximo)
│   └── react.md ⏳                       ← Especialista React (próximo)
│
├── 📁 docs/
│   ├── Documentacao_Completa_Fluencia.md ← Visão técnica completa
│   ├── Material_NotebookLM_Fluencia.txt  ← Detalhes de cada classe
│   │
│   └── 📁 demandas/                      ← Todas as demandas do projeto
│       ├── INDEX.md ✅                   ← Rastreamento central de demandas
│       │
│       └── 📁 FL-001-historico-tentativas-aluno/
│           ├── 00-resumo-etapa.md ✅    ← Resumo executivo da etapa 1
│           ├── 01-entendimento.md ✅    ← Análise PO: problema, fatos, perguntas
│           ├── 02-historia-rica.md ⏳   ← Próximo: história estruturada
│           ├── 03-criterios-de-aceite.md ⏳
│           ├── 04-exploracao-repositorio.md ⏳
│           ├── 05-analise-de-impacto.md ⏳
│           ├── 06-plan.md ⏳
│           ├── 07-execucao.md ⏳
│           ├── 08-validacao.md ⏳
│           ├── 09-review-e-testes.md ⏳
│           └── 10-entrega.md ⏳
│
└── 📁 FluenciaAPI/                       ← Código (não alterado nesta etapa)
    └── FluenciaAPP/
```

---

## 🎯 10 Etapas do SPEC360

```
ETAPA 1 ✅ → ETAPA 2 ⏳ → ETAPA 3 ⏳ → ETAPA 4 ⏳ → ... → ETAPA 10 ⏳
(Negócio)   (Negócio)   (Negócio)   (Tech)       (Tech)      (Tech)
```

| # | Artefato | Perfil | Responsabilidade | Entrada | Saída |
|---|----------|--------|------------------|---------|-------|
| **01** | Entendimento | PO | Descobrir problema, fatos, ambiguidades | História bruta | Fatos + Perguntas |
| **02** | História Rica | PO | Estruturar história com regras confirmadas | 01 + decisões | História refinada |
| **03** | Critérios de Aceite | PO | Derivar critérios testáveis (Dado/Quando/Então) | 02 | Critérios verificáveis |
| **04** | Exploração Repositório | Tech Lead | Mapear arquitetura atual relacionada à demanda | 01-03 | Mapa de código |
| **05** | Análise de Impacto | Tech Lead | Relacionar mudanças aos componentes afetados | 02-04 | Riscos + dependências |
| **06** | Plan | Tech Lead | Dividir implementação em etapas pequenas | 05 | Passos ordenados |
| **07** | Execução | Tech Lead | Revisar cada etapa durante implementação | Código + diff | Validação por etapa |
| **08** | Validação | Tech Lead (opcional) | Executar testes automatizados | Código | Resultados verificados |
| **09** | Review e Testes | QA | Revisar bugs, regressões, cobertura de testes | 08 + código | Achados classificados |
| **10** | Entrega | Tech Lead | Consolidar entrega profissional com evidências | 01-09 | Documento final |

---

## 🟢 FL-001: Histórico de Tentativas do Aluno (STATUS ATUAL)

### Etapa 1: Entendimento ✅ CONCLUÍDO

**Arquivo:** `docs/demandas/FL-001-historico-tentativas-aluno/01-entendimento.md`

**O que foi feito:**
- ✅ Problema identificado: aluno não tem visão consolidada do histórico
- ✅ Usuário alvo: Aluno (após ≥1 teste)
- ✅ Escopo MVP: listar histórico + expandir plano + refazer prova
- ✅ 5 Regras confirmadas com fontes
- ✅ 3 Exceções críticas documentadas
- ✅ 3 Decisões pendentes explícitas (P1-P3)
- ✅ 4 Perguntas prioritárias que bloqueiam aceite

**Qualidade:** 🟢 11/11 critérios atendidos

**Próximo:** Aguardar resposta da P1 (crítica) do PM para iniciar Etapa 2

---

## ⏳ Próximas Demandas Propostas

| ID | Demanda | Usuário | Prioridade | Pré-requisito |
|----|---------|---------|-----------|---------------|
| FL-002 | Certificado de Conclusão | Aluno | Média | FL-001 (histórico) |
| FL-003 | Gestão de Questões | Professor | Alta | - |
| FL-004 | Relatório de Desempenho | Professor | Média-Alta | FL-003 |
| FL-005 | Recuperação de Senha | Professor | Baixa | - |

---

## 📖 Como Usar Este Repositório

### Para PO (Product Owner)

1. **Iniciar nova demanda:**
   ```bash
   mkdir C:\Fluencia\docs\demandas\FL-###-nome-descritivo
   ```

2. **Ler persona:**
   ```
   Leia: C:\Fluencia\personas\po.md
   ```

3. **Executar Etapas 1-3:**
   - Entendimento (01-entendimento.md)
   - História Rica (02-historia-rica.md)
   - Critérios de Aceite (03-criterios-de-aceite.md)

4. **Referências:**
   - Documentação: `docs/Documentacao_Completa_Fluencia.md`
   - Regras existentes: `AGENTS.md`
   - Exemplo: `docs/demandas/FL-001-historico-tentativas-aluno/`

---

### Para Tech Lead

1. **Revisar demanda já refinada:**
   ```
   Leia: docs/demandas/FL-###/01-entendimento.md
         docs/demandas/FL-###/02-historia-rica.md
         docs/demandas/FL-###/03-criterios-de-aceite.md
   ```

2. **Ler persona:**
   ```
   Leia: C:\Fluencia\personas\tech-lead.md (criar se não existir)
   ```

3. **Executar Etapas 4-7:**
   - Exploração Repositório (04-exploracao-repositorio.md)
   - Análise de Impacto (05-analise-de-impacto.md)
   - Plan (06-plan.md)
   - Execução (07-execucao.md)

4. **Referências:**
   - Instruções: `AGENTS.md`
   - Código-fonte: `FluenciaAPI/`, `FluenciaAPP/`

---

### Para QA (Qualidade)

1. **Revisar critérios e código:**
   ```
   Leia: docs/demandas/FL-###/03-criterios-de-aceite.md
         Código-fonte (após Tech Lead implementar)
   ```

2. **Ler persona:**
   ```
   Leia: C:\Fluencia\personas\qa.md (criar se não existir)
   ```

3. **Executar Etapas 9:**
   - Review e Testes (09-review-e-testes.md)

---

## 🔗 Referências Rápidas

### Documentação
- 📋 **Visão Completa:** `docs/Documentacao_Completa_Fluencia.md`
- 📋 **Material Didático:** `docs/Material_NotebookLM_Fluencia.txt`
- 📋 **Guia de Prompts:** `docs/Guia_Prompts_SPEC360_Fluencia.md`

### Configuração SPEC360
- 🛠️ **Instruções Centrais:** `AGENTS.md`
- 👥 **Personas:** `personas/*.md`
- 📊 **Rastreamento:** `docs/demandas/INDEX.md`

### Exemplo Completo (FL-001)
- ✅ **Resumo:** `docs/demandas/FL-001-historico-tentativas-aluno/00-resumo-etapa.md`
- ✅ **Entendimento:** `docs/demandas/FL-001-historico-tentativas-aluno/01-entendimento.md`
- ✅ **Checklist:** `ETAPA1-CHECKLIST.md`

---

## ❓ Dúvidas Frequentes

### P: Como iniciar uma nova demanda?

**R:** 
1. Criar pasta `docs/demandas/FL-###-nome/`
2. Executar Etapa 1 aplicando persona PO (ler `personas/po.md`)
3. Gerar `01-entendimento.md`
4. Submeter para validação de negócio
5. Aguardar decisões pendentes
6. Prosseguir para Etapa 2

---

### P: Por que 10 etapas e não menos?

**R:** Cada etapa tem um propósito específico:
- **01-03:** Garantir que problema está claro e critérios são verificáveis
- **04-07:** Garantir que solução é viável, impacto é mapeado, implementação é planejada
- **08-10:** Garantir que código está validado e entrega é profissional

Pular etapas causa retrabalho mais tarde.

---

### P: Posso fazer Etapas 1-3 em paralelo?

**R:** Não. São sequenciais:
- Etapa 1 (entendimento) → Etapa 2 (história) → Etapa 3 (critérios)

Mas você pode ter **múltiplas demandas em paralelo** (uma em Etapa 1, outra em Etapa 5, etc.).

---

### P: Quem aprova decisões pendentes?

**R:** 
- **PM/Stakeholder:** Decisões de negócio (escopo, prioridade, regras)
- **Tech Lead:** Decisões técnicas (formato de dados, arquitetura)
- **PO:** Apenas identifica e documenta; não aprova sozinho

---

## 🚀 Próximas Ações (Hoje)

1. ✅ **Leia:** `ETAPA1-CHECKLIST.md` (validação visual)
2. ✅ **Leia:** `docs/demandas/FL-001-historico-tentativas-aluno/01-entendimento.md` (análise completa)
3. 📧 **Envie para PM:** Decisão P1 (status "Melhorou/Piorou"?)
4. 📧 **Envie para Tech Lead:** Perguntas P2, P3 (padrão de sessão, formato de dados)
5. ⏳ **Aguarde respostas** antes de iniciar Etapa 2

---

## 📝 Manutenção

**Atualizar este README quando:**
- Nova persona for criada
- Novo artefato for gerado
- Padrão de demanda mudar
- Status de demanda avançar

**Responsável:** PO ou Tech Lead  
**Frequência:** Fim de cada sprint

---

## 🎯 Visão da Etapa 1

```
📌 PROBLEMA IDENTIFICADO
   └─ Aluno não vê histórico consolidado

📌 VALOR CONFIRMADO
   └─ Retenção + Pedagogia + Dados

📌 ESCOPO MVP
   ├─ Listar histórico
   ├─ Expandir plano anterior
   └─ Refazer prova

📌 REGRAS CONFIRMADAS (5)
   ├─ Acesso restrito ao próprio histórico
   ├─ Ordenação DESC por data
   ├─ Dados por tentativa (data, nível, tópicos)
   ├─ Plano oculto por padrão
   └─ Ligação com prova atual

📌 EXCEÇÕES CRÍTICAS (3)
   ├─ Sem histórico → mensagem + botão
   ├─ Resultado ausente → não incluir
   └─ Sem autenticação → redirecionar

📌 DECISÕES PENDENTES (3)
   ├─ P1: Status "Melhorou/Piorou" (CRÍTICA)
   ├─ P2: Padrão de sessão (MÉDIA)
   └─ P3: Formato de dados (MÉDIA)

✅ ETAPA 1 CONCLUÍDA
   └─ Pronto para validação de negócio
```

---

**Documento:** README-SPEC360.md  
**Versão:** 1.0  
**Data:** 12 de Julho de 2026  
**Status:** ✅ Ativo

**Próxima Leitura Recomendada:**
1. `ETAPA1-CHECKLIST.md` (5 min)
2. `docs/demandas/FL-001-historico-tentativas-aluno/01-entendimento.md` (15 min)
3. `AGENTS.md` (10 min)
