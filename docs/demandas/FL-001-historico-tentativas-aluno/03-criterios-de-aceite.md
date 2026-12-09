# FL-001: Critérios de Aceite - Histórico de Tentativas do Aluno

## Objetivo
Derivar critérios de aceite observáveis e testáveis para a demanda FL-001, convertendo cada regra e comportamento da história rica em cenários verificáveis no formato Dado/Quando/Então.

---

## 📋 Resumo de Cobertura

| Área | Critérios | Cobertura |
|------|-----------|-----------|
| **Fluxo Principal** | CA-001 até CA-006 | Cenário feliz: aluno com histórico |
| **Exceções** | CA-007 até CA-009 | Primeira tentativa, sem autenticação |
| **Dados** | CA-010 até CA-012 | Desserialização, formatação, ordenação |
| **Integração** | CA-013 até CA-015 | Ligação com Prova, atualização em tempo real |

**Total: 15 Critérios de Aceite**

---

## 🟢 FLUXO PRINCIPAL (Aluno com Histórico)

### CA-001: Listar Histórico Ordenado por Data Decrescente

**Regra de Origem:** Regra 2 (Ordenação e Disponibilidade) + Regra 3 (Dados por Tentativa)

| Campo | Valor |
|-------|-------|
| **ID** | CA-001 |
| **Título** | Aluno com histórico vê lista ordenada de tentativas |
| **Prioridade** | 🔴 CRÍTICA |

**Cenário: Aluno com 3+ tentativas**

```gherkin
Dado que o aluno "João Silva" (email: joao@example.com) está logado
  E tem 3 tentativas de avaliação no banco:
    | DataAvaliacao      | NivelIdentificado | TopicosDominados           | TopicosPendentes       |
    | 10/07/2026 14:30   | B1                | ["Verb To Be", "Present"]  | ["Past Perfect"]       |
    | 08/07/2026 10:15   | A2                | ["Verb To Be"]             | ["Present", "Past"]    |
    | 05/07/2026 09:00   | A1                | []                         | ["Verb To Be", "All"]  |

Quando acessa a página "Meu Histórico"

Então vê uma lista em ordem decrescente (mais recente primeiro):
  1. Tentativa de 10/07/2026 14:30 (B1)
  2. Tentativa de 08/07/2026 10:15 (A2)
  3. Tentativa de 05/07/2026 09:00 (A1)
```

---

### CA-002: Exibir Dados Mínimos por Tentativa

**Regra de Origem:** Regra 3 (Dados por Tentativa)

| Campo | Valor |
|-------|-------|
| **ID** | CA-002 |
| **Título** | Cada tentativa exibe: data, nível, contadores de tópicos |
| **Prioridade** | 🔴 CRÍTICA |

**Cenário: Card/linha de tentativa**

```gherkin
Dado que o aluno vê o histórico com 1+ tentativa

Quando inspeciona o card/linha de uma tentativa específica

Então vê exatamente estes campos:
  - Data: "10/07/2026 14:30" ou relativa "há 2 dias" (legível)
  - Nível: "B1" em destaque (badge colorido, ex: laranja)
  - Contadores: "2 tópicos ✓ | 1 tópico ⚠️"
  - Status: "✅ Melhorou!" (ou "⚠️ Piorou" ou "→ Manteve")
```

---

### CA-003: Status Comparativo com Tentativa Anterior

**Regra de Origem:** Regra 4 (Status Comparativo - Confirmado em P1: SIM)

| Campo | Valor |
|-------|-------|
| **ID** | CA-003 |
| **Título** | Comparação visual: Melhorou/Piorou/Manteve versus tentativa anterior |
| **Prioridade** | 🔴 CRÍTICA |

**Cenário 3a: Aluno Melhorou**

```gherkin
Dado que o aluno tem histórico com:
  - Tentativa 1 (antes): A1
  - Tentativa 2 (atual): B1

Quando vê a tentativa 2 no histórico

Então o status exibe:
  - Ícone/símbolo de melhoria (↑ ou ✅)
  - Cor verde ou destacada
  - Texto: "✅ Melhorou!" ou similar
```

**Cenário 3b: Aluno Piorou**

```gherkin
Dado que o aluno tem histórico com:
  - Tentativa 1 (antes): B1
  - Tentativa 2 (atual): A2

Quando vê a tentativa 2 no histórico

Então o status exibe:
  - Ícone/símbolo de queda (↓ ou ⚠️)
  - Cor vermelha ou destacada
  - Texto: "⚠️ Piorou" ou similar
```

**Cenário 3c: Aluno Manteve Nível**

```gherkin
Dado que o aluno tem histórico com:
  - Tentativa 1 (antes): B1
  - Tentativa 2 (atual): B1

Quando vê a tentativa 2 no histórico

Então o status exibe:
  - Ícone/símbolo neutro (→ ou =)
  - Cor neutra (cinza)
  - Texto: "→ Manteve" ou similar
```

---

### CA-004: Expandir Tentativa para Ver Plano Completo

**Regra de Origem:** Regra 5 (Plano de Estudos Oculto por Padrão)

| Campo | Valor |
|-------|-------|
| **ID** | CA-004 |
| **Título** | Aluno clica em tentativa → vê plano de estudos completo |
| **Prioridade** | 🟡 MÉDIA |

**Cenário: Expandir/Abrir Modal**

```gherkin
Dado que o aluno vê o histórico com tentativas listadas
  E o plano de estudos NÃO aparece na lista

Quando clica em uma tentativa (qualquer uma)

Então uma das opções acontece:
  a) O card expande e mostra o plano abaixo, OU
  b) Um modal/drawer abre com o plano completo

E o plano é totalmente legível (sem truncamento)
E há opção de copiar ou salvar (futuro)
```

---

### CA-005: Botão "Refazer Prova" Redireciona Corretamente

**Regra de Origem:** Regra 6 (Ligação com Prova Atual)

| Campo | Valor |
|-------|-------|
| **ID** | CA-005 |
| **Título** | Clique em "Refazer Prova" navega para Prova.jsx mantendo contexto |
| **Prioridade** | 🟡 MÉDIA |

**Cenário: Redireção com Contexto**

```gherkin
Dado que o aluno está vendo o histórico
  E vê a lista com tentativas

Quando clica no botão "Refazer Prova" (pode estar em cada card ou na página)

Então:
  1. Navega para Prova.jsx
  2. Aluno permanece identificado (props não perdidas)
  3. Prova carrega as questões normalmente
  4. Após conclusão, resultado é adicionado ao histórico em tempo real
```

---

### CA-006: Histórico Atualiza em Tempo Real Após Nova Prova

**Regra de Origem:** Regra 6 + Comportamento esperado

| Campo | Valor |
|-------|-------|
| **ID** | CA-006 |
| **Título** | Após conclusão de nova prova, histórico mostra a tentativa no topo |
| **Prioridade** | 🟡 MÉDIA |

**Cenário: Atualização Callback**

```gherkin
Dado que o aluno estava vendo histórico com 2 tentativas
  E clicou "Refazer Prova"
  E completou a nova prova

Quando volta ao histórico (redirecionamento automático ou clique)

Então:
  1. Nova tentativa aparece no topo (posição 1)
  2. Histórico anterior desce (antes era 1º, agora é 2º)
  3. Status da nova tentativa exibe corretamente (Melhorou/Piorou/Manteve)
  4. Dados estão sincronizados com o banco
```

---

## 🔴 EXCEÇÕES CRÍTICAS

### CA-007: Aluno Sem Histórico (Primeira Vez)

**Regra de Origem:** Exceção 1 (Aluno Sem Histórico)

| Campo | Valor |
|-------|-------|
| **ID** | CA-007 |
| **Título** | Aluno sem testes vê mensagem motivadora |
| **Prioridade** | 🔴 CRÍTICA |

**Cenário: Sem Histórico**

```gherkin
Dado que o aluno "Maria Santos" está logado
  E NUNCA completou uma prova

Quando acessa a página "Meu Histórico"

Então vê:
  1. Mensagem clara e motivadora: "Você ainda não realizou nenhuma avaliação. Comece sua primeira avaliação para ver seu progresso aqui."
  2. Botão destacado: "Começar Primeira Avaliação"
  3. Nenhuma lista vazia ou confusão
  4. Clique no botão leva para Prova.jsx
```

---

### CA-008: Primeira Tentativa Sem Comparação

**Regra de Origem:** Exceção 4 (Primeira Tentativa)

| Campo | Valor |
|-------|-------|
| **ID** | CA-008 |
| **Título** | Primeira tentativa não exibe comparação (sem "Melhorou/Piorou") |
| **Prioridade** | 🟡 MÉDIA |

**Cenário: Histórico com 1 Tentativa Única**

```gherkin
Dado que o aluno tem APENAS 1 tentativa no histórico
  E completa uma segunda tentativa

Quando vê o histórico atualizado

Então a SEGUNDA tentativa exibe status de comparação (Melhorou/Piorou)
  E a PRIMEIRA tentativa exibe: "Primeira avaliação" (sem comparação)
```

---

### CA-009: Aluno Sem Autenticação Redireciona

**Regra de Origem:** Exceção 3 (Sem Autenticação)

| Campo | Valor |
|-------|-------|
| **ID** | CA-009 |
| **Título** | Aluno não autenticado é redirecionado para login |
| **Prioridade** | 🟡 MÉDIA |

**Cenário: Acesso Sem Sessão**

```gherkin
Dado que a sessão do aluno expirou ou não existe
  
Quando tenta acessar diretamente a URL do histórico

Então é redirecionado para CadastroAluno.jsx (login/cadastro)
  E após autenticar, pode retornar ao histórico
```

---

## 📊 DADOS E DESSERIALIZAÇÃO

### CA-010: TopicosDominados e TopicosPendentes Desserializados Corretamente

**Regra de Origem:** Dados Confirmados em P3 (JSON string)

| Campo | Valor |
|-------|-------|
| **ID** | CA-010 |
| **Título** | JSON strings são convertidos para arrays no front-end |
| **Prioridade** | 🟡 MÉDIA |

**Cenário: Desserialização JSON**

```gherkin
Dado que o banco retorna:
  TopicosDominados: '["Verb To Be", "Simple Past"]'
  TopicosPendentes: '["Present Perfect"]'

Quando o front-end recebe os dados

Então:
  1. JSON.parse() converte strings para arrays
  2. Contador exibe: "2 tópicos ✓"
  3. Contador exibe: "1 tópico ⚠️"
  4. Se listar tópicos: aparecem como itens separados (futuro)
```

---

### CA-011: Data Formatada Corretamente (Padrão BR)

**Regra de Origem:** Regra 3 (Dados por Tentativa)

| Campo | Valor |
|-------|-------|
| **ID** | CA-011 |
| **Título** | Data exibida em formato DD/MM/YYYY HH:mm ou relativo |
| **Prioridade** | 🟢 BAIXA |

**Cenário: Formatação de Data**

```gherkin
Dado que o banco retorna: 2026-07-10T14:30:00Z

Quando exibe na página

Então mostra uma das opções:
  Formato absoluto: "10/07/2026 14:30"
  OU
  Formato relativo: "há 2 dias"
```

---

### CA-012: Níveis CEFR Exibidos com Cores Corretas

**Regra de Origem:** Regra 3 (Dados por Tentativa)

| Campo | Valor |
|-------|-------|
| **ID** | CA-012 |
| **Título** | Badge de nível CEFR exibe cor apropriada |
| **Prioridade** | 🟢 BAIXA |

**Cenário: Mapeamento de Cores**

```gherkin
Dado que a tentativa tem NivelIdentificado = "B1"

Quando exibe no card/linha

Então o badge exibe:
  - Cor apropriada (ex: B1 = laranja)
  - Texto: "B1" ou "Nível B1"
  - Legível sobre fundo

Mapeamento sugerido:
  A1-A2: Azul (iniciante)
  B1-B2: Laranja (intermediário)
  C1-C2: Vermelho (avançado)
```

---

## 🔗 INTEGRAÇÃO

### CA-013: Acesso Restrito ao Próprio Histórico (Segurança)

**Regra de Origem:** Regra 1 (Acesso Restrito)

| Campo | Valor |
|-------|-------|
| **ID** | CA-013 |
| **Título** | Aluno só vê seu próprio histórico |
| **Prioridade** | 🔴 CRÍTICA |

**Cenário: Isolamento de Dados**

```gherkin
Dado que há 2 alunos no banco:
  - Aluno A (ID: 1, email: a@example.com)
  - Aluno B (ID: 2, email: b@example.com)

Quando o Aluno A está logado e acessa histórico

Então o endpoint GET /api/Resultado/aluno/1 retorna:
  - APENAS testes do Aluno A
  - NUNCA testes do Aluno B
  
E se alguém tentar forçar URL com ID de outro aluno:
  - Ou retorna 403 Forbidden
  - Ou retorna vazio (backend valida sessão)
```

---

### CA-014: Endpoint da API Retorna Dados Corretos

**Regra de Origem:** Regra 1 + Integração com Back-end

| Campo | Valor |
|-------|-------|
| **ID** | CA-014 |
| **Título** | GET /api/Resultado/aluno/{alunoId} retorna JSON correto |
| **Prioridade** | 🟡 MÉDIA |

**Cenário: Contrato API**

```gherkin
Dado que a API endpoint GET /api/Resultado/aluno/1 é chamado

Quando o aluno com ID 1 tem 2 testes

Então retorna JSON com estrutura:
[
  {
    "id": 10,
    "alunoId": 1,
    "nivelIdentificado": "B1",
    "topicosDominados": "[\"Verb To Be\", \"Present\"]",
    "topicosPendentes": "[\"Past Perfect\"]",
    "planoEstudos": "Semana 1: ...",
    "dataAvaliacao": "2026-07-10T14:30:00Z"
  },
  {
    "id": 9,
    "alunoId": 1,
    ...
  }
]

E está ordenado DESC por dataAvaliacao
```

---

### CA-015: Callback Atualiza Histórico Após Nova Prova

**Regra de Origem:** Regra 6 + Comportamento em Tempo Real

| Campo | Valor |
|-------|-------|
| **ID** | CA-015 |
| **Título** | Após Prova.jsx salvar resultado, histórico se atualiza |
| **Prioridade** | 🟡 MÉDIA |

**Cenário: Comunicação Entre Componentes**

```gherkin
Dado que PaginaHistorico.jsx está aberta
  E o aluno clicou "Refazer Prova" → Prova.jsx

Quando o aluno termina a prova em Prova.jsx
  E o resultado é salvo no banco
  E recebe callback/redireção

Então PaginaHistorico.jsx:
  1. Chama novamente GET /api/Resultado/aluno/{alunoId}
  2. Recebe novo array com a tentativa recém-criada
  3. Lista atualiza no topo com a nova tentativa
  4. Status da nova tentativa exibe corretamente
```

---

## 📋 Matriz de Cobertura Resumida

| Regra | CA Relacionado | Status |
|-------|---------------|--------|
| Regra 1: Acesso Restrito | CA-013 | ✅ Coberto |
| Regra 2: Ordenação e Disponibilidade | CA-001, CA-007 | ✅ Coberto |
| Regra 3: Dados por Tentativa | CA-002, CA-010, CA-011, CA-012 | ✅ Coberto |
| Regra 4: Status Comparativo | CA-003, CA-008 | ✅ Coberto |
| Regra 5: Plano Oculto | CA-004 | ✅ Coberto |
| Regra 6: Ligação com Prova | CA-005, CA-006, CA-015 | ✅ Coberto |
| Exceção 1: Sem Histórico | CA-007 | ✅ Coberto |
| Exceção 2: Resultado Ausente | CA-001 (implícito) | ✅ Coberto |
| Exceção 3: Sem Autenticação | CA-009 | ✅ Coberto |
| Exceção 4: Primeira Tentativa | CA-008 | ✅ Coberto |
| Integração API | CA-014 | ✅ Coberto |

---

## 🎯 Checagem de Qualidade

| Critério | ✅/❌ | Notas |
|----------|-------|-------|
| Cada CA é observável/testável? | ✅ | Formato Dado/Quando/Então claro |
| Cada CA é rastreado a regra confirmada? | ✅ | Coluna "Regra de Origem" presente |
| Cenários de erro cobertos? | ✅ | CA-007, CA-008, CA-009 |
| Nenhum CA foi inventado? | ✅ | Todos derivam de 02-historia-rica.md |
| Dúvidas permanecem como questões abertas? | ✅ | Não são critérios (ex: cores exatas) |
| Total de CAs cobre toda a necessidade? | ✅ | 15 critérios em 4 áreas |

---

## 📌 Próximo Passo

**Etapa 4: Exploração do Repositório** (`04-exploracao-repositorio.md`) será executada pelo **Tech Lead**, mapeando:
- Arquivos React/componentes envolvidos
- Endpoints da API necessários
- Estrutura do banco (Resultado.cs, ResultadoRepositorio.cs)
- Fluxo de dados ponta a ponta

---

## Fonte e Rastreamento

**Entrada:** `02-historia-rica.md` + Decisões P1, P2, P3  
**Saída:** `03-criterios-de-aceite.md` (este documento)  
**Próximo:** `04-exploracao-repositorio.md` (Tech Lead)

**Documentos Consultados:**
- ✅ `02-historia-rica.md`
- ✅ Regras confirmadas
- ✅ Comportamentos esperados

---

**Documento:** `03-criterios-de-aceite.md`  
**Data:** 12 de Julho de 2026  
**Total de Critérios:** 15 (todos cobrindo regras confirmadas)  
**Status:** ✅ Pronto para Exploração de Repositório (Tech Lead)

