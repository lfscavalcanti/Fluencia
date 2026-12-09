# FL-001: Plano de Deploy para Produção

**Data:** 09 de Dezembro de 2026  
**Status:** ⏳ INICIANDO DEPLOY

---

## 🎯 Objetivo

Levar FL-001 de **staging → produção** de forma segura, com zero downtime e rollback plan preparado.

---

## ✅ Pré-Requisitos (Verificar Antes)

- [x] Code review aprovado (Etapa 09)
- [x] Build sem errors (701ms verificado)
- [x] Lint clean (0 errors confirmado)
- [x] 15/15 CAs implementados
- [x] Sem breaking changes validado
- [x] Backend verificado (sem alterações)

**Status Pré-Requisitos:** ✅ TUDO OK

---

## 📋 Fases de Deploy

### Fase 1: Preparação (5 min)

#### 1.1 Criar Feature Branch (já existe, skip)
```bash
# Verificar branch
git branch -a | grep FL-001
# Se não existir:
# git checkout -b feature/FL-001-historico
```

#### 1.2 Verificar Código Local
```bash
cd C:\Fluencia\FluenciaAPP

# Validar build
npm run build
# Esperado: ✓ built in 701ms

# Validar lint
npm run lint
# Esperado: 0 errors (novo código)
```

**Próximo:** Continuar com Fase 2

---

### Fase 2: Merge para Main (5 min)

#### 2.1 Switch para main
```bash
git checkout main
git pull origin main
```

#### 2.2 Merge feature branch
```bash
git merge feature/FL-001-historico --no-ff
# Mensagem sugerida: "Merge FL-001: Histórico de Tentativas do Aluno"
```

#### 2.3 Verificar merge
```bash
git log --oneline -5
# Deve mostrar commit de merge no topo
```

#### 2.4 Push para origem
```bash
git push origin main
# (ou git push se estiver configurado)
```

**Status:** Merge concluído ✅

---

### Fase 3: Deploy Staging (10 min)

#### 3.1 Atualizar Staging
```bash
# SSH para servidor staging (seu config)
ssh user@staging-server

# Atualizar código
cd /var/www/fluencia-staging
git pull origin main

# Instalar dependências (se necessário)
npm install

# Build
npm run build
# Esperado: ✓ built in 701ms

# Reiniciar serviço (seu config)
pm2 restart fluencia-staging
# ou
sudo systemctl restart fluencia-staging
```

#### 3.2 Validar Staging

**URL Staging:** `https://staging.fluencia.local` (seu domínio)

Testar fluxo completo:

```
1. Login com aluno teste
   Email: aluno@teste.com
   Senha: (sua senha)

2. Fazer uma prova nova
   - Responder perguntas
   - Finalizar
   - Ver resultado

3. Clicar botão "Histórico"
   - Deve carregar histórico
   - Exibir tentativas em ordem decrescente
   - Mostrar comparação (se houver 2+)
   - Botão "Atualizar" funciona

4. Testar responsividade
   - Desktop (1920x1080): Layout OK
   - Tablet (768px): Grid 1-col
   - Mobile (375px): Stack vertical

5. Testar error cases
   - Fazer logout e acessar histórico
   - Deve exibir "Aluno não autenticado"

6. Console check
   - F12 → Console
   - Nenhum erro vermelho?
   - Performance: Network tab OK?
```

**Resultado Esperado:** ✅ Tudo funciona

---

### Fase 4: Validação Final (5 min)

#### 4.1 Performance Check
```
Carregamento da página: < 2s
Histórico load: < 500ms
Botão "Atualizar": < 500ms
Sem memory leaks
```

#### 4.2 Métricas
```
Build: 701ms ✅
Bundle: CSS 10.27 kB, JS 301.82 kB ✅
Lint: 0 errors ✅
```

#### 4.3 Logs
```
Nenhum error no console ✅
Nenhum warning de React ✅
API responses 200 OK ✅
```

**Status:** Validação OK ✅

---

### Fase 5: Deploy Produção (5 min)

#### 5.1 Preparar Produção
```bash
# SSH para servidor produção
ssh user@production-server

# Ir para diretório
cd /var/www/fluencia-prod

# Backup código anterior (segurança)
git tag backup-before-FL-001-$(date +%Y%m%d-%H%M%S)
git push origin --tags
```

#### 5.2 Deploy
```bash
# Atualizar código
git pull origin main

# Build
npm run build
# Esperado: ✓ built in 701ms

# Reiniciar serviço (zero downtime)
pm2 restart fluencia-prod --update-env
# ou
sudo systemctl restart fluencia-prod
```

#### 5.3 Verificar Produção

**URL Produção:** `https://fluencia.com` (seu domínio)

Validação rápida (1 min):
```
1. Abrir https://fluencia.com
2. Login com aluno real
3. Clique "Histórico"
4. Verificar:
   - Carregou histórico? ✅
   - Exibe tentativas? ✅
   - Comparação funciona? ✅
   - Botão atualizar? ✅
5. Console: Sem errors? ✅
```

**Status:** Deploy OK ✅

---

### Fase 6: Monitoramento (24h)

#### 6.1 Primeira Hora
```
Monitorar:
- [ ] Sem erros críticos em logs
- [ ] Performance normal
- [ ] API respondendo OK
- [ ] Histórico carregando para todos alunos
- [ ] Dashboard de erro: 0 novos errors
```

#### 6.2 Próximas 24h
```
Monitorar:
- [ ] Uptime 100%
- [ ] Performance estável
- [ ] Sem memory leaks
- [ ] Usuários não reportando issues
- [ ] Database queries normais
```

#### 6.3 Se Encontrar Issue
```
Crítico (crash, 500 error):
  1. Executar rollback (Fase 7)
  2. Investigar causa
  3. Fix e redeploy

Menor (UI quirk, slow):
  1. Documentar
  2. Fix em próximo release
  3. Continue monitorando
```

---

### Fase 7: Rollback (Plano B)

**Se houver problema crítico:**

```bash
# 1. Voltar para commit anterior
git checkout main
git revert HEAD~1
git push origin main

# 2. Build
npm run build

# 3. Restart
pm2 restart fluencia-prod --update-env

# 4. Validar
# Testar histórico novamente
# Deve voltar para versão anterior

# 5. Investigar
# Analisar o que deu errado
# Fix e redeploy quando pronto
```

**Timing:** < 10 minutos

---

## 📊 Checklist de Deploy

### ✅ PRÉ-DEPLOYMENT (Hoje)

- [x] Code review: Aprovado
- [x] Build: 701ms OK
- [x] Lint: 0 errors
- [x] CAs: 15/15 implementados
- [x] Breaking changes: Nenhum

**Status:** ✅ PRONTO

### ⏳ DURANTE DEPLOYMENT

- [ ] Feature branch merged → main
- [ ] Build produção OK (701ms)
- [ ] Staging validado (fluxo completo)
- [ ] Histórico funciona (staging)
- [ ] Produção deploy concluído
- [ ] Produção validado (fluxo completo)

**Tempo Estimado:** ~30 minutos

### 🔍 PÓS-DEPLOYMENT (24h)

- [ ] Monitorado por 1h sem issues
- [ ] Monitorado por 24h sem issues
- [ ] Nenhum erro crítico em logs
- [ ] Performance OK
- [ ] Usuários testar e confirmar
- [ ] Issue FL-001 fechada

**Tempo:** 24-48 horas

---

## 🔄 Fluxo Git Recomendado

```
main ──────────────────────────────→ [Deploy Staging]
  │                                       ↓
  │                                   [Validar]
  │                                       ↓
  │◄─────────────── feature/FL-001 ──────┘ (merge)
  │
  └────────────────────────────────→ [Deploy Produção]
                                         ↓
                                     [Monitorar 24h]
                                         ↓
                                    [Close FL-001] ✅
```

---

## 🎯 Decisões Deploy

### D1: Zero Downtime?
**SIM** - Restartar serviço sem parar requisições (pm2)

### D2: Blue-Green Deploy?
**NÃO** - Não necessário para esta feature (small change)

### D3: Feature Flag?
**NÃO** - Código já integrado, nenhum toggle necessário

### D4: Monitoramento Especial?
**SIM** - Monitor histórico carregando por 24h

---

## 📞 Contato Durante Deploy

| Issue | Contato | Tempo Resposta |
|-------|---------|---|
| Erro crítico | @DevOps | Imediato |
| Performance | @Backend | 15 min |
| UI quebrada | @Frontend | 15 min |
| Banco dados | @DBA | 30 min |

---

## 📝 Documentação de Referência

Ver estes arquivos para detalhes:

- **Código:** `07-execucao.md` (o que foi feito)
- **Review:** `09-review-e-testes.md` (validação)
- **Entrega:** `10-entrega.md` (instruções)

---

## ⏰ Timeline de Deploy

```
Hoje (09 de Dezembro):
  08:00 → Fase 1: Preparação (5 min)
  08:05 → Fase 2: Merge (5 min)
  08:10 → Fase 3: Staging (10 min)
  08:20 → Fase 4: Validação (5 min)
  08:25 → Fase 5: Produção (5 min)
  08:30 → Fase 6: Monitoramento (início)
  
Próximas 24h:
  Monitorar sem parar
  Se tudo OK: Close FL-001
```

**Total:** ~30 minutos de trabalho ativo

---

## 🎉 Sucesso Esperado

Após deploy concluído:

```
✅ Alunos podem acessar "Histórico"
✅ Histórico carrega em < 500ms
✅ Comparação de níveis funciona
✅ Responsivo em mobile funciona
✅ Sem errors em logs
✅ Performance OK
✅ 0 complaints de usuários
```

**Resultado:** ✅ **FL-001 EM PRODUÇÃO**

---

## 🚨 Se Algo Der Errado

**1. Erro de Build?**
```bash
npm run build
# Se falhar: git revert, investigar, fix
```

**2. Erro em Produção (500)?**
```bash
# Rollback imediatamente (Fase 7)
git revert HEAD~1
npm run build
pm2 restart fluencia-prod
```

**3. Performance Ruim?**
```bash
# Monitorar por 1h
# Se não melhorar: rollback
# Investigar em staging
```

**4. Bug em Funcionalidade?**
```bash
# Se menor: documenta e fix em próximo release
# Se crítico: rollback e reanalyze
```

---

## ✅ Pós-Deploy

Após 24h sem issues:

```bash
# Close issue FL-001
# (seu ticket system)

# Tag release
git tag -a v1.0.0-FL-001 -m "Release FL-001: Histórico de Tentativas"
git push origin --tags

# Comunicar stakeholders
# Email ou Slack: "FL-001 live em produção"

# Documentar lessons learned
# (atualizar este arquivo se necessário)
```

---

## 📊 Status Final de Deploy

**Data:** 09 de Dezembro de 2026  
**Feature:** FL-001 - Histórico de Tentativas  
**Status:** ⏳ PRONTO PARA DEPLOY

**Próximo:** Executar Fase 1 (Preparação)

---

**Documento:** `DEPLOY-PRODUCAO.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ PRONTO

**Próximo Passo:** ⏭️ **Executar Fase 1 acima**


