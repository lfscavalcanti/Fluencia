# FL-001: Entendimento da Demanda - Histórico de Tentativas do Aluno

## Objetivo
Entender a demanda FL-001 (Histórico de Tentativas do Aluno) no sistema Fluência antes de implementar melhorias na experiência do aluno ao consultar seu desempenho histórico.

---

## 1. Problema e Contexto

### Situação Atual
O Fluência já possui a funcionalidade básica de **histórico de testes** implementada:
- O aluno pode visualizar um resultado individual após completar uma prova.
- Cada tentativa gera um registro com `NivelIdentificado`, `TopicosDominados`, `TopicosPendentes` e `PlanoEstudos`.
- Os dados estão persistidos no banco (`Resultado` table via `ResultadoRepositorio.cs` → `ListarPorAluno(alunoId)`).

### Problema Identificado
Atualmente, o aluno **não tem uma visão consolidada e comparativa** de suas múltiplas tentativas ao longo do tempo:
1. **Falta de timeline visual:** Não consegue visualizar em um único lugar todos os testes que fez (datas, níveis alcançados, progressão).
2. **Falta de comparação:** Não sabe rapidamente se melhorou ou piorou de uma tentativa para outra.
3. **Falta de contexto:** Não vê quais tópicos melhoraram e quais continuam críticos entre tentativas.
4. **Dispersão da informação:** Precisa refazer teste ou navegar para ver detalhes antigos.

### Valor para a Escola Art Manha
- **Retenção:** Aluno vê progresso → motivação para continuar estudando.
- **Pedagogia:** Professor pode usar o histórico para orientar aluno sobre tópicos recorrentes.
- **Dados:** Escola visualiza padrões de evolução para decisões de currículo.

---

## 2. Usuário e Escopo Confirmado

### Usuário Alvo
**Aluno** (qualquer aluno cadastrado no Fluência após realizar pelo menos 1 teste).

### Escopo Principal (Mínimo Viável)
1. **Listar histórico completo:** Mostrar todos os testes do aluno em ordem cronológica (mais recente primeiro).
2. **Informações por tentativa:** Data do teste, nível CEFR alcançado, pontuação/percentual, quantidade de tópicos dominados vs pendentes.
3. **Detalhe expansível:** Ao clicar em uma tentativa anterior, expandir e mostrar o plano de estudos daquela época.
4. **Comparação visual (opcional, escopo futuro):** Destacar se o nível subiu/desceu/manteve versus tentativa anterior.

### Escopo Fora (Não Faz Parte Desta Demanda)
- Comparação gráfica (gráficos de evolução) → pode ser FL-002 ou posterior.
- Relatório para download de histórico completo → pode ser FL-004 ou integrado a certificado.
- Filtros avançados (por data, por nível, por tópico) → pode ser refinamento futuro.

---

## 3. Regras Confirmadas

### Regra 1: Acesso Restrito
- O aluno **só vê seu próprio histórico**, identificado por `AlunoId` ou `Email`.
- Não há visão cruzada de outros alunos (garantia de privacidade).

### Regra 2: Ordenação e Disponibilidade
- Histórico ordenado por `DataAvaliacao DESC` (mais recente primeiro).
- Se o aluno fez 0 testes: mensagem clara "Você ainda não realizou nenhuma avaliação. Comece agora!"
- Se fez ≥1 teste: exibe a lista.

### Regra 3: Dados Exibidos por Tentativa
Cada linha/card do histórico mostra (mínimo):
- `DataAvaliacao` (formatada em DD/MM/YYYY HH:mm ou relativa "há 3 dias").
- `NivelIdentificado` (ex: A1, B2, C1) em destaque visual (badge colorido por nível).
- Contadores: `TopicosDominados.Count` tópicos ✓ e `TopicosPendentes.Count` tópicos ⚠️.
- Status opcional: "Melhorou", "Manteve", "Piorou" (comparação com tentativa anterior, **confirmar se necessário**).

### Regra 4: Plano de Estudos Anterior
- O plano de estudos (`PlanoEstudos` text longo) fica **oculto por padrão** para não poluir a tela.
- Ao expandir uma tentativa específica, o plano aparece em uma caixa separada (drawer ou modal).
- Aluno pode copiar/salvar o plano se necessário.

### Regra 5: Ligação com Prova Atual
- Botão **"Refazer Prova"** ou **"Começar Nova Tentativa"** na página do histórico leva direto à prova, mantendo o histórico acessível.

---

## 4. Exceções, Limites e Decisões Pendentes

### Exceção 1: Aluno Sem Histórico
**Condição:** Aluno acabou de se cadastrar ou nunca completou uma prova.
**Comportamento esperado:** Exibir mensagem amigável com botão para começar primeira avaliação.
**Decisão pendente:** Usar qual copy/redação exata? (proposta: *"Comece sua primeira avaliação para ver seu progresso aqui"*)

### Exceção 2: Resultado Ausente
**Condição:** Aluno iniciou prova mas não finalizou ou o resultado falhou ao ser gravado.
**Comportamento esperado:** Histórico não inclui tentativas incompletas (ou marca como "incompleta").
**Decisão pendente:** Rastrear testes iniciados mas não finalizados? Ou apenas finalizados?

### Exceção 3: Aluno Tenta Visualizar Histórico Sem Estar Logado
**Condição:** Aluno tenta acessar URL direta ou recarga a página sem manter sessão.
**Comportamento esperado:** Redireciona para login/cadastro.
**Decisão pendente:** Já existe mecanismo de sessão no React (props do `aluno` em `App.jsx`)? Ou precisa de JWT/localStorage?

### Decisão Pendente 1: Status Comparativo (Melhorou/Piorou)
A regra 3 menciona "Melhorou/Piorou". **Precisa de confirmação de negócio:**
- Mostrar essa comparação? (recomendação: SIM, aumenta motivação)
- Usar cores verde/vermelho ou neutro? (recomendação: cores, mas acessível)
- Comparar apenas com tentativa **imediatamente anterior** ou com **melhor resultado**?

### Decisão Pendente 2: Limite de Tentativas Exibidas
- Mostrar TODAS as tentativas historicamente (sem paginação)?
- Ou paginar (ex: 10 por página)?
- Recomendação: Começar sem paginação; se performance for issue, adicionar depois.

### Decisão Pendente 3: Horário de Atualização
- O histórico atualiza em **tempo real** após conclusão de nova prova?
- Ou precisa de refresh/reload?
- Recomendação: Tempo real (melhor UX), via callback da rota `/responder`.

---

## 5. Fatos Confirmados vs. Hipóteses vs. Perguntas Prioritárias

### ✅ Fatos Confirmados (fontes)
1. Tabela `Resultado` existe no banco com campos `Id`, `AlunoId`, `NivelIdentificado`, `TopicosDominados`, `TopicosPendentes`, `PlanoEstudos`, `DataAvaliacao`. *(Fonte: Documentacao_Completa_Fluencia.md, `Resultado.cs`)*
2. `ResultadoRepositorio.ListarPorAluno(alunoId)` já retorna lista ordenada. *(Fonte: Material_NotebookLM_Fluencia.txt)*
3. Controller `ResultadoController` expõe endpoint `GET /api/Resultado/aluno/{alunoId}`. *(Fonte: Documentacao_Completa_Fluencia.md)*
4. Front-end tem página `Resultado.jsx` que exibe resultado de UMA tentativa. *(Fonte: Documentacao_Completa_Fluencia.md)*
5. Aluno é identificado por `Email` único ou `Id`. *(Fonte: `Aluno.cs`)*

### 🤔 Hipóteses (a Validar)
1. `TopicosDominados` e `TopicosPendentes` estão serializados como JSON na coluna `TEXT` → precisa desserializar no C# antes de exibir. *(Hipótese técnica)*
2. Performance: se um aluno tiver 100+ tentativas, a listagem será lenta. *(Hipótese de risco)*
3. Front-end consegue reutilizar componentes de `Resultado.jsx` para exibir resumo. *(Hipótese de simplificação)*

### ❓ Perguntas Prioritárias (Bloqueiam Aceite)

**P1 (CRÍTICA):** O status "Melhorou/Piorou/Manteve" deve aparecer ou não?
- **Por quê bloqueia:** Define a lógica de comparação e a UI.
- **Resposta esperada:** Sim/Não e qual a fonte de verdade (última tentativa ou melhor)?

**P2 (MÉDIA):** Aluno logado atualmente é passado por props em `App.jsx` ou precisa buscar da API a cada render?
- **Por quê bloqueia:** Define o fluxo de autenticação do histórico.
- **Resposta esperada:** Confirmar padrão atual de sessão do React.

**P3 (MÉDIA):** `TopicosDominados` e `TopicosPendentes` são strings JSON ou objetos serializados de outra forma?
- **Por quê bloqueia:** Define como desserializar no front-end (JSON.parse vs string split).
- **Resposta esperada:** Confirmar formato de serialização do back-end.

**P4 (BAIXA):** Histórico deve ter paginação já na primeira versão ou listar tudo?
- **Por quê:** Performance e UX.
- **Resposta esperada:** Começar sem paginação; adicionar se necessário.

---

## 6. Fluxo de Usuário (Proposto, a Validar)

```
Aluno Logado
    ↓
Clica em "Meu Histórico" (ou similar) no App
    ↓
React monta página PaginaHistorico.jsx (nova)
    ↓
useEffect chama: GET /api/Resultado/aluno/{alunoId}
    ↓
Backend retorna: Array[Resultado] ordenado DESC por DataAvaliacao
    ↓
Frontend renderiza lista/cards:
  - Cada card mostra: Data, Nível, Tópicos ✓/⚠️, Status (opcional)
    ↓
Aluno clica em um card → expande ou abre modal com PlanoEstudos
    ↓
Aluno clica "Refazer Prova" → navega para Prova.jsx (já existente)
```

---

## 7. Resumo de Requisitos para Critérios de Aceite (Próxima Etapa)

Quando formos para **02-historia-rica.md** e **03-criterios-de-aceite.md**, devemos cobrir:

1. **CA-001:** Aluno logado acessa histórico → vê lista ordenada de todas as tentativas com data, nível e contadores de tópicos.
2. **CA-002:** Aluno sem histórico (primeira vez) → vê mensagem e botão para começar primeira avaliação.
3. **CA-003:** Aluno clica em tentativa anterior → vê detalhes completos (plano de estudos).
4. **CA-004:** Aluno clica "Refazer Prova" no histórico → é redirecionado à prova mantendo contexto.
5. **CA-005:** Se habilitado: Comparação visual (Melhorou/Piorou/Manteve) com tentativa anterior.
6. **CA-006:** Histórico atualiza em tempo real após conclusão de nova tentativa.

---

## 8. Lacunas e Próximas Ações

| # | Lacuna | Prioridade | Ação |
|---|--------|-----------|------|
| L1 | Exigência de comparação (Melhorou/Piorou) | CRÍTICA | Decisão com stakeholder (Product Manager) |
| L2 | Formato exato de serialização de Tópicos | MÉDIA | Revisar código de `AvaliacaoService.cs` |
| L3 | Padrão de autenticação/sessão no React | MÉDIA | Revisar implementação de login em `CadastroAluno.jsx` |
| L4 | Copy e redação das mensagens | BAIXA | Propor em reunião com Design/UX |
| L5 | Performance com 100+ tentativas | BAIXA | Validar em testes; paginação como fallback |

---

## 9. Fontes Consultadas

1. ✅ `Documentacao_Completa_Fluencia.md` - Visão geral completa
2. ✅ `Material_NotebookLM_Fluencia.txt` - Detalhes técnicos de cada classe
3. ✅ Estrutura de personas e prompts do SPEC360 adaptado

---

## 10. Próximo Passo

Aguardar **confirmação de decisões pendentes** (especialmente P1 sobre comparação visual) para prosseguir para a **Etapa 2: História Rica** e consolidar o escopo definitivo.

Após confirmação, toda essa análise será preservada e expandida em `02-historia-rica.md` com a história estruturada e regras confirmadas prontas para derivar critérios de aceite testáveis em `03-criterios-de-aceite.md`.

---

**Documento:** `01-entendimento.md`  
**Data:** 12 de Julho de 2026  
**Status:** ✅ Pronto para Validação do Negócio

