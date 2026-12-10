# FL-004: Análise de Impacto

**Data:** 09 de Dezembro de 2026  
**Status:** 🔄 EM PROGRESSO (Etapa 5/10)

---

## 🎯 Componentes Afetados

### Backend (C#)

**1. Aluno.cs** - CRÍTICO
```
Mudança: +4 campos de nível
Impacto:
  ✅ Sem quebra de compatibilidade (campos nullable)
  ⚠️ Migration necessária
  ✅ Sem impacto em outros services
```

**2. Prova.cs** - CRÍTICO
```
Mudança: +2 campos (TipoProva, NivelProva)
Impacto:
  ✅ Novo schema
  ⚠️ Queries precisam filtrar por nível
  ✅ Existentes provas funcionam (backward compat)
```

**3. ProvaService.cs** - NOVO
```
Impacto:
  ✅ Novo arquivo, sem conflitos
  ✅ Lógica de diagnóstico vs progressão
  ✅ Regras de negócio centralizadas
```

**4. QuestaoRepositorio** - MODERADO
```
Mudança: +1 método (BuscarPorNivel)
Impacto:
  ✅ Sem quebra de métodos existentes
  ✅ Index em Questao.Nivel melhora performance
  ✅ Queries optimizadas
```

**5. ProvaController** - NOVO
```
Impacto:
  ✅ Novo controller, sem conflitos
  ✅ 3 endpoints novos
  ✅ Sem impacto em rotas existentes
```

### Frontend (React)

**1. colors.css** - GLOBAL
```
Impacto ALTO:
  ⚠️ Novo arquivo global
  ✅ Import em App.jsx antes de tudo
  ⚠️ Todos .module.css precisam atualizar para usar vars
  ✅ Sem quebra, implementação gradual
```

**2. Logo.jsx** - NOVO
```
Impacto:
  ✅ Novo componente
  ✅ Sem dependências complexas
  ✅ Importável em qualquer lugar
```

**3. Componentes Prova (5 novos)** - ALTO
```
Impacto:
  ✅ Novos arquivos
  ⚠️ Integração em App.jsx (routing)
  ✅ Sem quebra em componentes existentes
  ✅ Podem substituir Prova.jsx existente
```

**4. App.jsx** - MODERADO
```
Mudanças:
  - Import colors.css (primeira linha)
  - Import Logo
  - Import componentes Prova
  - Nova rota para /prova
  
Impacto:
  ✅ Sem quebra, apenas adições
  ✅ Routing já existe
```

**5. Todos .module.css** - MODERADO
```
Gradual (não urgente):
  - Trocar #cores hardcoded por var(--color-*)
  - 5+ arquivos afetados
  - Pode ser feito incrementalmente
  
Impacto:
  ✅ Sem quebra de funcionalidade
  ✅ Apenas styling
```

---

## ⚠️ Riscos Identificados e Mitigação

### RISCO 1: Migration do Banco de Dados
**Probabilidade:** Muito Alta  
**Severidade:** Alta  
**Mitigação:**
```
✅ Executar migration em dev/staging antes produção
✅ Backup do banco antes de aplicar
✅ Script de rollback pronto
✅ Testar com dados de produção em staging
```

### RISCO 2: Novo Schema Quebra Queries Antigas
**Probabilidade:** Média  
**Severidade:** Alta  
**Mitigação:**
```
✅ TipoProva e NivelProva com defaults
✅ Queries antigas continuam funcionando
✅ Seed de dados com TipoProva="Progressao"
✅ Testes de compatibilidade
```

### RISCO 3: Colors.css Quebra Styling
**Probabilidade:** Baixa  
**Severidade:** Média  
**Mitigação:**
```
✅ CSS vars fallback para browsers antigos
✅ Atualizar .module.css gradualmente
✅ Testes visuais em todos browsers
✅ Mobile e desktop testados
```

### RISCO 4: Lógica de Nível em ProvaService Errada
**Probabilidade:** Média  
**Severidade:** Crítica (negócio quebra)  
**Mitigação:**
```
✅ 22 CAs cobrem toda lógica
✅ Unit tests para cada cenário
✅ Teste manual em staging com dados reais
✅ Professor + aluno testam end-to-end
```

### RISCO 5: Performance - Muitas Queries Nível
**Probabilidade:** Baixa  
**Severidade:** Média  
**Mitigação:**
```
✅ Index em Questao(Nivel)
✅ Caching de níveis comum (C2 raro)
✅ Teste de performance: < 100ms (target)
✅ Monitor em produção (Application Insights)
```

### RISCO 6: UX Confusa - Aluno não sabe o que fazer
**Probabilidade:** Média  
**Severidade:** Alta (negócio)  
**Mitigação:**
```
✅ IndicadorNivel badge claro "Você está em A1"
✅ Botões CTAs distintos (Repetir, Avançar)
✅ Instruções nas provas ("Esta é prova diagnóstica")
✅ Mensagem de resultado clara
✅ Testes com usuários reais
```

---

## 📊 Matriz de Impacto

### Componentes Críticos (Precisam de Revisão Especial)

| Componente | Críticidade | Risco | Mitigação |
|-----------|------------|-------|-----------|
| ProvaService.cs | 🔴 Crítica | Alta | 22 CAs, QA manual |
| Aluno migration | 🔴 Crítica | Alta | Backup, rollback |
| ProvaController | 🟡 Alta | Média | Teste endpoint |
| colors.css | 🟡 Alta | Média | Teste visual |
| SelecaoProva.jsx | 🟡 Alta | Média | Teste lógica if |

---

## 🧪 Teste Strategy

### Unit Tests (Backend)
```
✅ ProvaService.CriarProvaDiagnostica()
   └─ Verifica 60 Q (10 cada nível)
✅ ProvaService.FinalizarProva() com 80%+
   └─ Aluno avança nível
✅ ProvaService.FinalizarProva() com <80%
   └─ Aluno repete nível
✅ QuestaoRepositorio.BuscarPorNivel()
   └─ Retorna só questões do nível
```

### Integration Tests (Backend)
```
✅ Fluxo completo: Create Diag → Result → Aluno.NivelAtual atualizado
✅ Prova progressão: Create Prog → Result → Certificado criado
✅ Performance: BuscarPorNivel com 1000 questões < 100ms
```

### Manual Testing (Frontend)
```
✅ Novo aluno: faz diagnóstico → vê resultado
✅ Aluno A1: próxima prova só A1
✅ 80%+ A1: "Avançar A2" button appears
✅ Cores consistentes: todas páginas marrom #7A2F2F
✅ Logo visível: todas páginas
✅ Mobile: responsive em 375px+
✅ Browser: Chrome, Firefox, Safari, Edge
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

## 📈 Performance Impact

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

## 🔄 Dependências Entre Componentes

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

## ✅ Critérios de Saída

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
**Status:** ✅ COMPLETO

**Próxima:** Etapa 6 (Plano)
