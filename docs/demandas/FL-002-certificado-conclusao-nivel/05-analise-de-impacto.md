# FL-002: Análise de Impacto - Certificado de Conclusão de Nível

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 5 - Tech Lead)

---

## 🎯 Objetivo

Analisar o impacto da implementação FL-002 no sistema Fluência:
- Componentes afetados
- Dependências
- Riscos
- Decisões técnicas

---

## 📊 Visão Geral do Impacto

### Resumo Executivo

FL-002 (Certificado) é **baixo risco técnico** porque:
- ✅ Reutiliza padrões existentes (services, repos, controllers)
- ✅ Integração mínima com FL-001 (apenas detecta 80%+)
- ✅ Sem breaking changes
- ✅ Isolado em camadas (Dominio → Repo → Servicos → Api)

**Impacto Geral:** Principalmente **Backend novo** (PDF geração) + **Frontend novo** (UI)

---

## 📈 Matriz de Impacto

### BACKEND (.NET)

#### 1. Dominio (Entidades)

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| `Aluno.cs` | Referenciada (FK) | ❌ Nenhuma | ✅ Nenhum |
| `Resultado.cs` | Referenciada | ❌ Nenhuma | ✅ Nenhum |
| `Certificado.cs` | ✅ NOVA ENTIDADE | ✅ Criar | ✅ Baixo |

**Análise:**
- Novo arquivo, sem quebrar existentes
- Seguir padrão de Resultado.cs
- Propriedades simples (string, DateTime, FK)

---

#### 2. Repositorio (Data Access)

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| `BaseRepositorio.cs` | Reutilizada | ❌ Nenhuma | ✅ Nenhum |
| `IResultadoRepositorio.cs` | Referenciada | ❌ Nenhuma | ✅ Nenhum |
| `ICertificadoRepositorio.cs` | ✅ NOVA INTERFACE | ✅ Criar | ✅ Baixo |
| `CertificadoRepositorio.cs` | ✅ NOVA IMPL | ✅ Criar | ✅ Baixo |
| `FluenciaContexto.cs` | Modificada | ✅ Adicionar DbSet | ⚠️ Médio |

**Análise:**
- ICertificadoRepositorio: padrão simples (CRUD + custom methods)
- CertificadoRepositorio: herda de BaseRepositorio (reutiliza BuscarPorId, Adicionar, etc)
- FluenciaContexto: apenas adicionar `DbSet<Certificado>` (safe, já feito para Resultado)

**Risco:** DbSet pode causar migration issues se não feito corretamente

---

#### 3. Servicos (Business Logic)

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| `ResultadoService.cs` | Modificada | ✅ Adicionar call a CertificadoService | ⚠️ Médio |
| `CertificadoService.cs` | ✅ NOVA | ✅ Criar | ✅ Baixo |
| `PDFService.cs` | ✅ NOVA | ✅ Criar | ⚠️ Médio |

**Análise:**
- ResultadoService: adicionar `if (acertos >= 80) await _certificadoService.GerarCertificado(...)`
  - **Risco:** Se erro no GerarCertificado, pode quebrar fluxo de Resultado?
  - **Mitigação:** Try/catch, log de erro, não bloqueia resultado

- CertificadoService: lógica simples (detectar existente, gerar código, chamar PDF)
  - **Risco:** Baixo, lógica isolada

- PDFService: **NOVO**, gera PDF com iTextSharp
  - **Risco:** Médio (dependency nova, complexidade de formatação)
  - **Mitigação:** Testar com múltiplos layouts, validar PDF output

---

#### 4. Api (Controllers)

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| `ResultadoController.cs` | Referenciada | ❌ Nenhuma | ✅ Nenhum |
| `CertificadoController.cs` | ✅ NOVA | ✅ Criar | ✅ Baixo |

**Análise:**
- CertificadoController: 4-5 endpoints (ListarMeus, ObterPorId, Baixar PDF, Reemitir)
- Padrão seguir ResultadoController (autorização, validação, error handling)

---

#### 5. Database (SQL Server)

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| Tabela `Certificados` | ✅ NOVA | ✅ CREATE TABLE | ⚠️ Médio |
| Índices | - | ✅ Adicionar UK (AlunoId, Nivel) | ✅ Baixo |
| Stored Procedures | - | ❌ Nenhuma | ✅ Nenhum |

**Análise:**
- Nova tabela: schema bem definido
- Restrição UNIQUE (AlunoId, Nivel) garante um certificado por nível
- Migration: Entity Framework gerará, testado antes de deploy

---

### FRONTEND (React)

#### 1. Services

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| `certificado.js` | ✅ NOVO | ✅ Criar | ✅ Baixo |
| `resultado.js` | Referenciada | ❌ Nenhuma | ✅ Nenhum |

**Análise:**
- certificado.js: 4-5 funções (obterMeus, obterPorId, baixarPDF, reemitir)
- Padrão Axios + try/catch (como resultado.js)

---

#### 2. Componentes

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| `MeusCertificados.jsx` | ✅ NOVA | ✅ Criar | ✅ Baixo |
| `MeusCertificados.module.css` | ✅ NOVA | ✅ Criar | ✅ Baixo |
| `App.jsx` | Modificada | ✅ Adicionar rota | ✅ Baixo |

**Análise:**
- MeusCertificados: padrão useState/useEffect (como Historico.jsx)
- CSS Modules: seguir paleta Fluência (vinho, bege)
- App.jsx: apenas adicionar Route (safe)

---

#### 3. PDF Viewer (Opcional)

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| PDF Library | ✅ NOVO | ✅ npm install | ⚠️ Médio |
| Componente PDFViewer | ✅ NOVO | ✅ Criar (opcional) | ✅ Baixo |

**Análise:**
- PDF Library: 2 opções
  1. **pdfjs-dist** (Mozilla's PDF.js) - lightweight, open-source
  2. **react-pdf** (wrapper de pdfjs) - easier to use, mais overhead

- **Recomendação:** pdfjs-dist (controle total)

---

## 🔗 Dependências

### Externas Novas

```
❌ NOVAS DEPENDÊNCIAS:

Backend:
  - iTextSharp (ou SimilarPDF, SelectPdf)
  - Versão: >= 5.5 (compatible com .NET 6.0)

Frontend:
  - pdfjs-dist
  - Versão: ^3.x (latest stable)
```

### Internas Existentes

```
✅ REUTILIZADAS:

Backend:
  - Entity Framework Core (já usado)
  - Dependency Injection (configurado)
  - ASP.NET Core (base)

Frontend:
  - React, Vite, Axios
  - CSS Modules
```

---

## ⚠️ Riscos Identificados

### Risco 1: PDF Generation Performance

**Problema:** Gerar PDF grande pode causar delay notável

**Probabilidade:** Média  
**Impacto:** Médio (timeout na prova)  
**Severidade:** ⚠️ Médio

**Mitigação:**
- Gerar PDF asincronamente (background job no futuro)
- MVP: Síncrono, mas com timeout de 5 segundos
- Cache PDF gerado

---

### Risco 2: Falha em CertificadoService Quebra Resultado

**Problema:** Se GerarCertificado falhar, ResultadoService pode falhar

**Probabilidade:** Baixa  
**Impacto:** Alto (aluno perde resultado!)  
**Severidade:** 🔴 Alto

**Mitigação:**
- Try/catch em ResultadoService.ProcessarResultado()
- Log de erro
- Não bloquear salvar Resultado
- Alerta admin se GerarCertificado falhar
- Reprocessar certificado manualmente depois

---

### Risco 3: Código Único Duplicado

**Problema:** Se 2 certificados tentam gerar ao mesmo tempo, código pode duplicar

**Probabilidade:** Baixa  
**Impacto:** Médio (certificados inválidos)  
**Severidade:** ⚠️ Médio

**Mitigação:**
- DB restrição: UNIQUE (AlunoId, Nivel)
- Try/catch em duplicação
- Teste de concorrência

---

### Risco 4: Performance - Listar 1000+ Certificados

**Problema:** Se admin tenta listar todos certificados, pode ser lento

**Probabilidade:** Baixa (MVP: apenas aluno acessa)  
**Impacto:** Baixo (MVP não tem admin view)  
**Severidade:** ✅ Baixo (Futuro)

**Mitigação:**
- Paginação em endpoints
- Índices no DB
- Future: dashboard admin com cache

---

## 🎯 Decisões Técnicas

### D1: Qual PDF Library?

**Opções:**
1. **iTextSharp** (C#) - controlado, profissional, pago (license)
2. **SelectPdf** (C#) - mais features, pago
3. **QuestPDF** (C#) - novo, open-source, moderno

**Recomendação:** ✅ **iTextSharp**
- Mais usado, estável
- Excelente documentação
- Community suporta
- License gratuita para open-source

---

### D2: PDF Síncrono ou Assincrono?

**Opções:**
1. **Síncrono** - Gera na hora (200ms), bloqueia request
2. **Assincrono** - Queue (5s delay), não bloqueia

**Recomendação:** ✅ **Síncrono (MVP)**
- Simples
- Usuário vê certificado na hora
- Future: background jobs se necessário

---

### D3: Visualizar PDF - Browser ou Download?

**Opções:**
1. **Browser (viewer)** - Abre inline com PDF.js
2. **Download** - Faz download do arquivo
3. **Ambos** - Oferece opção ao usuário

**Recomendação:** ✅ **Ambos**
- Visualizar: pdfjs-dist (viewer profissional)
- Baixar: HTTP download direto
- UX melhor, dá controle ao usuário

---

## 📊 Tabela de Componentes Afetados

| Componente | Novo/Mod | Arquivo | Complexidade | Risco |
|-----------|----------|---------|--------------|-------|
| Certificado (Entidade) | NOVO | `Certificado.cs` | ✅ Baixa | ✅ Baixo |
| CertificadoRepositorio | NOVO | `CertificadoRepositorio.cs` | ✅ Baixa | ✅ Baixo |
| CertificadoService | NOVO | `CertificadoService.cs` | ⚠️ Média | ⚠️ Médio |
| PDFService | NOVO | `PDFService.cs` | ⚠️ Média | ⚠️ Médio |
| CertificadoController | NOVO | `CertificadoController.cs` | ✅ Baixa | ✅ Baixo |
| ResultadoService | MOD | `ResultadoService.cs` | ✅ Baixa | ⚠️ Médio |
| FluenciaContexto | MOD | `FluenciaContexto.cs` | ✅ Baixa | ✅ Baixo |
| MeusCertificados | NOVO | `MeusCertificados.jsx` | ✅ Baixa | ✅ Baixo |
| certificado.js | NOVO | `certificado.js` | ✅ Baixa | ✅ Baixo |
| App.jsx | MOD | `App.jsx` | ✅ Baixa | ✅ Baixo |

**Resumo:**
- 🟢 Baixo risco: 7 componentes
- 🟡 Médio risco: 3 componentes (CertificadoService, PDFService, ResultadoService)
- 🔴 Alto risco: 0 componentes

---

## 🔄 Fluxo de Impacto

```
Aluno faz prova B1
         ↓
ResultadoService.ProcessarResultado() [MODIFICADA]
         ↓
   if (acertos >= 80%)
         ↓
CertificadoService.GerarCertificado() [NOVA]
         ↓
   Verificar se existe (by alunoId, nivel)
         ↓
   if (não existe)
         ↓
   CertificadoRepositorio.Adicionar() [NOVA]
   PDFService.GerarPDF() [NOVA]
         ↓
Certificado salvo + PDF gerado
         ↓
Aluno notificado (UI)
         ↓
Aluno acessa "Meus Certificados" [NOVO]
         ↓
MeusCertificados.jsx carrega via certificado.js [NOVO]
         ↓
Lista exibida com botões [Visualizar] [Baixar] [Reemitir]
```

---

## ✅ Checklist Etapa 5

- [x] Matriz de impacto por componente
- [x] Componentes afetados mapeados
- [x] Dependências listadas
- [x] 4 riscos identificados com mitigações
- [x] 3 decisões técnicas com recomendações
- [x] Tabela de complexidade/risco
- [x] Fluxo de impacto visual

---

**Documento:** `05-analise-de-impacto.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 5)

**Próximo:** Etapa 6 (Plano - Tech Lead)

