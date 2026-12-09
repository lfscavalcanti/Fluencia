# 📖 Guia de Leitura e Revisão - FL-001

**Data:** 12 de Julho de 2026  
**Objetivo:** Revisar documentos das Etapas 1, 2 e 3 de forma estruturada  
**Tempo Estimado:** 30-45 minutos

---

## 🎯 Visão Geral da Revisão

Você vai revisar **3 documentos principais** em uma ordem específica:

```
01-entendimento.md (Fundação - 10 min)
        ↓
02-historia-rica.md (Estrutura - 12 min)
        ↓
03-criterios-de-aceite.md (Testabilidade - 15 min)
        ↓
✅ Validação Cruzada (3 min)
```

---

## 📄 ETAPA 1: Leia 01-entendimento.md

**Localização:** `C:\Fluencia\docs\demandas\FL-001-historico-tentativas-aluno\01-entendimento.md`

**Tempo:** 10 minutos

### O que procurar (checklist):

**Seção 1: Problema e Contexto**
- [ ] Problema está claramente descrito?
- [ ] Consequência (evasão) é mencionada?
- [ ] Valor para Art Manha é explicitado (retenção, pedagogia, dados)?

**Seção 2: Usuário e Escopo**
- [ ] Usuário alvo é "Aluno com 1+ teste"?
- [ ] MVP está claramente definido (5 itens)?
- [ ] Fora do escopo está separado (gráficos, relatórios, filtros)?

**Seção 3: Regras Confirmadas**
- [ ] 5 Regras estão listadas com fontes?
- [ ] Cada regra tem comportamento explicado?
- [ ] Regra 4 menciona P1: SIM?

**Seção 4: Exceções e Decisões Pendentes**
- [ ] 3 Exceções críticas estão documentadas?
- [ ] 4 Perguntas prioritárias (P1-P4) estão explícitas?
- [ ] Cada pergunta sabe quem deve responder?

**Seção 5: Separação de Fatos vs Hipóteses**
- [ ] Fatos confirmados têm fontes?
- [ ] Hipóteses estão claramente marcadas como "hipóteses"?
- [ ] Perguntas prioritárias estão em seção separada?

### Resultado desta seção:
```
Leitura completa? [ ] SIM [ ] NÃO
Pontos confusos? [ ] Nenhum [ ] Alguns [ ] Muitos
Próximo passo: Leia 02-historia-rica.md
```

---

## 📖 ETAPA 2: Leia 02-historia-rica.md

**Localização:** `C:\Fluencia\docs\demandas\FL-001-historico-tentativas-aluno\02-historia-rica.md`

**Tempo:** 12 minutos

### O que procurar (checklist):

**Seção 1: Problema e Valor (Expandido)**
- [ ] Problema está expandido com detalhes?
- [ ] 3 Valores estão explícitos (retenção, pedagogia, dados)?
- [ ] Usuário alvo está reafirmado (Aluno)?

**Seção 2: Contexto Confirmado**
- [ ] Arquitetura atual está correta (tabela Resultado, endpoint GET)?
- [ ] Regras existentes estão mencionadas (Opção E, e-mail único, CEFR)?
- [ ] Dados confirmados em P2, P3 estão registrados?

**Seção 3: Escopo Confirmado**
- [ ] MVP está idêntico ao de 01?
- [ ] Fora do escopo está idêntico a 01?
- [ ] Nenhuma mudança não justificada?

**Seção 4: Regras Confirmadas (6 Regras)**
- [ ] Regra 1 (Acesso Restrito): está clara?
- [ ] Regra 2 (Ordenação DESC): está clara?
- [ ] Regra 3 (Dados Mínimos): especifica o quê exibir?
- [ ] Regra 4 (Status Comparativo): SIM está registrado (P1)?
- [ ] Regra 5 (Plano Oculto): menciona expandir/modal?
- [ ] Regra 6 (Ligação com Prova): menciona callback?

**Seção 5: Fluxo Principal**
- [ ] Diagrama está claro e completo?
- [ ] 2 caminhos estão separados (com/sem histórico)?
- [ ] Interações estão explícitas (click, expande, refaz)?

**Seção 6: Exceções (5 Exceções)**
- [ ] Exceção 1 (Sem histórico): comportamento esperado está claro?
- [ ] Exceção 2 (Resultado ausente): tratamento está definido?
- [ ] Exceção 3 (Sem autenticação): redireciona para login?
- [ ] Exceção 4 (Primeira tentativa): sem comparação?
- [ ] Exceção 5 (Performance): menciona 50+ tentativas?

**Seção 7: Decisões Confirmadas (Tabela)**
- [ ] P1 está marcado como CONFIRMADO (SIM)?
- [ ] P2 está marcado como CONFIRMADO (Props)?
- [ ] P3 está marcado como CONFIRMADO (JSON string)?
- [ ] P4 está marcado como CONFIRMADO (NÃO paginação)?

**Seção 8: Componentes Mapeados**
- [ ] React: App, CadastroAluno, Prova, Resultado estão listados?
- [ ] .NET: ResultadoController, ResultadoRepositorio estão listados?
- [ ] "Nenhuma migration necessária" está mencionado?

### Validação Cruzada com Documento 01:
- [ ] Fatos de 01 foram preservados em 02?
- [ ] Nenhuma nova regra foi inventada?
- [ ] Decisões P1-P4 estão consistentes?

### Resultado desta seção:
```
Leitura completa? [ ] SIM [ ] NÃO
Consistência com 01? [ ] 100% [ ] ~90% [ ] <90%
Pontos confusos? [ ] Nenhum [ ] Alguns [ ] Muitos
Próximo passo: Leia 03-criterios-de-aceite.md
```

---

## 🎯 ETAPA 3: Leia 03-criterios-de-aceite.md

**Localização:** `C:\Fluencia\docs\demandas\FL-001-historico-tentativas-aluno\03-criterios-de-aceite.md`

**Tempo:** 15 minutos

### O que procurar (checklist):

**Seção 1: Cobertura Geral**
- [ ] 15 CAs estão listados?
- [ ] Estão divididos em 4 áreas (Fluxo, Exceções, Dados, Integração)?
- [ ] Tabela de cobertura mostra 100%?

**Seção 2: Fluxo Principal (CA-001 até CA-006)**

Para CADA um, responda:
```
CA-001: Listar Histórico Ordenado
  [ ] Formato Dado/Quando/Então está claro?
  [ ] Cenário é realista?
  [ ] Resultado esperado é observável?

CA-002: Exibir Dados Mínimos
  [ ] Especifica exatamente o quê exibir (data, nível, contadores)?
  [ ] Formato está claro?

CA-003: Status Comparativo (Melhorou/Piorou/Manteve)
  [ ] 3 cenários estão separados (Melhorou, Piorou, Manteve)?
  [ ] Cores/símbolos estão descritos?
  [ ] Baseado em P1 (SIM)?

CA-004: Expandir para Ver Plano
  [ ] Menciona "modal/drawer"?
  [ ] Plano é "totalmente legível"?

CA-005: Refazer Prova Redireciona
  [ ] Mantém contexto do aluno?
  [ ] Redireção para Prova.jsx?

CA-006: Histórico Atualiza em Tempo Real
  [ ] Callback está mencionado?
  [ ] Nova tentativa aparece no topo?
```

**Seção 3: Exceções (CA-007 até CA-009)**

```
CA-007: Sem Histórico
  [ ] Mensagem motivadora está especificada?
  [ ] Botão "Começar Primeira Avaliação" mencionado?

CA-008: Primeira Tentativa
  [ ] Apenas primeira tentativa sem comparação?
  [ ] Segunda tentativa com comparação?

CA-009: Sem Autenticação
  [ ] Redireciona para CadastroAluno?
```

**Seção 4: Dados (CA-010 até CA-012)**

```
CA-010: Desserialização JSON
  [ ] Menciona JSON.parse()?
  [ ] Resultado é array?

CA-011: Data Formatada
  [ ] DD/MM/YYYY HH:mm mencionado?
  [ ] Formato relativo ("há 2 dias") como alternativa?

CA-012: Níveis CEFR com Cores
  [ ] Mapeamento de cores está sugerido?
```

**Seção 5: Integração (CA-013 até CA-015)**

```
CA-013: Acesso Restrito
  [ ] Aluno A não vê dados de Aluno B?
  [ ] Validação de sessão mencionada?

CA-014: Endpoint da API
  [ ] Contrato JSON está descrito?
  [ ] Ordenação DESC confirmada?

CA-015: Callback Atualiza
  [ ] Chama novamente GET /api/Resultado/aluno/{id}?
  [ ] Array atualizado no front?
```

**Seção 6: Rastreamento**
- [ ] Cada CA tem "Regra de Origem"?
- [ ] Cada CA aponta para uma regra de 02-historia-rica?
- [ ] Nenhum CA foi inventado?

**Seção 7: Formato BDD**
- [ ] Todos os CAs usam "Dado/Quando/Então"?
- [ ] São observáveis (sem "funciona bem")?
- [ ] São testáveis?

### Validação Cruzada com Documento 02:
- [ ] Cada CA vem de uma regra confirmada?
- [ ] Nenhuma CA inventa novo requisito?
- [ ] Dúvidas abertas (D1-D4) NÃO viraram CAs?

### Resultado desta seção:
```
Leitura completa? [ ] SIM [ ] NÃO
Rastreamento claro? [ ] 100% [ ] ~90% [ ] <90%
Formato BDD? [ ] Todos OK [ ] Alguns [ ] Muitos
Próximo passo: Validação Cruzada
```

---

## ✅ VALIDAÇÃO CRUZADA FINAL

Compare os 3 documentos:

### Entre 01 e 02:
```
[ ] Fatos de 01 estão preservados em 02?
[ ] Nenhuma regra foi inventada?
[ ] Decisões P1-P4 consistentes?
```

### Entre 02 e 03:
```
[ ] Cada CA vem de uma regra de 02?
[ ] Nenhum CA inventa requisito novo?
[ ] Dúvidas (D1-D4) estão separadas (não são CAs)?
```

### Entre 01, 02 e 03:
```
[ ] Decisões P1 (SIM comparação) está em CA-003?
[ ] Decisões P2 (Props) está em 02 (Componentes)?
[ ] Decisões P3 (JSON string) está em CA-010?
[ ] Decisões P4 (Sem paginação) está em 02 (Fora do Escopo)?
```

---

## 🎯 RESULTADO FINAL

Após ler tudo, responda:

```
1. Os 3 documentos estão completos e corretos?
   [ ] SIM, 100% OK
   [ ] Sim, com ajustes menores (1-2 pontos)
   [ ] Não, precisa revisão significativa

2. Rastreabilidade está clara (cada CA vem de uma regra)?
   [ ] SIM
   [ ] Parcialmente
   [ ] Não

3. Decisões confirmadas (P1-P4) estão registradas corretamente?
   [ ] SIM
   [ ] Parcialmente
   [ ] Não

4. Pronto para Tech Lead iniciar Etapa 4?
   [ ] SIM
   [ ] Com ajustes menores
   [ ] Não, precisa revisão

5. Qual é a sua classificação geral?
   [ ] ✅ PRONTO - Sem ajustes
   [ ] ⚠️ AJUSTES MENORES - 1-2 pontos para esclarecer
   [ ] ❌ REVISAR - Múltiplos pontos precisam ajuste
```

---

## 📝 Espaço para Notas

**Pontos positivos encontrados:**
```
_________________________________________________________________
_________________________________________________________________
```

**Pontos que precisam ajuste:**
```
_________________________________________________________________
_________________________________________________________________
```

**Dúvidas ou esclarecimentos necessários:**
```
_________________________________________________________________
_________________________________________________________________
```

**Próximos passos após revisão:**
```
_________________________________________________________________
_________________________________________________________________
```

---

## 📌 Referência Rápida dos 3 Documentos

| Documento | Localização | O Quê | Quanto |
|-----------|------------|-------|--------|
| 01-entendimento.md | `FL-001/.../01-...` | Fundação: problema, fatos, perguntas | ~3.5 KB |
| 02-historia-rica.md | `FL-001/.../02-...` | Estrutura: 6 regras, 5 exceções, fluxo | ~8 KB |
| 03-criterios-de-aceite.md | `FL-001/.../03-...` | Testabilidade: 15 CAs em BDD | ~12 KB |

---

## ✨ Dicas para Leitura Eficiente

1. **Não releia tudo de novo** - você já leu uma vez. Agora é revisão.
2. **Use CTRL+F** para buscar palavras-chave (ex: "P1", "Regra", "CA-001")
3. **Compare lado a lado** - abra 2 documentos se possível
4. **Marque dúvidas** - anote enquanto lê, não deixe pra depois
5. **Valide rastreamento** - cada CA aponta sua regra?

---

## 📞 Próximo Passo

Após completar este guia de leitura:

1. **Preencha o formulário:** `REVISAO-DOCUMENTOS-FL-001.md`
2. **Informe o resultado** (classificação geral)
3. **Faça os ajustes** (se necessário)
4. **Aprove para Tech Lead** (Etapa 4)

---

**Guia de Leitura:** GUIA-LEITURA-REVISAO.md  
**Data:** 12 de Julho de 2026  
**Tempo Estimado:** 30-45 minutos  
**Próximo:** Leia os documentos e informe resultado
