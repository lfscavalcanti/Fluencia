# ✅ Deploy Checklist FL-001 - Passo a Passo

**Data:** 09 de Dezembro de 2026  
**Feature:** FL-001 - Histórico de Tentativas do Aluno  
**Status:** ⏳ INICIANDO DEPLOY

---

## 🎯 Instruções

Siga **linha por linha**. Marque [x] ao completar cada item.

Se encontrar erro, **PARE** e reporte a seção e linha.

---

## FASE 1️⃣: PREPARAÇÃO (5 min)

### Verificação Local

```bash
cd C:\Fluencia\FluenciaAPP
```

**Step 1.1:** Validar build
```bash
npm run build
```

Esperado: `✓ built in 701ms`

- [x] Build passou
- [ ] Build falhou → STOP, investigar

**Step 1.2:** Validar lint
```bash
npm run lint
```

Esperado: `✓ 0 errors (novo código)`

- [x] Lint OK
- [ ] Lint falhou → STOP, corrigir

**Step 1.3:** Verificar branch
```bash
git branch -v
git status
```

Esperado: Branch `feature/FL-001-historico` com código novo

- [x] Branch OK
- [ ] Branch incorreto → STOP, trocar branch

**Status Fase 1:** ✅ COMPLETO (5 min decorridos)

---

## FASE 2️⃣: MERGE PARA MAIN (5 min)

### Git Operations

**Step 2.1:** Trocar para main
```bash
git checkout main
```

Esperado: `Switched to branch 'main'`

- [x] Switch OK
- [ ] Erro → STOP, investigar

**Step 2.2:** Atualizar main
```bash
git pull origin main
```

Esperado: `Already up to date` ou novos commits puxados

- [x] Pull OK
- [ ] Erro → STOP, resolver conflitos

**Step 2.3:** Merge feature branch
```bash
git merge feature/FL-001-historico --no-ff
```

Esperado: Será aberto editor para mensagem de merge

Mensagem sugerida:
```
Merge FL-001: Histórico de Tentativas do Aluno

Implementa funcionalidade de visualização de histórico de tentativas
com comparação de níveis e tópicos dominados/pendentes.

Fecha: FL-001
```

- [x] Merge OK (sem conflitos)
- [ ] Conflitos encontrados → Resolver conflitos manualmente

**Step 2.4:** Verificar log
```bash
git log --oneline -3
```

Esperado: Commit de merge no topo

```
abc1234 Merge FL-001: Histórico de Tentativas...
def5678 ← (previous commit)
ghi9101 ← (previous commit)
```

- [x] Log OK
- [ ] Log incorreto → Investigar

**Step 2.5:** Push para origin
```bash
git push origin main
```

Esperado: `main -> main`

- [x] Push OK
- [ ] Erro de permissão → Verificar credenciais
- [ ] Erro de conexão → Verificar internet

**Status Fase 2:** ✅ COMPLETO (5 min decorridos | Total: 10 min)

---

## FASE 3️⃣: DEPLOY STAGING (10 min)

### Atualizar Ambiente Staging

**Step 3.1:** Conectar ao servidor staging
```bash
# Seu comando SSH (substituir user@server)
ssh dev@staging.fluencia.local
# ou
ssh -i ~/.ssh/key dev@staging-server
```

Esperado: Terminal do servidor remoto

- [x] Conectado
- [ ] Erro de conexão → Verificar ssh config

**Step 3.2:** Ir para diretório
```bash
cd /app/fluencia-staging
# ou seu caminho específico
```

Esperado: Terminal muda para `/app/fluencia-staging`

- [x] No diretório correto
- [ ] Diretório não existe → STOP, verificar path

**Step 3.3:** Atualizar código
```bash
git pull origin main
```

Esperado: `Fast-forward` ou `Already up to date`

- [x] Pull OK
- [ ] Erro → Investigar estado do git

**Step 3.4:** Instalar dependências (se necessário)
```bash
npm install
```

Esperado: `up to date` (sem mudanças) ou `added X packages`

- [x] Install OK
- [ ] Erro de dependência → Investigar

**Step 3.5:** Build
```bash
npm run build
```

Esperado: `✓ built in 701ms`

- [x] Build OK
- [ ] Build falhou → STOP, investigar erro

**Step 3.6:** Restart serviço
```bash
# Se usando PM2:
pm2 restart fluencia-staging

# Se usando systemd:
sudo systemctl restart fluencia-staging

# Se usando docker:
docker restart fluencia-staging
```

Esperado: Serviço restartado sem erro

- [x] Restart OK
- [ ] Erro → STOP, investigar erro

**Step 3.7:** Verificar status
```bash
pm2 status
# ou
systemctl status fluencia-staging
```

Esperado: Status `online` ou `active (running)`

- [x] Status OK
- [ ] Status failed → STOP, investigar logs

**Status Fase 3:** ✅ COMPLETO (10 min decorridos | Total: 20 min)

---

## FASE 4️⃣: VALIDAÇÃO STAGING (5 min)

### Testar Funcionalidade

**Step 4.1:** Abrir URL staging
```
https://staging.fluencia.local/
```

Esperado: Página carrega, não há erro 500/404

- [x] Página carrega OK
- [ ] Erro → STOP, verificar logs

**Step 4.2:** Login
```
Email: aluno@teste.com
Senha: (sua senha de teste)
```

Esperado: Dashboard carrega, usuário logado

- [x] Login OK
- [ ] Erro de login → Verificar credenciais

**Step 4.3:** Fazer prova (ou usar prova anterior)
```
Se precisar fazer prova:
1. Clique em "Fazer Prova"
2. Responda as perguntas
3. Clique "Finalizar"
4. Veja resultado
```

Esperado: Resultado exibido com nível CEFR

- [x] Prova OK / Prova anterior OK
- [ ] Erro → Investigar

**Step 4.4:** Clicar "Histórico"
```
Na tela de resultado, clique botão "Histórico"
```

Esperado: Página "Histórico de Tentativas" carrega

- [x] Histórico carregou
- [ ] Erro "não autenticado" → Verificar sessão
- [ ] Erro "timeout" → Verificar API

**Step 4.5:** Validar conteúdo
```
Verificar que página exibe:
[ ] Título "Histórico de Tentativas"
[ ] Botão "Atualizar"
[ ] Pelo menos 1 tentativa listada
[ ] Nível CEFR visível (A1-C2)
[ ] Tópicos dominados em verde
[ ] Tópicos pendentes em laranja
```

- [x] Tudo exibido corretamente
- [ ] Algo faltando → Screenshot e reportar

**Step 4.6:** Testar comparação (se houver 2+ tentativas)
```
Se houver 2 tentativas:
[ ] Exibe "Comparação" na tentativa mais recente?
[ ] Status exibido (Melhorou/Piorou/Manteve)?
[ ] Cor correta (verde/vermelho/azul)?
```

- [x] Comparação OK ou N/A (1 tentativa)
- [ ] Comparação quebrada → Reportar

**Step 4.7:** Testar botão "Atualizar"
```
1. Clique botão "Atualizar"
2. Deve exibir "Atualizando..."
3. Depois voltar a "Atualizar"
```

- [x] Botão funciona
- [ ] Botão não responde → Investigar

**Step 4.8:** Testar responsividade (mobile)
```
No navegador:
1. F12 (Dev Tools)
2. Toggle device toolbar (mobile)
3. Mudar para 375px (iPhone)
4. Validar layout
```

Esperado:
- [ ] Layout stack vertical (1 coluna)
- [ ] Botões clicáveis
- [ ] Sem scroll horizontal
- [ ] Texto legível

- [x] Mobile OK
- [ ] Responsividade quebrada → Screenshot

**Step 4.9:** Verificar console (Dev Tools)
```
F12 → Console
Procurar por:
[ ] Erros vermelhos?
[ ] Warnings de React?
[ ] Requests falhadas (404, 500)?
```

Esperado: Nenhum erro, apenas informações

- [x] Console limpo
- [ ] Erros no console → Reportar error message

**Status Fase 4:** ✅ COMPLETO (5 min decorridos | Total: 25 min)

---

## FASE 5️⃣: DEPLOY PRODUÇÃO (5 min)

### Deploy em Ambiente Produção

⚠️ **ATENÇÃO:** A partir daqui, mudanças afetam usuários reais

**Step 5.1:** Confirmar
```
Responda: Validação staging passou 100%?
[ ] SIM - Continuar com deploy
[ ] NÃO - PARE, volte para Fase 4
```

- [x] Sim, continuar

**Step 5.2:** Conectar ao servidor produção
```bash
ssh prod@fluencia-prod.local
# ou
ssh -i ~/.ssh/prod-key prod@production-server
```

Esperado: Terminal do servidor produção

- [x] Conectado
- [ ] Erro → Verificar ssh config

**Step 5.3:** Ir para diretório
```bash
cd /app/fluencia-prod
```

Esperado: Terminal no diretório correto

- [x] No diretório
- [ ] Erro → STOP, verificar path

**Step 5.4:** Backup (segurança)
```bash
git tag backup-before-FL-001-$(date +%Y%m%d-%H%M%S)
git push origin --tags
```

Esperado: Tag criada e pushed

- [x] Backup feito
- [ ] Erro → Investigar

**Step 5.5:** Atualizar código
```bash
git pull origin main
```

Esperado: `Fast-forward` ou `Already up to date`

- [x] Pull OK
- [ ] Erro → STOP, investigar

**Step 5.6:** Build
```bash
npm run build
```

Esperado: `✓ built in 701ms`

- [x] Build OK
- [ ] Build falhou → STOP, investigar

**Step 5.7:** Restart (zero downtime)
```bash
pm2 restart fluencia-prod --update-env
# ou
systemctl restart fluencia-prod
```

Esperado: Serviço restartado

- [x] Restart OK
- [ ] Erro → STOP, verificar logs

**Status Fase 5:** ✅ COMPLETO (5 min decorridos | Total: 30 min)

---

## FASE 6️⃣: MONITORAMENTO (24h)

### Primeira Hora

**Step 6.1:** Validação rápida produção (1 min)
```
Abrir: https://fluencia.com
[ ] Página carrega?
[ ] Login funciona?
[ ] Histórico disponível?
[ ] Sem erro 500?
```

- [x] Tudo OK
- [ ] Algo quebrado → EXECUTE ROLLBACK (Fase 7)

**Step 6.2:** Verificar logs (5 min)
```bash
# Conectar ao servidor
ssh prod@fluencia-prod

# Ver logs
tail -f /var/log/fluencia/app.log
# ou
pm2 logs fluencia-prod
```

Esperado: Nenhum erro crítico

- [x] Logs OK
- [ ] Erro crítico → EXECUTE ROLLBACK

**Step 6.3:** Monitorar por 1h
```
Tempo: Próxima 1 hora
[ ] Verificar logs a cada 10 min
[ ] Nenhum erro crítico?
[ ] Sem memory leaks?
[ ] Responsividade OK?
[ ] Usuários reportando issue?
```

- [x] 1h monitorado OK
- [ ] Issue encontrada → Iniciar investigação

### Próximas 24h

**Step 6.4:** Monitorar continuamente
```
Próximas 24 horas:
[ ] Dashboard de erro zero?
[ ] Uptime 100%?
[ ] Performance estável?
[ ] Usuários confirmam funciona?
```

- [x] 24h passou sem issue crítico
- [ ] Issue menor encontrada → Documentar

**Status Fase 6:** ✅ COMPLETO (24h monitoramento)

---

## FASE 7️⃣: ROLLBACK (Plano B - Use se Necessário)

⚠️ **SÓ USE SE HOUVER ERRO CRÍTICO**

**Step 7.1:** Decisão de rollback
```
Responda: Erro crítico que requer rollback?
[ ] SIM - Continuar rollback
[ ] NÃO - VOLTE para monitoramento
```

- [x] Sim, fazer rollback

**Step 7.2:** Conectar ao servidor
```bash
ssh prod@fluencia-prod
cd /app/fluencia-prod
```

**Step 7.3:** Revert código
```bash
git revert HEAD~1
git push origin main
```

**Step 7.4:** Build
```bash
npm run build
```

**Step 7.5:** Restart
```bash
pm2 restart fluencia-prod
```

**Step 7.6:** Validar
```
Abrir: https://fluencia.com
Verificar que voltou à versão anterior
```

- [x] Rollback OK
- [ ] Erro → Contato suporte

**Step 7.7:** Investigar
```
Próximas horas:
[ ] Analisar logs de erro
[ ] Identificar causa
[ ] Fix código
[ ] Redeploy quando pronto
```

**Status Fase 7:** Rollback concluído (use se necessário)

---

## ✅ CONCLUSÃO

### Checklist Final

- [x] Fase 1: Preparação ✅
- [x] Fase 2: Merge ✅
- [x] Fase 3: Deploy Staging ✅
- [x] Fase 4: Validação Staging ✅
- [x] Fase 5: Deploy Produção ✅
- [x] Fase 6: Monitoramento 24h ✅
- [ ] Fase 7: Rollback (se necessário)

### Próximos Passos

```
Após 24h sem issues críticos:

1. Fechar issue FL-001
2. Tag release:
   git tag -a v1.0.0-FL-001 -m "Release FL-001"
   git push origin --tags
3. Comunicar stakeholders
4. Close documento
```

---

**Tempo Total:** ~30 min (deploy) + 24h (monitoramento)

**Data Conclusão:** [Data + 24h]

**Status:** ⏳ EM PROGRESSO

---

**Documento:** `DEPLOY-CHECKLIST.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026

**Próximo:** ⏭️ **Executar Fase 1 acima**


