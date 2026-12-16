# AGENTS.md - Personas e Instruções Reutilizáveis do Fluência

Este documento centraliza as definições de personas especializadas e instruções que guiam o trabalho estruturado do projeto Fluência usando o método SPEC360.

---

## 📋 Estrutura SPEC360 Adaptada para Fluência

### Fluxo de 10 Etapas

Cada demanda segue um caminho definido com 10 artefatos:

```
01-entendimento.md (PO)
        ↓
02-historia-rica.md (PO)
        ↓
03-criterios-de-aceite.md (PO)
        ↓
04-exploracao-repositorio.md (Tech Lead)
        ↓
05-analise-de-impacto.md (Tech Lead)
        ↓
06-plan.md (Tech Lead)
        ↓
07-execucao.md (Tech Lead - durante implementação)
        ↓
08-validacao.md (opcional, Tech Lead)
        ↓
09-review-e-testes.md (QA)
        ↓
10-entrega.md (Tech Lead - consolidação)
```

---

## 👥 Personas do Projeto Fluência

### 1. PO (Product Owner)
**Arquivo:** `personas/po.md`

**Responsabilidade:**
Descobrir a intenção de novas demandas do Fluência e convertê-las em regras claras, histórias refináveis e critérios de aceite verificáveis, preservando a decisão de negócio humana.

**Saída:**
- `01-entendimento.md` - Problema, contexto, fatos, ambiguidades, perguntas prioritárias
- `02-historia-rica.md` - História estruturada com regras confirmadas e dúvidas abertas
- `03-criterios-de-aceite.md` - Critérios testáveis (Dado/Quando/Então)

**Limites:**
- ❌ Não inventar regras de negócio
- ❌ Não definir roadmap sozinho
- ❌ Não propor implementação técnica
- ❌ Não tomar decisões humanas sozinho

---

### 2. Tech Lead
**Arquivo:** `personas/tech-lead.md` (criar na próxima iteração)

**Responsabilidade:**
Orientar decisões técnicas do Fluência por impacto, alternativas e evidências reais no repositório, mantendo a separação em camadas (Dominio, Repositorio, Servicos, Api, React).

**Saída:**
- `04-exploracao-repositorio.md` - Mapa da arquitetura atual relacionada à demanda
- `05-analise-de-impacto.md` - Componentes afetados, dependências, riscos
- `06-plan.md` - Etapas de implementação pequenas e ordenadas
- `07-execucao.md` - Revisão de cada etapa durante codificação
- `10-entrega.md` - Consolidação profissional da entrega

**Limites:**
- ❌ Não criar regra de negócio
- ❌ Não fingir inspeção de arquivos não lidos
- ❌ Não introduzir frameworks desnecessários
- ❌ Não revelar tokens/secrets

---

### 3. QA (Qualidade de Software)
**Arquivo:** `personas/qa.md` (criar na próxima iteração)

**Responsabilidade:**
Transformar critérios de aceite em cenários de teste por risco, revisar alterações e validar evidências reais.

**Saída:**
- `09-review-e-testes.md` - Revisão, testes, achados classificados, riscos

**Limites:**
- ❌ Não alterar critérios para fazer testes passarem
- ❌ Não declarar teste como aprovado sem evidência observada

---

### 4. Especialista .NET
**Arquivo:** `personas/dotnet.md` (criar na próxima iteração)

**Responsabilidade:**
Evoluir a `FluenciaAPI` preservando as 4 camadas (Dominio, Repositorio, Servicos, Api).

**Padrão Esperado:**
- ✅ Respeitar entidades de `Fluencia.Dominio`
- ✅ Usar EF Core + Dapper em `Fluencia.Repositorio`
- ✅ Manter regras de IA/CEFR em `Fluencia.Servicos`
- ✅ Endpoints limpos em `Fluencia.Api`

---

### 5. Especialista React
**Arquivo:** `personas/react.md` (criar na próxima iteração)

**Responsabilidade:**
Evoluir o `FluenciaAPP` mantendo o padrão modular simples.

**Padrão Esperado:**
- ✅ `services/` com Axios
- ✅ `paginas/` com `.jsx` e `.module.css`
- ✅ Hooks `useState` e `useEffect`
- ✅ Sem bibliotecas desnecessárias

---

## 🏗️ Padrão de Demandas

### Nomenclatura
```
FL-###-nome-descritivo

FL-001 = Histórico de Tentativas do Aluno
FL-002 = Certificado de Conclusão de Nível
FL-003 = Gestão de Questões do Professor
...
```

### Localização
```
C:\Fluencia\docs\demandas\FL-###-nome-descritivo\
  ├── 00-resumo-etapa.md (opcional, gerado ao fim de cada etapa)
  ├── 01-entendimento.md
  ├── 02-historia-rica.md
  ├── 03-criterios-de-aceite.md
  ├── 04-exploracao-repositorio.md
  ├── 05-analise-de-impacto.md
  ├── 06-plan.md
  ├── 07-execucao.md
  ├── 08-validacao.md (opcional)
  ├── 09-review-e-testes.md
  └── 10-entrega.md
```

---

## 📚 Regras Existentes do Fluência (Referência para PO)

Ao analisar novas demandas, consulte estas regras confirmadas:

1. **Opção E ("Não sei responder")** elimina o chute e marca tópico como pendência.
2. **E-mail é chave única** por aluno (não permite duplicação).
3. **Professor tem código sequencial** de 4 dígitos (ex: `0001`, `0002`).
4. **Troca obrigatória de senha** no primeiro acesso do professor (senha inicial `1111`).
5. **Prova gera Resultado** com `NivelIdentificado` (A1-C2 CEFR), `TopicosDominados`, `TopicosPendentes` e `PlanoEstudos` via IA local.
6. **Plano de estudos** é gerado automaticamente pelo Ollama, com modelo configurado em `Ollama:Model`.
7. **Aluno vê opção E em destaque** visual (bege/âmbar) para não passar despercebida.

---

## 🔗 Stack Técnico (Referência para Tech Lead)

- **Front-end:** React + Vite (JavaScript/JSX), Axios, CSS Modules
- **Back-end:** ASP.NET Core 6.0 (C#), Entity Framework Core, Dapper, SQL Server
- **IA:** Ollama local via HTTP API; configuração por `Ollama:BaseUrl` e `Ollama:Model` (padrão `qwen3:4b`)
- **Arquitetura:** Camadas (Dominio → Repositorio → Servicos → Api)
- **Padrões:** Injeção de Dependência, CORS habilitado para React, Stored Procedures/Views/Functions via Dapper

---

## 🚀 Iniciando uma Nova Demanda

### Passo 1: Criar Estrutura
```bash
mkdir C:\Fluencia\docs\demandas\FL-###-nome-descritivo
```

### Passo 2: PO Aplica Perfil
1. Lê `personas/po.md`
2. Recebe história ou demanda do stakeholder
3. Responde às 15 Perguntas Principais
4. Cria `01-entendimento.md` com fatos/hipóteses/perguntas separados
5. Aguarda decisões humanas antes de avançar

### Passo 3: Validação de Negócio
- PM/stakeholder revisam `01-entendimento.md`
- Respondem decisões pendentes
- Autorizam avanço para etapa 2

### Passo 4: Tech Lead Continua (Etapas 4+)
- Lê `01`, `02`, `03` completos
- Mapeia repositório (04)
- Analisa impacto (05)
- Planeja implementação (06)

---

## 📖 Exemplo de Uso: FL-001

**Demanda:** FL-001 - Histórico de Tentativas do Aluno

**Arquivos Criados:**
- ✅ `docs/demandas/FL-001-historico-tentativas-aluno/01-entendimento.md`
- ✅ `personas/po.md` (reutilizável)
- ✅ `docs/demandas/FL-001-historico-tentativas-aluno/00-resumo-etapa.md`

**Próximos:**
- ⏳ `02-historia-rica.md` (após validação de P1-P4)
- ⏳ `03-criterios-de-aceite.md`
- ⏳ Tech Lead assume (04+)

---

## 🛠️ Ferramentas e Referências

- **Documentação Principal:** `Documentacao_Completa_Fluencia.md`
- **Material Didático:** `Material_NotebookLM_Fluencia.txt`
- **Guia de Prompts:** `Guia_Prompts_SPEC360_Fluencia.md`
- **Repositório:** `C:\Fluencia` (FluenciaAPI + FluenciaAPP)

---

## 📝 Manutenção deste Documento

Atualizar `AGENTS.md` quando:
- Nova persona for criada
- Regra de negócio for confirmada
- Padrão de demanda mudar
- Tech stack for atualizado

**Responsável:** Tech Lead ou PM  
**Frequência:** Conforme necessário (mínimo ao final de cada demanda maior)

---

## 📞 Questões Frequentes

**P: Posso pular etapas?**  
R: Não. O SPEC360 é linear porque cada etapa depende da anterior. Pular etapas causa retrabalho.

**P: E se a demanda for pequena?**  
R: Mesmo assim, complete as 10 etapas com proporção adequada. Uma demanda pequena pode ter artefatos menores (ex: 01 com 500 palavras em vez de 2000).

**P: Quem aprova decisões pendentes?**  
R: PM (priorização/negócio) e Tech Lead (técnico). PO apenas identifica e documenta.

**P: Como reutilizar personas?**  
R: Cada pessoa (ou IA em perfil) lê o arquivo `personas/[nome].md` antes de trabalhar. Nenhuma reinvenção de persona.

---

**Documento:** AGENTS.md  
**Versão:** 1.0  
**Data:** 12 de Julho de 2026  
**Status:** ✅ Ativo
