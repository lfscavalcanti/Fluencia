# FL-004: Análise de Impacto

**Data:** 09 de Dezembro de 2026  
**Status:**  EM PROGRESSO (Etapa 5/10)

---

## Componentes Afetados

### Backend (C#)

**1. Aluno.cs** - CRÍTICO
```
Mudança: +4 campos de nível
Impacto:
  [OK] Sem quebra de compatibilidade (campos nullable)
  [ATENCAO] Migration necessária
  [OK] Sem impacto em outros services
```

**2. Prova.cs** - CRÍTICO
```
Mudança: +2 campos (TipoProva, NivelProva)
Impacto:
  [OK] Novo schema
  [ATENCAO] Queries precisam filtrar por nível
  [OK] Existentes provas funcionam (backward compat)
```

**3. ProvaService.cs** - NOVO
```
Impacto:
  [OK] Novo arquivo, sem conflitos
  [OK] Lógica de diagnóstico vs progressão
  [OK] Regras de negócio centralizadas
```

**4. QuestaoRepositorio** - MODERADO
```
Mudança: +1 método (BuscarPorNivel)
Impacto:
  [OK] Sem quebra de métodos existentes
  [OK] Index em Questao.Nivel melhora performance
  [OK] Queries optimizadas
```

**5. ProvaController** - NOVO
```
Impacto:
  [OK] Novo controller, sem conflitos
  [OK] 3 endpoints novos
  [OK] Sem impacto em rotas existentes
```

### Frontend (React)

**1. colors.css** - GLOBAL
```
Impacto ALTO:
  [ATENCAO] Novo arquivo global
  [OK] Import em App.jsx antes de tudo
  [ATENCAO] Todos .module.css precisam atualizar para usar vars
  [OK] Sem quebra, implementação gradual
```

**2. Logo.jsx** - NOVO
```
Impacto:
  [OK] Novo componente
  [OK] Sem dependências complexas
  [OK] Importável em qualquer lugar
```

**3. Componentes Prova (5 novos)** - ALTO
```
Impacto:
  [OK] Novos arquivos
  [ATENCAO] Integração em App.jsx (routing)
  [OK] Sem quebra em componentes existentes
  [OK] Podem substituir Prova.jsx existente
```

**4. App.jsx** - MODERADO
```
Mudanças:
  - Import colors.css (primeira linha)
  - Import Logo
  - Import componentes Prova
  - Nova rota para /prova
  
Impacto:
  [OK] Sem quebra, apenas adições
  [OK] Routing já existe
```

**5. Todos .module.css** - MODERADO
```
Gradual (não urgente):
  - Trocar #cores hardcoded por var(--color-*)
  - 5+ arquivos afetados
  - Pode ser feito incrementalmente
  
Impacto:
  [OK] Sem quebra de funcionalidade
  [OK] Apenas styling
```

---

## Riscos Identificados e Mitigação

### RISCO 1: Migration do Banco de Dados
**Probabilidade:** Muito Alta  
**Severidade:** Alta  
**Mitigação:**
```
[OK] Executar migration em dev/staging antes produção
[OK] Backup do banco antes de aplicar
[OK] Script de rollback pronto
[OK] Testar com dados de produção em staging
```

### RISCO 2: Novo Schema Quebra Queries Antigas
**Probabilidade:** Média  
**Severidade:** Alta  
**Mitigação:**
```
[OK] TipoProva e NivelProva com defaults
[OK] Queries antigas continuam funcionando
[OK] Seed de dados com TipoProva="Progressao"
[OK] Testes de compatibilidade
```

### RISCO 3: Colors.css Quebra Styling
**Probabilidade:** Baixa  
**Severidade:** Média  
**Mitigação:**
```
[OK] CSS vars fallback para browsers antigos
[OK] Atualizar .module.css gradualmente
[OK] Testes visuais em todos browsers
[OK] Mobile e desktop testados
```

### RISCO 4: Lógica de Nível em ProvaService Errada
**Probabilidade:** Média  
**Severidade:** Crítica (negócio quebra)  
**Mitigação:**
```
[OK] 22 CAs cobrem toda lógica
[OK] Unit tests para cada cenário
[OK] Teste manual em staging com dados reais
[OK] Professor + aluno testam end-to-end
```

### RISCO 5: Performance - Muitas Queries Nível
**Probabilidade:** Baixa  
**Severidade:** Média  
**Mitigação:**
```
[OK] Index em Questao(Nivel)
[OK] Caching de níveis comum (C2 raro)
[OK] Teste de performance: < 100ms (target)
[OK] Monitor em produção (Application Insights)
```

### RISCO 6: UX Confusa - Aluno não sabe o que fazer
**Probabilidade:** Média  
**Severidade:** Alta (negócio)  
**Mitigação:**
```
[OK] IndicadorNivel badge claro "Você está em A1"
[OK] Botões CTAs distintos (Repetir, Avançar)
[OK] Instruções nas provas ("Esta é prova diagnóstica")
[OK] Mensagem de resultado clara
[OK] Testes com usuários reais
```

---

## Matriz de Impacto

### Componentes Críticos (Precisam de Revisão Especial)

| Componente | Críticidade | Risco | Mitigação |
|-----------|------------|-------|-----------|
| ProvaService.cs |  Crítica | Alta | 22 CAs, QA manual |
| Aluno migration |  Crítica | Alta | Backup, rollback |
| ProvaController |  Alta | Média | Teste endpoint |
| colors.css |  Alta | Média | Teste visual |
| SelecaoProva.jsx |  Alta | Média | Teste lógica if |

---

## Teste Strategy

### Unit Tests (Backend)
```
[OK] ProvaService.CriarProvaDiagnostica()
   └─ Verifica 60 Q (10 cada nível)
[OK] ProvaService.FinalizarProva() com 80%+
   └─ Aluno avança nível
[OK] ProvaService.FinalizarProva() com <80%
   └─ Aluno repete nível
[OK] QuestaoRepositorio.BuscarPorNivel()
   └─ Retorna só questões do nível
```

### Integration Tests (Backend)
```
[OK] Fluxo completo: Create Diag → Result → Aluno.NivelAtual atualizado
[OK] Prova progressão: Create Prog → Result → Certificado criado
[OK] Performance: BuscarPorNivel com 1000 questões < 100ms
```

### Manual Testing (Frontend)
```
[OK] Novo aluno: faz diagnóstico → vê resultado
[OK] Aluno A1: próxima prova só A1
[OK] 80%+ A1: "Avançar A2" button appears
[OK] Cores consistentes: todas páginas marrom #7A2F2F
[OK] Logo visível: todas páginas
[OK] Mobile: responsive em 375px+
[OK] Browser: Chrome, Firefox, Safari, Edge
```

### QA Scenarios (22 CAs)
```
Todos 22 CAs devem passar
└─ 8 Fluxo
└─ 8 Identidade Visual
└─ 4 Backend
└─ 2 Frontend
```

---

## Performance Impact

### Antes (Atual)
```
Listar provas: 1 query (tudo)
Resultado: simples (%)
Performance: OK
```

### Depois (FL-004)
```
Criar prova diagnóstica: 6 queries (10 Q cada nível)
Criar prova progressão: 1 query (nível atual)
Resultado: +lógica (nível, certificado)
Performance: Esperado < 100ms com índices
```

**Impacto:** Negligenciável com índices corretamente configurados

---

## Dependências Entre Componentes

```
App.jsx
├── colors.css (PRIMEIRO - estilos globais)
├── Logo.jsx (import após colors)
├── SelecaoProva.jsx
│   ├── ProvaInicial.jsx
│   ├── ProvaProgressao.jsx
│   └── prova.js (service Axios)
└── Backend
    ├── Aluno.cs (+fields)
    ├── Prova.cs (+fields)
    ├── ProvaService.cs (+lógica)
    ├── Migration (apply schema)
    └── ProvaController (+endpoints)
```

**Ordem de Implementação:**
1. Backend entidades + service (podem funcionar sem frontend)
2. Frontend colors.css + Logo
3. Frontend componentes prova
4. Integração + testes

---

## Critérios de Saída

- [ ] 0 Build errors (backend)
- [ ] 0 Build errors (frontend)
- [ ] Migration aplicada
- [ ] 22/22 CAs validados
- [ ] Performance < 100ms
- [ ] Responsivo (375px+)
- [ ] Logo visível em 100% das telas
- [ ] Cores consistentes
- [ ] Zero regressions em FL-001, FL-002, FL-003

---

**Documento:** 05-analise-de-impacto.md (FL-004)  
**Status:** [OK] COMPLETO

**Próxima:** Etapa 6 (Plano)
