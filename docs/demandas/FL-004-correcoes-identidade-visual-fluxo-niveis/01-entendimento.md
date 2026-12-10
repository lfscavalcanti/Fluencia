# FL-004: Correcções - Identidade Visual & Fluxo de Níveis

**Data:** 09 de Dezembro de 2026  
**Status:** 🔴 CRÍTICO - Bloqueia aprovação  
**Prioridade:** ALTA

---

## 📋 Problema Identificado

### 1. Identidade Visual Incorreta
- Cores não seguem ART MANHA
- Logo não está integrada
- Elementos musicais ausentes
- Design genérico em vez de temático

### 2. Fluxo de Níveis Quebrado
- Aluno acessa provas MISTURAdas
- Pode ganhar certificado de qualquer nível
- Sem progressão clara A1 → A2 → B1 → etc
- Sem prova diagnóstica inicial

---

## 🎯 Solução Proposta

### Identidade Visual (FL-004-Visual)
✅ Logo ART MANHA (canto superior)  
✅ Paleta: Marrom `#7A2F2F`, Bege `#F5E6D3`, Preto  
✅ Elementos: Pautas musicais, notas, símbolos  
✅ Tipografia: Consistente em todas telas  

### Fluxo de Níveis (FL-004-Fluxo)
✅ Prova Diagnóstica (questões mistas) → Identifica nível  
✅ Provas Progressão (apenas nível atual) → Avança ou repete  
✅ Certificado por nível conquistado → Acumula  
✅ Interface clara: "Você está em A1"  

---

## 🔧 Componentes a Criar/Modificar

### Backend
- [ ] Aluno.cs: +3 campos (NivelDiagnostico, NivelAtual, JaFezDiagnostico)
- [ ] Prova.cs: +2 campos (TipoProva, NivelProva)
- [ ] ProvaService.cs: Nova lógica (diagnóstico vs progressão)
- [ ] Migration: AddNiveisToAluno

### Frontend
- [ ] colors.css: Paleta ART MANHA
- [ ] Logo.jsx: Componente com logo
- [ ] SelecaoProva.jsx: Exibe prova certa baseado nível
- [ ] ProvaInicial.jsx: Prova diagnóstica (60 Q mistas)
- [ ] ProvaProgressao.jsx: Prova do nível (20 Q mesmo nível)
- [ ] IndicadorNivel.jsx: "Você está em A1"
- [ ] Todos .module.css: Atualizar cores

---

## 15 Perguntas PO (Entendimento)

**Q1: Prova diagnóstica é obrigatória na primeira vez?**
A1: Sim. Todo aluno novo passa por diagnóstico inicial (60 questões mistas).

**Q2: Depois do diagnóstico, aluno NUNCA vê questões de outros níveis?**
A2: Correto. Se está em A1, vê APENAS A1 até atingir 80%+.

**Q3: Se atingir 80% em A1, qual é o próximo passo?**
A3: Avança para A2. Prova nova com APENAS questões A2.

**Q4: Se não atingir 80%, o aluno faz o quê?**
A4: Repete A1. Pode fazer quantas vezes quiser até passar.

**Q5: Certificado é gerado quando?**
A5: Quando aluno avança de nível. Ex: A1→A2 = Certificado A1.

**Q6: Aluno com 3 níveis completos (A1, A2, B1) tem 3 certificados?**
A6: Sim. Um para cada nível conquistado.

**Q7: Qual é a ordem de níveis CEFR?**
A7: A1 → A2 → B1 → B2 → C1 → C2 (6 níveis).

**Q8: Paleta de cores é fixa?**
A8: Sim. Marrom `#7A2F2F`, Bege `#F5E6D3`, Preto. Ver logo ART MANHA.

**Q9: Logo deve aparecer em toda página?**
A9: Sim. No header, e em pontos-chave (certificados, home).

**Q10: Elementos musicais (pautas, notas) em toda interface?**
A10: Estrategicamente. No background sutil, em ícones, não saturar.

**Q11: Se aluno pula para B1 depois, perde certificado A1?**
A11: Não. Certificados são acumulativos e permanentes.

**Q12: Prova diagnóstica pode ser repetida?**
A12: Não. Uma única vez. Depois provas de progressão.

**Q13: Tempo limite para prova?**
A13: Sem limite. Aluno faz no seu ritmo.

**Q14: Questões de prova são aleatórias cada vez?**
A14: Sim. Mesmo nível, questões diferentes a cada tentativa.

**Q15: Resultado < 80% permite refazer imediatamente?**
A15: Sim. Aluno pode repetir quantas vezes.

---

## 📊 Critérios de Aceite (Inicial)

- [ ] CA-04-001: Prova diagnóstica exibida na 1ª vez
- [ ] CA-04-002: Resultado diagnóstico = 1 nível (A1-C2)
- [ ] CA-04-003: Subsequentes = Provas do nível atual
- [ ] CA-04-004: 80%+ = Avança nível
- [ ] CA-04-005: < 80% = Repete nível
- [ ] CA-04-006: Certificado ao avançar
- [ ] CA-04-007: Logo ART MANHA visível
- [ ] CA-04-008: Cores: Marrom #7A2F2F, Bege #F5E6D3
- [ ] CA-04-009: Ícones musicais integrados
- [ ] CA-04-010: Indicador "Você está em A1"

---

## 🎨 Referência Visual

**Logo:** ART MANHA (piano + pautas)  
**Cores Principais:** 
```
Marrom/Bordeaux: #7A2F2F
Bege/Creme: #F5E6D3
Preto: #000000
Texto: #333333
```

**Tipografia:** Sans-serif (simples, legível)  
**Elementos:** Notas musicais, pautas (decorativas)  

---

**Documento:** 01-entendimento.md (FL-004)  
**Status:** ✅ COMPLETO
