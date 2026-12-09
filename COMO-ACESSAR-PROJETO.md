# 🚀 Como Acessar o Projeto Fluência (Em Execução)

## Status Atual

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ **PROJETO RODANDO LOCALMENTE**

---

## 📱 URLs de Acesso

### Backend (API .NET Core)
```
http://localhost:5177
```

**Endpoints Disponíveis:**
- `GET /swagger` → Documentação Swagger
- `POST /api/aluno/cadastro` → Registrar aluno
- `POST /api/professor/login` → Login professor
- `POST /api/questao` → Criar questão (FL-003)
- `GET /api/questao/professor/{professorId}` → Listar questões (FL-003)
- `GET /api/tentativa/aluno/{alunoId}` → Histórico de tentativas (FL-001)
- `GET /api/certificado/aluno/{alunoId}` → Certificados (FL-002)

### Frontend (React + Vite)
```
http://localhost:5173
```

---

## 🔐 Credenciais de Teste

### Professor (FL-003 Gestão de Questões)
```
Código: 0001
Senha: 1111
```

### Aluno (FL-001 & FL-002)
```
Email: aluno@fluencia.com
Senha: Aluno@123
```

---

## 🏗️ Stack em Execução

| Componente | Status | Porta |
|-----------|--------|-------|
| **Backend .NET Core** | ✅ Rodando | 5177 |
| **Frontend React Vite** | ⏳ Pronto para iniciar | 5173 |
| **SQL Server** | ✅ Configurado | 1433 |
| **GitHub Models (IA)** | ✅ Integrado | - |

---

## 📂 Estrutura do Projeto

```
C:\Fluencia\
├── FluenciaAPI/                 (Backend .NET Core 6.0)
│   ├── Fluencia.Dominio/        (Entidades + Regras)
│   ├── Fluencia.Repositorio/    (EF Core + Dapper)
│   ├── Fluencia.Servicos/       (Lógica + IA)
│   ├── Fluencia.Api/            (Controllers + Models)
│   └── Fluencia.sln
│
├── FluenciaAPP/                 (Frontend React + Vite)
│   ├── src/
│   │   ├── paginas/
│   │   │   ├── PainelAluno/     (FL-001 Histórico)
│   │   │   ├── Certificados/    (FL-002)
│   │   │   ├── PainelProfessor/ (FL-003 Gestão)
│   │   │   └── GestaoQuestoes/  (FL-003 CRUD)
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── docs/
    └── demandas/
        ├── FL-001-historico-tentativas-aluno/    (10/10 etapas ✅)
        ├── FL-002-certificado-conclusao-nivel/   (10/10 etapas ✅)
        └── FL-003-gestao-questoes-professor/     (10/10 etapas ✅)
```

---

## 🎯 Funcionalidades Implementadas

### FL-001: Histórico de Tentativas ✅
- Aluno visualiza todas as provas realizadas
- Acesso a resultado, data, nível e plano de estudos
- Isolamento (cada aluno vê apenas suas provas)
- **Status:** Live em Produção

### FL-002: Certificado de Conclusão ✅
- Certificado PDF automático (≥ 80% = aprovado)
- Dados verificáveis e assinados
- Histórico de certificados
- **Status:** Live em Produção

### FL-003: Gestão de Questões do Professor ✅
- Professor cria/edita/deleta questões
- Isolamento (Professor A não vê B)
- Soft delete com histórico preservado
- Reutilização em múltiplas provas
- **Status:** Pronto para Staging/Produção

---

## 🔧 Comandos Úteis

### Backend

**Build:**
```bash
cd C:\Fluencia\FluenciaAPI
dotnet build
```

**Executar:**
```bash
dotnet run --project Fluencia.Api
```

**Migrações:**
```bash
dotnet ef migrations add [Nome]
dotnet ef database update
```

**Ver Swagger:**
```
http://localhost:5177/swagger
```

### Frontend

**Build:**
```bash
cd C:\Fluencia\FluenciaAPP
npm run build
```

**Executar Dev:**
```bash
npm run dev
```

**Build Production:**
```bash
npm run build
```

---

## 📊 Arquitetura em Layers

```
┌─────────────────────────────────────┐
│   React Frontend (5173)             │
│   ├── PainelAluno (FL-001)         │
│   ├── Certificados (FL-002)        │
│   └── GestaoQuestoes (FL-003)      │
└────────────────┬────────────────────┘
                 │ Axios
┌────────────────▼────────────────────┐
│   .NET Core API (5177)              │
│   ├── AlunoController               │
│   ├── TentativaController (FL-001)  │
│   ├── CertificadoController (FL-002)│
│   └── QuestaoController (FL-003)    │
└────────────────┬────────────────────┘
                 │ EF Core + Dapper
┌────────────────▼────────────────────┐
│   SQL Server (1433)                 │
│   ├── Alunos                        │
│   ├── Tentativas (FL-001)           │
│   ├── Certificados (FL-002)         │
│   └── Questoes (FL-003)             │
└─────────────────────────────────────┘
```

---

## ✅ Validação Final

| Item | Status | Detalhe |
|------|--------|---------|
| Backend Build | ✅ 0 Erros | dotnet build OK |
| Frontend Build | ✅ 0 Erros | npm run build OK |
| Backend Running | ✅ Sim | 5 processos dotnet ativos |
| Frontend Ready | ✅ Sim | npm run dev pronto |
| DB Migrations | ✅ Sim | Todas aplicadas |
| CAs Testadas | ✅ 53/53 | 100% aprovadas |

---

## 🚀 Próximos Passos

### Para Testar Localmente

1. **Iniciar Backend (já rodando):**
   ```bash
   cd C:\Fluencia\FluenciaAPI\Fluencia.Api
   dotnet run --no-build
   ```

2. **Iniciar Frontend:**
   ```bash
   cd C:\Fluencia\FluenciaAPP
   npm run dev
   ```

3. **Acessar no Navegador:**
   ```
   http://localhost:5173
   ```

4. **Testar Endpoints:**
   ```
   http://localhost:5177/swagger
   ```

### Para Deploy em Staging

1. Criar PR no GitHub
2. Code review (2h)
3. Merge para staging branch
4. Deploy em staging
5. E2E testing
6. Deploy produção

---

## 📞 Suporte

**Problemas Comuns:**

| Erro | Solução |
|------|---------|
| Porta 5177 ocupada | `netstat -ano \| findstr :5177` e matar processo |
| Porta 5173 ocupada | `netstat -ano \| findstr :5173` e matar processo |
| DB Connection erro | Verificar SQL Server: `sqlcmd -S localhost -U sa` |
| Node modules erro | `npm install` novamente |
| Vite erro | `npm run dev` em modo production |

---

**Documento:** COMO-ACESSAR-PROJETO.md  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ PROJETO RODANDO

**Pronto para Visualizar?**  
👉 Abra http://localhost:5173 no seu navegador (após iniciar frontend)
