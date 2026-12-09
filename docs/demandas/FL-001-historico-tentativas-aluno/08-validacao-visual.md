# FL-001: Validação Visual - Mockup da Tela

Este documento mostra como a tela de Histórico ficará após a implementação.

---

## Fluxo de Navegação

```
[Tela de Resultado com aluno logado]
        ↓
[Clica botão "Histórico"]
        ↓
[Carrega dados...]
        ↓
[Renderiza lista de tentativas]
```

---

## Mockup Desktop (1920x1080)

```
┌─────────────────────────────────────────────────────────────────────┐
│ ART MANHA - Escola de Música e Idiomas                              │
├─────────────────────────────────────────────────────────────────────┤
│ [ Resultado ] [ Histórico ] [ ← Sair da Conta ]                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│ Histórico de Tentativas                             [ Atualizar ]   │
│                                                                      │
│ ┌──────────────────────────────────────────────────────────────┐   │
│ │ Tentativa 2                                           [B1]   │   │
│ │ 09 de Dezembro de 2026                                        │   │
│ ├──────────────────────────────────────────────────────────────┤   │
│ │                                                               │   │
│ │ 📈 Comparação: Melhorou em relação à tentativa anterior     │   │
│ │                                                               │   │
│ ├──────────────────────────────────────────────────────────────┤   │
│ │ Tópicos Dominados          │ Tópicos a Reforçar             │   │
│ │ ✓ Present Simple           │ • Present Perfect              │   │
│ │ ✓ Past Simple              │ • Past Perfect                 │   │
│ │ ✓ Present Continuous       │                                │   │
│ └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│ ┌──────────────────────────────────────────────────────────────┐   │
│ │ Tentativa 1                                           [A1]   │   │
│ │ 1 de Dezembro de 2026                                         │   │
│ ├──────────────────────────────────────────────────────────────┤   │
│ │ Tópicos Dominados          │ Tópicos a Reforçar             │   │
│ │ ✓ Alphabet                 │ • Present Simple               │   │
│ │ ✓ Numbers                  │ • Past Simple                  │   │
│ │ ✓ Colors                   │ • Present Continuous           │   │
│ └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Mockup Tablet (768px)

```
┌──────────────────────────────────────┐
│ ART MANHA                            │
├──────────────────────────────────────┤
│ [ Resultado ] [ Histórico ] [ Sair ] │
├──────────────────────────────────────┤
│                                      │
│ Histórico de Tentativas              │
│ [ Atualizar ]                        │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ Tentativa 2             [B1]    │ │
│ │ 09 de Dezembro de 2026           │ │
│ ├──────────────────────────────────┤ │
│ │ 📈 Melhorou                     │ │
│ ├──────────────────────────────────┤ │
│ │ Tópicos Dominados                │ │
│ │ ✓ Present Simple                 │ │
│ │ ✓ Past Simple                    │ │
│ │                                  │ │
│ │ Tópicos a Reforçar               │ │
│ │ • Present Perfect                │ │
│ └──────────────────────────────────┘ │
│                                      │
│ ┌──────────────────────────────────┐ │
│ │ Tentativa 1             [A1]    │ │
│ │ 1 de Dezembro de 2026            │ │
│ ├──────────────────────────────────┤ │
│ │ Tópicos Dominados                │ │
│ │ ✓ Alphabet                       │ │
│ │                                  │ │
│ │ Tópicos a Reforçar               │ │
│ │ • Present Simple                 │ │
│ └──────────────────────────────────┘ │
│                                      │
└──────────────────────────────────────┘
```

---

## Mockup Mobile (375px)

```
┌──────────────────────────┐
│ ART MANHA                │
├──────────────────────────┤
│ [ Resultado ]            │
│ [ Histórico ]            │
│ [ ← Sair ]               │
├──────────────────────────┤
│                          │
│ Histórico de Tentativas  │
│ [ Atualizar ]            │
│                          │
│ ┌──────────────────────┐ │
│ │ Tentativa 2   [B1]  │ │
│ │ 15 de jan de 2026   │ │
│ ├──────────────────────┤ │
│ │ 📈 Melhorou          │ │
│ ├──────────────────────┤ │
│ │ Tópicos Dominados:   │ │
│ │ ✓ Present Simple     │ │
│ │ ✓ Past Simple        │ │
│ │                      │ │
│ │ Tópicos a Reforçar:  │ │
│ │ • Present Perfect    │ │
│ └──────────────────────┘ │
│                          │
│ ┌──────────────────────┐ │
│ │ Tentativa 1   [A1]  │ │
│ │ 1 de jan de 2026    │ │
│ ├──────────────────────┤ │
│ │ Tópicos Dominados:   │ │
│ │ ✓ Alphabet           │ │
│ │                      │ │
│ │ Tópicos a Reforçar:  │ │
│ │ • Present Simple     │ │
│ └──────────────────────┘ │
│                          │
└──────────────────────────┘
```

---

## Estados Visuais

### 1. Carregando
```
┌──────────────────────────────────────┐
│ Histórico de Tentativas              │
├──────────────────────────────────────┤
│ Carregando...                        │
└──────────────────────────────────────┘
```

### 2. Vazio (Sem histórico)
```
┌──────────────────────────────────────┐
│ Histórico de Tentativas              │
├──────────────────────────────────────┤
│ Nenhuma tentativa encontrada.        │
└──────────────────────────────────────┘
```

### 3. Erro
```
┌──────────────────────────────────────┐
│ Histórico de Tentativas              │
├──────────────────────────────────────┤
│ ⚠️ Erro: timeout                     │
│ [ Tentar Novamente ]                 │
└──────────────────────────────────────┘
```

### 4. Sem autenticação
```
┌──────────────────────────────────────┐
│ Histórico de Tentativas              │
├──────────────────────────────────────┤
│ ⚠️ Aluno não autenticado             │
└──────────────────────────────────────┘
```

### 5. Atualizando
```
┌──────────────────────────────────────┐
│ Histórico de Tentativas              │
│ [ Atualizando... ]                   │  ← Desabilitado
├──────────────────────────────────────┤
│ [dados anteriores permanecem]        │
└──────────────────────────────────────┘
```

---

## Cores Utilizadas

| Elemento | Cor | HEX |
|----------|-----|-----|
| Fundo Principal | Branco | #ffffff |
| Título | Vinho Escuro | #4a1525 |
| Botão Ativo | Vinho | #581c2b |
| Cards | Bege Claro | #faf6f0 |
| Borda | Bege | #ede3d8 |
| Tópicos Dominados | Verde Claro | #e6f4ea |
| Tópicos Pendentes | Laranja Claro | #fef3e2 |
| Comparação Melhorou | Verde | #e8f5e9 |
| Comparação Piorou | Vermelho | #ffebee |
| Comparação Manteve | Azul | #e3f2fd |

---

## Comparações de Nível

### Melhorou ↑
```
📈 Comparação: Melhorou em relação à tentativa anterior

Fundo: Verde (#e8f5e9)
Borda Esquerda: Verde escuro (#4caf50)
Texto: Verde (#2e7d32)
```

### Piorou ↓
```
📉 Comparação: Piorou em relação à tentativa anterior

Fundo: Vermelho claro (#ffebee)
Borda Esquerda: Vermelho (#f44336)
Texto: Vermelho escuro (#c62828)
```

### Manteve →
```
➡️ Comparação: Manteve em relação à tentativa anterior

Fundo: Azul claro (#e3f2fd)
Borda Esquerda: Azul (#2196f3)
Texto: Azul escuro (#1565c0)
```

---

## Interações

### 1. Hover em Card
- Slight shadow increase (0 4px 12px → 0 6px 16px)
- Cursor: pointer

### 2. Hover em Botão "Atualizar"
- Opacity: 1 → 0.9
- Cursor: pointer

### 3. Clique em Botão "Atualizar"
- Texto: "Atualizar" → "Atualizando..."
- Disabled: true
- Novo fetch à API
- Ao terminar: volta para "Atualizar"

### 4. Clique em "Histórico" tab
- Carrega dados (useEffect)
- Spinner durante loading
- Lista renderiza assim que dados chegam

---

## Dados de Exemplo

### Resultado 1 (Mais Recente - Tentativa 2)
```json
{
  "id": 2,
  "alunoId": 1,
  "nivelIdentificado": "B1",
  "topicosDominados": ["Present Simple", "Past Simple", "Present Continuous"],
  "topicosPendentes": ["Present Perfect", "Past Perfect"],
  "dataAvaliacao": "2026-01-15T10:30:00"
}
```

### Resultado 2 (Mais Antiga - Tentativa 1)
```json
{
  "id": 1,
  "alunoId": 1,
  "nivelIdentificado": "A1",
  "topicosDominados": ["Alphabet", "Numbers", "Colors"],
  "topicosPendentes": ["Present Simple", "Past Simple", "Present Continuous"],
  "dataAvaliacao": "2026-01-01T14:00:00"
}
```

---

## Checklist Visual

- [x] Título "Histórico de Tentativas" visível
- [x] Botão "Atualizar" à direita do título
- [x] Cards de tentativas exibem em ordem decrescente
- [x] Cada card: Tentativa N, Data, Nível, Tópicos
- [x] Comparação com cores corretas
- [x] Verde para dominados, laranja para pendentes
- [x] Responsividade: desktop/tablet/mobile
- [x] Estados: carregando, vazio, erro, sem auth
- [x] Sem scroll horizontal
- [x] Cores Fluência corretas

---

**Documento:** `08-validacao-visual.md`  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ Referência visual completa

