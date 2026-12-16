# FL-004: História Rica - Identidade & Fluxo

---

## Personagem 1: Maria (Aluna Nova)

**Situação:**
Maria se cadastra em ART MANHA. É sua primeira vez.

**Padrão de interface:** Ícones devem ser componentes SVG de `lucide-react`, separados das mensagens. Os textos abaixo não incluem caracteres pictográficos.

**Fluxo ERRADO (atual):**
```
Cadastro → Clica "Fazer Prova" → Vê questões de A1, A2, B1 (mistas)
→ Fica confusa: "Por que tantos níveis?"
→ Consegue 70% → Sem certificado
→ Clica novamente → Mesma prova mista
→ Fica frustrada "Não sou bom o suficiente"
```

**Fluxo CORRETO (desejado):**
```
Cadastro → Painel mostra: "Começar - Prova Diagnóstica"
→ Clica → Prova com 60 questões (10 de cada nível)
→ Resultado: 72% → Nível identificado: A1
→ Painel mostra: "Bem-vindo! Você está em NÍVEL A1"
→ Próxima prova será "APENAS A1" (20 questões)
→ Consegue 85% em A1 → "Parabéns! Certificado A1 conquistado"
→ "Próximo: A2 (clique para começar)"
```

---

## Personagem 2: João (Aluno Avançado)

**Situação:**
João já fez 2 níveis (A1 e A2). Quer fazer B1.

**Fluxo CORRETO:**
```
Login → Painel mostra: "NÍVEL ATUAL: A2"
→ Pode fazer prova A2 (mesmo nível) ou avançar para B1
→ Clica "Avançar para B1"
→ Prova com 20 questões APENAS B1
→ Consegue 78% → Não passou (< 80%)
→ Painel: "Quase lá! Continue em B1"
→ Próxima tentativa...
→ Consegue 82% → Passou
→ "Certificado B1 conquistado"
→ Painel: "NÍVEL ATUAL: B1"
```

---

## Personagem 3: Designer (Sistema Visual)

**Situação:**
Todas as telas do ART MANHA precisam ter identidade consistente.

**Fluxo CORRETO:**
```
Header:
┌─────────────────────────────────────┐
│ [Logo ART MANHA]  SINAIS DE CANTO  │
│  Bem-vindo, Maria!                 │
│  Nível Atual: A1                   │
└─────────────────────────────────────┘

Main (com paleta):
┌─────────────────────────────────────┐
│ Fundo: Bege #F5E6D3                 │
│ Botões: Marrom #7A2F2F              │
│ Títulos: Preto + suave nota musical │
│ [Começar Prova A1]     (marrom)     │
│ [Histórico]             (bege)       │
└─────────────────────────────────────┘

Footer:
┌─────────────────────────────────────┐
│ Pautas musicais decorativas         │
│ ART MANHA © 2026                    │
└─────────────────────────────────────┘
```

---

## Jornadas Visuais Completas

### Jornada 1: Primeira Vez (Maria)

**Tela 1: Home Pós-Cadastro**
```
╔════════════════════════════════════════╗
║ ART MANHA - SINAIS DE CANTO         ║
║ Bem-vindo, Maria!                      ║
╠════════════════════════════════════════╣
║                                        ║
║  Você ainda não fez nenhuma prova.    ║
║                                        ║
║  Começaremos com um DIAGNÓSTICO para  ║
║  identificar seu nível de inglês.     ║
║                                        ║
║          [Começar Diagnóstico]      ║
║                                        ║
╚════════════════════════════════════════╝

Cores:
- Background: #F5E6D3 (bege)
- Botão: #7A2F2F (marrom)
- Texto: #333333 (preto)
- Ícone musical: componente SVG decorativo, sem compor o texto
```

**Tela 2: Prova Diagnóstica**
```
╔════════════════════════════════════════╗
║ ART MANHA                            ║
║ PROVA DIAGNÓSTICA - Sua 1ª Avaliação ║
╠════════════════════════════════════════╣
║                                        ║
║ Questão 1 de 60                        ║
║ [████░░░░░░░░░░░] 17% concluído      ║
║                                        ║
║ What is the capital of France?        ║
║                                        ║
║ ◯ Paris                               ║
║ ◯ London                              ║
║ ◯ Berlin                              ║
║ ◯ Madrid                              ║
║                                        ║
║ [← Anterior] [Próximo →]              ║
║                                        ║
╚════════════════════════════════════════╝
```

**Tela 3: Resultado Diagnóstico**
```
╔════════════════════════════════════════╗
║ ART MANHA                            ║
║ SEU NÍVEL FOI IDENTIFICADO             ║
╠════════════════════════════════════════╣
║                                        ║
║          NÍVEL: A1                   ║
║                                        ║
║      Você acertou 72% das questões    ║
║                                        ║
║   Baseado no seu desempenho, você     ║
║   começará estudando em NÍVEL A1.     ║
║                                        ║
║   Próximos passos:                    ║
║   • Prova Prática: A1 (20 questões)  ║
║   • Atinja 80% para avançar           ║
║   • Conquiste seu Certificado A1      ║
║                                        ║
║      [Começar Nível A1]              ║
║                                        ║
╚════════════════════════════════════════╝
```

---

### Jornada 2: Prova de Progressão (João em B1)

**Tela 1: Painel com Indicador de Nível**
```
╔════════════════════════════════════════╗
║ ART MANHA                            ║
║ Bem-vindo, João!                       ║
╠════════════════════════════════════════╣
║                                        ║
║  NÍVEL ATUAL: A2                     ║
║  Certificados: 2 (A1, A2)             ║
║                                        ║
║  ┌────────────────────────────────┐  ║
║  │ Prova Prática A2               │  ║
║  │ (repita se quiser)             │  ║
║  │          [Começar]             │  ║
║  └────────────────────────────────┘  ║
║                                        ║
║  ┌────────────────────────────────┐  ║
║  │ Avançar para A2 → B1          │  ║
║  │ Desafio: 80%+ em B1            │  ║
║  │          [Começar]             │  ║
║  └────────────────────────────────┘  ║
║                                        ║
║  Histórico | Certificados | Config    ║
║                                        ║
╚════════════════════════════════════════╝
```

**Tela 2: Resultado < 80% (Falhou)**
```
╔════════════════════════════════════════╗
║ ART MANHA                            ║
║ RESULTADO DA PROVA B1                 ║
╠════════════════════════════════════════╣
║                                        ║
║          78% - NÃO PASSOU             ║
║                                        ║
║   Você precisa de 80% para avançar.   ║
║   Você está perto! Continue em B1.    ║
║                                        ║
║   Acertos: 15 de 20 questões          ║
║                                        ║
║   Tópicos para revisar:               ║
║   • Present Perfect Continuous        ║
║   • Phrasal Verbs (60% acertos)       ║
║                                        ║
║      [Tentar Novamente em B1]         ║
║      [← Voltar ao Painel]             ║
║                                        ║
╚════════════════════════════════════════╝
```

**Tela 3: Resultado ≥ 80% (Passou!)**
```
╔════════════════════════════════════════╗
║ ART MANHA                            ║
║ PARABÉNS!                           ║
╠════════════════════════════════════════╣
║                                        ║
║          82% - APROVADO!              ║
║                                        ║
║   CERTIFICADO B1 CONQUISTADO!         ║
║                                        ║
║   Acertos: 16 de 20 questões          ║
║                                        ║
║   NOVO NÍVEL LIBERADO:                ║
║   Você agora está em NÍVEL B1         ║
║                                        ║
║   Próximo: B2 (desafio)               ║
║   Certificados: 3 (A1, A2, B1)        ║
║                                        ║
║  [Download Certificado B1]            ║
║  [Continuar em B1]                    ║
║  [Avançar para B2]                    ║
║                                        ║
╚════════════════════════════════════════╝
```

---

## Regras de Design

### Tipografia
- **Logo:** ART MANHA (custom)
- **Títulos:** Preto #000000, 24-28px, bold
- **Subtítulos:** Marrom #7A2F2F, 16-18px
- **Corpo:** Preto #333333, 14-16px
- **Fonte:** Sans-serif (Inter, Roboto, etc)

### Cores
```
Primary:   #7A2F2F (Marrom)
Secondary: #D4A5A5 (Rosa pálido)
Neutral:   #F5E6D3 (Bege)
Text Dark: #333333
Text Light: #666666
Success:   #2D5016 (Verde)
Warning:   #D4A500 (Amarelo)
Error:     #A52A2A (Vermelho)
```

### Elementos Musicais
- Logo no header (pequeno)
- Pautas no background (opacity 10%)
- Notas em ícones específicos
- Sem excesso (não saturar)

### Espaçamento
- Padding: 16px, 24px, 32px
- Margin: 16px, 24px, 32px
- Border-radius: 8px (cards), 4px (inputs)

### Buttons
- Primary: Fundo marrom #7A2F2F, texto branco
- Secondary: Fundo bege #F5E6D3, texto marrom
- Hover: Escurecer 10%
- Ícone: componente `Music` no início (opcional)

---

## Resumo das Histórias

| Persona | Problema | Fluxo Correto | Resultado |
|---------|----------|----------------|-----------|
| **Maria** | Confusão com níveis mistes | Diagnóstico → A1 → Progressão | Nível claro, certificado |
| **João** | Sem feedback de progresso | A2 → B1 (80%+) → Avança | Motivação + certificados |
| **Sistema** | Cores inconsistentes | Paleta ART MANHA aplicada | Identidade forte |

---

**Documento:** 02-historia-rica.md (FL-004)  
**Status:** COMPLETO
