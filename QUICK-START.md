# 🚀 Quick Start - Fluência (5 Minutos)

## 1️⃣ Verificar Status

```bash
# Terminal
cd C:\Fluencia
git status
```

**Esperado:** Branch `feat/FL-002-certificado-conclusao-nivel` com 0 mudanças

---

## 2️⃣ Build Projeto

### Backend (.NET Core)

```bash
cd C:\Fluencia\FluenciaAPI
dotnet build
```

**Resultado esperado:** ✅ Build succeeded with warnings

### Frontend (React)

```bash
cd C:\Fluencia\FluenciaAPP
npm install  # Se necessário
npm run build
```

**Resultado esperado:** ✅ dist/ gerado (~100KB gzip)

---

## 3️⃣ Executar Localmente

### Terminal 1: Backend

```bash
cd C:\Fluencia\FluenciaAPI\Fluencia.Api
dotnet run
```

**Esperado:** Servidor ouvindo em `http://localhost:5177`

### Terminal 2: Frontend

```bash
cd C:\Fluencia\FluenciaAPP
npm run dev
```

**Esperado:** Servidor ouvindo em `http://localhost:5173`

---

## 4️⃣ Acessar no Navegador

```
http://localhost:5173
```

### Testar FL-001 (Aluno)

```
Email: aluno@fluencia.com
Senha: Aluno@123
```

Clique em **"Histórico"** para ver tentativas

### Testar FL-003 (Professor)

```
Código: 0001
Senha: 1111
```

Clique em **"Gerenciar Questões"** para CRUD

---

## 5️⃣ Visualizar API

```
http://localhost:5177/swagger
```

Todos os endpoints documentados

---

## ✅ Verification Checklist

- [ ] Backend compila: 0 erros
- [ ] Frontend compila: 0 erros
- [ ] `http://localhost:5173` carrega
- [ ] Login funciona
- [ ] Histórico/Questões carregam
- [ ] Nenhum erro no console (F12)

---

## 📂 Documentação Principal

| Doc | Propósito |
|-----|-----------|
| `COMO-ACESSAR-PROJETO.md` | Guia completo |
| `GUIA-VISUAL-FEATURES.md` | Mockups das 3 features |
| `RESUMO-EXECUTIVO.md` | Para stakeholders |
| `DEPLOYMENT-CHECKLIST.md` | Pré-produção |
| `ENTREGA-FINAL-09-DEZEMBRO.md` | Status final |

---

## 🎯 O Que Testar

### FL-001: Histórico
- Login aluno
- Ver lista de tentativas
- Clicar em tentativa para detalhes
- Ver plano IA gerado

### FL-002: Certificado
- Visualizar certificados conquistados
- Download PDF
- Compartilhar (UI mockado)

### FL-003: Gestão Questões
- Login professor
- Listar questões
- Criar nova questão (modal)
- Editar questão
- Deletar questão (soft delete)

---

## 🐛 Troubleshooting

**Porta 5177 ocupada?**
```powershell
netstat -ano | findstr :5177
taskkill /PID <PID> /F
```

**Porta 5173 ocupada?**
```powershell
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**Node modules erro?**
```bash
cd C:\Fluencia\FluenciaAPP
rm -r node_modules package-lock.json
npm install
```

**DB Connection erro?**
```powershell
sqlcmd -S localhost -U sa -P <password>
# Se funcionar, DB OK
```

---

## 📊 Build Metrics

```
Backend: 6.8s (warnings aceitáveis)
Frontend: 467ms
Total: ~8s
```

---

## 🎉 Pronto!

Projeto está rodando. Explore as 3 features.

**Próximo:** Deployment checklist ou questões?

---

**Quick Start:** QUICK-START.md  
**Data:** 09 de Dezembro de 2026  
**Versão:** 1.0
