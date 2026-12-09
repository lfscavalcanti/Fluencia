# FL-001: História Rica - Histórico de Tentativas do Aluno

## Objetivo
Transformar o entendimento da demanda FL-001 em uma história rica, clara e revisável, com todas as regras confirmadas e dúvidas abertas separadas.

---

## 1. Problema e Valor

### Problema Identificado
O aluno do Fluência realiza múltiplas tentativas de avaliação ao longo do tempo, mas **não possui uma visão consolidada** de sua progressão:
- Não consegue visualizar em um único lugar todos os testes realizados (datas, níveis, pontuações)
- Não sabe rapidamente se melhorou ou piorou de uma tentativa para outra
- Não consegue rastrear quais tópicos gramaticais melhoraram entre tentativas
- Precisa refazer teste ou navegar manualmente para ver detalhes antigos

**Consequência:** Aluno perde motivação por não visualizar progresso, aumentando risco de evasão.

### Valor para a Escola Art Manha
1. **Retenção de Alunos:** Aluno vê progresso → motivação para continuar estudando
2. **Pedagogia Assertiva:** Professor usa histórico para identificar tópicos recorrentes e orientar aluno
3. **Dados Estratégicos:** Escola visualiza padrões de evolução para decisões de currículo e retenção

### Usuário Alvo
**Aluno** - Qualquer aluno cadastrado no Fluência que tenha completado **1+ teste**.

---

## 2. Contexto Confirmado

### Arquitetura Atual (Existente)
- Tabela `Resultado` no banco já persiste: `Id`, `AlunoId`, `NivelIdentificado`, `TopicosDominados`, `TopicosPendentes`, `PlanoEstudos`, `DataAvaliacao`
- Endpoint `GET /api/Resultado/aluno/{alunoId}` já existe no back-end
- Página `Resultado.jsx` já exibe resultado de UMA tentativa
- Aluno é identificado por `Email` único ou `Id` (armazenado em props em `App.jsx`)

### Regras de Negócio Existentes (Já Confirmadas)
1. **Opção E ("Não sei responder")** elimina o chute e marca tópico como pendência → dados honestos para histórico
2. **E-mail é chave única** por aluno → acesso seguro ao próprio histórico
3. **Prova gera Resultado com CEFR** (A1-C2) → comparação de níveis entre tentativas
4. **Plano de Estudos** é gerado por IA → histórico inclui orientação pedagógica

### Dados Já Disponíveis (Confirmados)
- `TopicosDominados` e `TopicosPendentes` estão em **JSON string** (confirmado em P3)
- Histórico está ordenado por `DataAvaliacao` DESC no repositório
- Aluno logado é passado por **props em App.jsx** (confirmado em P2)

---

## 3. Escopo Confirmado

### MVP (Mínimo Viável - Esta Demanda)
✅ **Incluir nesta demanda:**
1. Listar histórico completo do aluno (todas as tentativas)
2. Exibir por tentativa: data, nível CEFR, contadores de tópicos (✓ dominados, ⚠️ pendentes)
3. **Comparação visual:** Status "Melhorou/Piorou/Manteve" versus tentativa anterior (confirmado em P1: SIM)
4. Expandir tentativa para ver plano de estudos completo
5. Botão "Refazer Prova" para iniciar nova tentativa

✅ **Regras de exibição:**
- Ordenação: Mais recente primeiro (DESC por DataAvaliacao)
- Se sem histórico: mensagem clara + botão para começar primeira avaliação
- Se com histórico: lista/cards em cascade ou tabela simples
- Status comparativo: apenas com tentativa **imediatamente anterior** (não com melhor resultado)

### Fora do Escopo (Próximas Demandas)
❌ **NÃO incluir nesta demanda:**
- Gráficos de evolução (pode ser FL-004 ou posterior)
- Relatório para download (pode ser FL-002-certificado)
- Filtros avançados (data, nível, tópico)
- Paginação (adicionar se performance for issue)
- Comparação com melhor resultado histórico
- Simulados ou testes integrados no histórico

---

## 4. Regras Confirmadas (Com Rastreamento)

### Regra 1: Acesso Restrito ao Próprio Histórico
**Fonte:** `Aluno.cs` - E-mail único, `AuthService` em App.jsx  
**Comportamento:** Aluno só vê seu próprio histórico, identificado por `AlunoId` ou `Email` passado em props.  
**Implementação:** Usar `aluno.id` ou `aluno.email` do props para chamar `GET /api/Resultado/aluno/{alunoId}`.

### Regra 2: Ordenação e Disponibilidade
**Fonte:** `ResultadoRepositorio.ListarPorAluno()` - já ordenado DESC  
**Comportamento:** Histórico exibido com mais recente primeiro.  
**Exceção:** Se aluno fez 0 testes → mensagem: *"Você ainda não realizou nenhuma avaliação. Comece agora!"* com botão para nova prova.

### Regra 3: Dados por Tentativa (Mínimos)
**Fonte:** `Resultado.cs` - campos persistidos  
**O que exibir:**
- `DataAvaliacao` formatada em DD/MM/YYYY HH:mm (ou relativa: "há 2 dias")
- `NivelIdentificado` em badge colorido (A1=azul, B1=verde, B2=laranja, C1=vermelho, etc.)
- Contador: `TopicosDominados.Count` tópicos ✓ (desserializar JSON string)
- Contador: `TopicosPendentes.Count` tópicos ⚠️ (desserializar JSON string)

### Regra 4: Status Comparativo (Novo - Confirmado em P1)
**Fonte:** Decisão P1 = SIM  
**Comportamento:** Comparar nível da tentativa atual com tentativa **imediatamente anterior**.
- Se `NivelAtual > NivelAnterior` → "✅ Melhorou!" (verde ou símbolo de seta para cima)
- Se `NivelAtual < NivelAnterior` → "⚠️ Piorou" (vermelho ou símbolo de seta para baixo)
- Se `NivelAtual == NivelAnterior` → "→ Manteve" (cinza ou símbolo neutro)
- **Primeira tentativa:** Sem comparação (mensagem: "Primeira avaliação")

### Regra 5: Plano de Estudos Oculto por Padrão
**Fonte:** `Resultado.cs` - campo `PlanoEstudos` (texto longo)  
**Comportamento:** Plano não aparece na lista resumida.  
**Interação:** Aluno clica em uma tentativa → expande ou abre modal/drawer mostrando plano completo.  
**Ação:** Aluno pode copiar ou salvar o plano se necessário.

### Regra 6: Ligação com Prova Atual
**Fonte:** Fluxo existente do Fluência  
**Comportamento:** Botão **"Refazer Prova"** ou **"Começar Nova Tentativa"** na página do histórico.  
**Ação:** Clique navega para `Prova.jsx` mantendo contexto (aluno identificado em props).  
**Resultado:** Após conclusão da nova prova, histórico atualiza em tempo real (callback).

---

## 5. Fluxo Principal de Usuário

```
┌─────────────────────────────────────────────────────────────┐
│ ALUNO LOGADO NO APP                                         │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ Clica em "Meu Histórico" (ou similar) no App               │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ React monta PaginaHistorico.jsx (nova)                     │
│ Recebe aluno por props: {aluno: {id, email, nome}}         │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ useEffect chama: GET /api/Resultado/aluno/{alunoId}        │
│ Backend retorna: Array[Resultado] DESC por DataAvaliacao   │
└──────────────────────┬──────────────────────────────────────┘
                       │
           ┌───────────┴───────────┐
           ↓                       ↓
    ┌────────────────┐    ┌──────────────────┐
    │ SEM HISTÓRICO  │    │ COM HISTÓRICO    │
    └────────┬───────┘    └────────┬─────────┘
             │                     │
             ↓                     ↓
   ┌──────────────────┐  ┌──────────────────────────────┐
   │ Mensagem:        │  │ Lista/Cards ordenados DESC:  │
   │ "Comece agora!"  │  │ - Data (relativa)            │
   │ + Botão          │  │ - Nível CEFR (badge)         │
   └──────────┬───────┘  │ - Tópicos ✓/⚠️ (contadores) │
              │          │ - Status: ✅/⚠️/→ (novo!)  │
              │          └──────────┬──────────────────┘
              │                     │
              │                     ├─→ Clica card → Expande
              │                     │                  ↓
              │                     │   ┌──────────────────────┐
              │                     │   │ Vê plano de estudos  │
              │                     │   │ (drawer/modal)       │
              │                     │   └──────────────────────┘
              │                     │
              │                     └─→ Clica "Refazer" → Vai para Prova
              │
              └──→ Clica botão → Vai para Prova
                                  ↓
            ┌─────────────────────────────────┐
            │ Aluno faz nova prova            │
            │ Resultado salvo no banco         │
            │ Histórico atualiza em tempo real │
            └────────────────┬────────────────┘
                             │
                             ↓
                    ┌──────────────────────┐
                    │ Volta ao histórico   │
                    │ Nova tentativa no topo
                    └──────────────────────┘
```

---

## 6. Exceções e Comportamentos Críticos

### Exceção 1: Aluno Sem Histórico (Primeira Vez)
**Condição:** Aluno acabou de se cadastrar ou nunca completou uma prova.  
**Comportamento Esperado:**
- Exibir mensagem clara e motivadora: *"Você ainda não realizou nenhuma avaliação. Comece sua primeira avaliação para ver seu progresso aqui."*
- Botão destacado: *"Começar Primeira Avaliação"* → navega para `Prova.jsx`
- Sem lista vazia ou confusão

### Exceção 2: Resultado Ausente ou Incompleto
**Condição:** Aluno iniciou prova mas não finalizou, ou resultado falhou ao ser gravado.  
**Comportamento Esperado:**
- Histórico **não inclui tentativas incompletas**
- Se todas as tentativas forem incompletas: mesma mensagem de "sem histórico"
- Se misturado (algumas completas, algumas não): apenas completas aparecem

### Exceção 3: Aluno Tenta Visualizar Histórico Sem Estar Logado
**Condição:** Aluno tenta acessar URL direta ou recarga a página sem manter sessão.  
**Comportamento Esperado:**
- Redireciona para login/cadastro (`CadastroAluno.jsx`)
- Após login, retorna ao histórico com aluno identificado em props

### Exceção 4: Primeira Tentativa (Sem Comparação)
**Condição:** `Resultado` é do primeiro teste que o aluno fez.  
**Comportamento Esperado:**
- Status mostra: "Primeira avaliação" ou símbolo neutro (sem comparação)
- Sem "Melhorou/Piorou" (pois não há anterior)

### Exceção 5: Performance com Muitas Tentativas
**Condição:** Aluno com 50+ tentativas no histórico.  
**Comportamento Esperado:**
- Primeira versão: Exibir todas sem paginação
- Se performance for issue: Adicionar paginação ou virtualização depois (fora do escopo)

---

## 7. Decisões Já Confirmadas (Registradas)

| Decisão | Resposta | Fonte | Status |
|---------|----------|-------|--------|
| P1: Mostrar "Melhorou/Piorou/Manteve"? | **SIM** | Usuário | ✅ Confirmado |
| P2: Aluno por props ou API? | **Props** | Usuário | ✅ Confirmado |
| P3: Formato de TopicosDominados? | **JSON string** | Usuário | ✅ Confirmado |
| P4: Paginação desde início? | **NÃO** (adicionar se necessário) | Recomendação | ✅ Confirmado |

---

## 8. Ligações com Componentes Existentes

### React (Front-end)
- **App.jsx:** Passa `aluno` por props para `PaginaHistorico.jsx` (nova)
- **CadastroAluno.jsx:** Reutiliza lógica de autenticação
- **Prova.jsx:** Já existe; histórico redireciona para lá
- **Resultado.jsx:** Pode reutilizar lógica de exibição de plano
- **services/resultado.js:** Novo serviço para chamadas ao endpoint

### .NET (Back-end)
- **ResultadoController.cs:** `GET /api/Resultado/aluno/{alunoId}` já existe
- **ResultadoRepositorio.cs:** `ListarPorAluno()` já retorna lista ordenada
- **Resultado.cs:** Campos `NivelIdentificado`, `TopicosDominados`, `TopicosPendentes`, `PlanoEstudos`, `DataAvaliacao` já existem
- **Nenhuma migration necessária** (tudo já está no banco)

---

## 9. Resumo de Requisitos para Critérios de Aceite (Próxima Etapa)

Quando formos para **03-criterios-de-aceite.md**, devemos cobrir:

1. **CA-001:** Aluno logado acessa histórico → vê lista ordenada DESC com data, nível, contadores, status comparativo
2. **CA-002:** Aluno sem histórico → vê mensagem e botão para primeira avaliação
3. **CA-003:** Aluno clica em tentativa anterior → vê detalhes completos (plano de estudos)
4. **CA-004:** Aluno clica "Refazer Prova" → é redirecionado à prova mantendo contexto
5. **CA-005:** Status comparativo (Melhorou/Piorou/Manteve) exibido com visual correto
6. **CA-006:** Histórico atualiza em tempo real após conclusão de nova tentativa
7. **CA-007:** Primeira tentativa não mostra comparação (apenas "Primeira avaliação")
8. **CA-008:** Aluno sem autenticação → redireciona para login
9. **CA-009:** `TopicosDominados` e `TopicosPendentes` são desserializados corretamente de JSON string

---

## 10. Dúvidas Abertas e Pontos a Confirmar

| # | Dúvida | Prioridade | Resposta Esperada | Status |
|---|--------|-----------|-------------------|--------|
| D1 | Cores exatas para status (Melhorou/Piorou/Manteve)? | BAIXA | Padrão de design do Fluência | ⏳ Pendente |
| D2 | Mensagem exata no "sem histórico"? | BAIXA | Redação com UX | ⏳ Pendente |
| D3 | Modal vs Drawer vs Abrir página nova para plano? | MÉDIA | Experiência de UX preferida | ⏳ Pendente |
| D4 | Tempo limite para "atualização em tempo real"? | BAIXA | Callback ou polling? | ⏳ Pendente |

---

## 11. Próximo Passo

**Etapa 3: Critérios de Aceite** (`03-criterios-de-aceite.md`) será gerada a partir desta história rica, convertendo cada regra e comportamento em critérios testáveis (Dado/Quando/Então).

---

## Fonte e Rastreamento

**Entrada:** `01-entendimento.md` + Decisões P1, P2, P3  
**Saída:** `02-historia-rica.md` (este documento)  
**Próximo:** `03-criterios-de-aceite.md`

**Documentos Consultados:**
- ✅ `Documentacao_Completa_Fluencia.md`
- ✅ `Material_NotebookLM_Fluencia.txt`
- ✅ Decisões confirmadas do usuário

---

**Documento:** `02-historia-rica.md`  
**Data:** 12 de Julho de 2026  
**Status:** ✅ Pronto para Derivação de Critérios de Aceite

