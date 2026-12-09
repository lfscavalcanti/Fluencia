# FL-002: Critérios de Aceite - Certificado de Conclusão de Nível

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 3 - PO)

---

## 🎯 Objetivo

Decompor história rica em **15+ Critérios de Aceite (CAs)** verificáveis no formato **Dado/Quando/Então**.

Cada CA deve ser testável sem ambiguidade.

---

## ✅ Critérios de Aceite

### CA-001: Detectar Elegibilidade para Certificado

```
DADO: Aluno completou prova final de nível B1
E: Aluno acertou 80% das questões

QUANDO: Sistema processa resultado

ENTÃO: Sistema deve identificar que "Nível B1 Concluído"
E: Sistema deve marcar aluno como elegível para certificado B1
E: Sistema não deve marcar como elegível se acertos < 80%
```

**Teste:**
```
Resultado 1: 80 acertos em 100 → Elegível ✅
Resultado 2: 79 acertos em 100 → Não elegível ❌
Resultado 3: 100 acertos em 100 → Elegível ✅
```

---

### CA-002: Criar Certificado Automaticamente

```
DADO: Aluno é elegível para certificado B1 (80%+)
E: Nenhum certificado B1 anterior existe para este aluno

QUANDO: Sistema processa resultado

ENTÃO: Sistema deve criar novo certificado B1 automaticamente
E: Certificado deve ter status "aprovado"
E: Certificado deve receber código único (FL-YYYY-NN-XXXXX)
E: Certificado deve registrar dataConclusao = dataResultado
E: Sistema não deve exigir aprovação humana
```

**Teste:**
```
Resultado: João passa B1 (80%)
Esperado: Certificado João-B1 criado com código FL-2026-B1-00001
```

---

### CA-003: Reutilizar Certificado se Já Existe

```
DADO: Aluno já possui certificado B1 (emitido em 05/01)
E: Aluno faz prova B1 novamente
E: Aluno acerta 85%

QUANDO: Sistema processa novo resultado

ENTÃO: Sistema deve NOT criar novo certificado
E: Sistema deve reutilizar certificado B1 anterior
E: Certificado deve manter dataConclusao original (05/01)
E: Certificado pode oferecer "Reemitir" para novo PDF
```

**Teste:**
```
Situação: João fez B1 em 05/01 (passou, cert criado)
         João faz B1 em 10/01 (passou novamente)
Esperado: Um único certificado B1 (data 05/01)
         PDF pode ser gerado múltiplas vezes (reemissão)
```

---

### CA-004: Gerar Código Único Rastreável

```
DADO: Sistema está gerando novo certificado B1

QUANDO: Certificado é criado

ENTÃO: Sistema deve gerar código único no formato: FL-YYYY-NN-XXXXX
E: YYYY = ano atual (2026)
E: NN = nível (B1)
E: XXXXX = sequencial (00001, 00002, ...)
E: Código deve ser único (não pode repetir)
E: Código não muda se certificado é reemitido
```

**Teste:**
```
Certificado 1: FL-2026-A1-00001
Certificado 2: FL-2026-A1-00002
Certificado 3: FL-2026-B1-00001
Certificado 4 (reemissão do 1): FL-2026-A1-00001 (mesmo código)
```

---

### CA-005: Listar Certificados do Aluno

```
DADO: Aluno tem 3 certificados (A1, A2, B1)

QUANDO: Aluno acessa "Meus Certificados"

ENTÃO: Sistema deve exibir lista com 3 certificados
E: Cada certificado deve mostrar: Nível, Data Conclusão
E: Cada certificado deve ter botões: [Visualizar] [Baixar] [Compartilhar]
E: Certificados devem estar ordenados por nível (A1 → C2)
E: Se aluno não tem certificados: exibir "Nenhum certificado"
```

**Teste:**
```
Aluno João com 3 certs:
  ✅ A1 - 05/01/2026
  ✅ A2 - 08/01/2026
  ✅ B1 - 10/01/2026
Esperado: Listagem com 3 cards, ordem A1, A2, B1
```

---

### CA-006: Visualizar Certificado em PDF

```
DADO: Aluno tem certificado B1
E: Aluno clica "Visualizar"

QUANDO: Sistema processa requisição

ENTÃO: Sistema deve abrir PDF do certificado em viewer
E: PDF deve exibir design profissional (logo, cores)
E: PDF deve incluir: Nome, Nível, Data, Código Único
E: PDF deve ser legível em desktop e mobile
E: PDF não deve exigir download (viewer inline)
```

**Teste:**
```
Ação: Clique em [Visualizar] do cert B1
Esperado: PDF abre em nova aba/modal com viewer
         Pode ver PDF inline (Print, zoom, scroll)
```

---

### CA-007: Baixar Certificado em PDF

```
DADO: Aluno tem certificado B1
E: Aluno clica "Baixar PDF"

QUANDO: Sistema processa download

ENTÃO: Sistema deve fazer download do arquivo PDF
E: Arquivo deve ser nomeado: "Certificado-B1-{alunoId}.pdf"
E: PDF deve ter mesmos dados que versão visualizada
E: Download deve funcionar em desktop e mobile
E: Arquivo deve estar completo (não corrompido)
```

**Teste:**
```
Ação: Clique em [Baixar PDF] do cert B1
Esperado: Arquivo "Certificado-B1-123.pdf" baixa com sucesso
         Tamanho ~200 KB
         Pode ser aberto localmente
```

---

### CA-008: Reemitir Certificado (Novo PDF)

```
DADO: Aluno tem certificado B1 de 05/01
E: Aluno clica "Reemitir"

QUANDO: Sistema processa reemissão

ENTÃO: Sistema deve gerar novo PDF
E: Novo PDF deve ter mesmo código único (FL-2026-B1-00001)
E: Novo PDF deve ter mesma data de conclusão (05/01)
E: Novo PDF deve ter novo timestamp de assinatura (hora atual)
E: Aluno deve poder baixar novo PDF imediatamente
E: Número de PDFs gerados não deve afetar certificado
```

**Teste:**
```
Situação: Certificado B1 criado em 05/01 às 14:30
         Reemitido em 15/01 às 10:00
Esperado: Código: FL-2026-B1-00001 (mesmo)
         Data conclusão: 05/01 (mesma)
         Timestamp assinatura: 15/01 10:00 (novo)
```

---

### CA-009: Incluir Dados Corretos no Certificado

```
DADO: Aluno "João Silva" passou em B1 em 10/01/2026

QUANDO: Certificado é gerado

ENTÃO: PDF deve incluir:
  - Nome: "JOÃO SILVA" (do aluno)
  - Nível: "B1" (nível CEFR)
  - Data Conclusão: "10 de Dezembro de 2026"
  - Código: "FL-2026-B1-XXXXX" (único)
  - Hora Assinatura: "10/01/2026 às HH:MM:SS"
E: Nenhum dado deve estar em branco ou "N/A"
E: Dados devem ser formatados em pt-BR (português Brasil)
```

**Teste:**
```
Certificado João:
  Esperado: "JOÃO SILVA"
  Esperado: "NÍVEL B1"
  Esperado: "10 de Dezembro de 2026"
  Esperado: "FL-2026-B1-00042"
```

---

### CA-010: Design Profissional do Certificado

```
DADO: Certificado está sendo gerado

QUANDO: PDF é criado

ENTÃO: PDF deve incluir elementos de design:
  - Logo Art Manha (topo)
  - Título "Certificado de Conclusão"
  - Fundo com paleta Fluência (vinho #581c2b, bege #ede3d8)
  - Nível em destaque (box/badge)
  - Texto formatado (títulos em maior)
  - Rodapé com informações (Data, Código, Plataforma)
E: Design deve ser compatível com impressão
E: Design deve ser responsivo (desktop/mobile)
E: Cores devem estar corretas (não desbotadas)
```

**Teste:**
```
PDF aberto:
  ✅ Logo visível no topo
  ✅ Cores Art Manha (vinho escuro)
  ✅ Nível em destaque (B1 em box)
  ✅ Texto legível (fonte >= 12px)
  ✅ Pode imprimir sem problema
```

---

### CA-011: Um Certificado por Nível (Restrição)

```
DADO: Aluno João tentou A1 três vezes:
  - Prova 1: Falhou (60%)
  - Prova 2: Passou (82%) → Certificado A1 criado
  - Prova 3: Passou (85%)

QUANDO: Sistema processa terceira prova

ENTÃO: Sistema deve NOT criar novo certificado
E: Sistema deve reutilizar certificado A1 anterior
E: Restrição deve ser baseada em (alunoId, nivel)
E: Nenhuma duplicação deve ocorrer
```

**Teste:**
```
Banco de dados:
  Esperado: 1 certificado de João para A1
  Não esperado: 2 certificados de João para A1
```

---

### CA-012: Notificar Aluno de Novo Certificado

```
DADO: Aluno acertou 80%+ em prova B1
E: Certificado foi criado

QUANDO: Aluno termina prova

ENTÃO: Sistema deve exibir mensagem de sucesso
E: Mensagem deve incluir: "Parabéns! Seu certificado está pronto"
E: Mensagem deve oferecer link direto para "Visualizar Certificado"
E: Aluno deve receber notificação (ou dashboard update)
```

**Teste:**
```
Fluxo prova:
  Aluno termina prova B1 (80%+)
  → "✅ Parabéns! Seu certificado B1 está pronto [Visualizar]"
```

---

### CA-013: Certificado não Revoga Automaticamente

```
DADO: Aluno tem certificado B1 (emitido 10/01)
E: Nenhuma ação de revogação foi feita

QUANDO: Semanas passam (aluno continua ativo)

ENTÃO: Certificado deve permanecer válido
E: Certificado não deve expirar
E: Aluno deve poder acessar certificado anytime
E: Certificado não deve ser revogado automaticamente
```

**Teste:**
```
Certificado B1 João (10/01/2026):
  10/02/2026: Válido ✅
  10/03/2026: Válido ✅
  10/01/2027: Válido ✅ (após 1 ano)
```

---

### CA-014: Error Case - Sem Acesso se Não Autenticado

```
DADO: Usuário não autenticado (logout)

QUANDO: Usuário tenta acessar /certificados

ENTÃO: Sistema deve redirecionar para login
E: Certificados não devem ser acessíveis
E: Mensagem: "Você precisa fazer login"
```

**Teste:**
```
URL direto: https://fluencia.com/certificados
Resultado: Redireciona para login
Sem auth token: 401 Unauthorized
```

---

### CA-015: Error Case - Aluno Não Pode Ver Cert de Outro

```
DADO: Aluno João logado
E: Aluno Maria tem certificado B1

QUANDO: João tenta acessar /certificados/maria

QUANDO: João tenta acessar API /api/certificado/maria

ENTÃO: Sistema deve retornar 403 Forbidden
E: João não deve ver certificado de Maria
E: Autorização deve ser verificada (alunoId da sessão)
E: Log de tentativa deve ser registrado (security)
```

**Teste:**
```
GET /api/certificado/maria
Auth: token de João
Resposta: 403 Forbidden
```

---

### CA-016: Dados de Certificado Persistem Corretamente

```
DADO: Certificado B1 foi criado para João

QUANDO: Aluno faz logout e login novamente

ENTÃO: Certificado deve estar acessível
E: Dados devem estar intactos (nome, nível, código, data)
E: PDF deve poder ser baixado novamente
E: Nenhum dado deve ser perdido
```

**Teste:**
```
1. João cria cert B1
2. João logout
3. João login novamente
4. Acessa "Meus Certificados"
5. Esperado: Certificado B1 lá (dados intactos)
```

---

### CA-017: Integração com FL-001 (Histórico)

```
DADO: Aluno tem certificado B1 e histórico de tentativas

QUANDO: Aluno acessa Histórico (FL-001) e vê resultado B1 (80%+)

ENTÃO: Sistema deve indicar: "✅ Certificado Disponível"
E: Link ou botão deve levar a "Meus Certificados"
E: Histórico e Certificado devem estar sincronizados
```

**Teste:**
```
Histórico FL-001:
  Tentativa 2: B1 - 80% de acertos
  → Exibir "✅ Certificado B1 disponível [Ver]"

Clique em [Ver]:
  → Vai para Meus Certificados
  → Exibe Certificado B1
```

---

### CA-018: Performance - Listar Certificados < 1 segundo

```
DADO: Aluno tem 6 certificados (todos os níveis)

QUANDO: Aluno acessa "Meus Certificados"

ENTÃO: Página deve carregar em < 1 segundo
E: Sem delay notável
E: Lista deve ser responsiva (scroll suave)
```

**Teste:**
```
Performance: 
  GET /api/certificado/meus → < 500ms
  Renderização: < 300ms
  Total: < 1s
```

---

## 📊 Resumo de CAs

| CA | Título | Prioridade | Área |
|----|--------|-----------|------|
| CA-001 | Detectar elegibilidade | P0 | Backend |
| CA-002 | Criar automático | P0 | Backend |
| CA-003 | Reutilizar se existe | P0 | Backend |
| CA-004 | Código único | P1 | Backend |
| CA-005 | Listar certificados | P0 | Frontend |
| CA-006 | Visualizar PDF | P0 | Frontend |
| CA-007 | Baixar PDF | P0 | Frontend |
| CA-008 | Reemitir certificado | P1 | Frontend |
| CA-009 | Dados corretos | P0 | PDF |
| CA-010 | Design profissional | P0 | PDF |
| CA-011 | Um por nível | P0 | Backend |
| CA-012 | Notificação | P1 | UX |
| CA-013 | Não revoga auto | P1 | Backend |
| CA-014 | Sem auth | P0 | Segurança |
| CA-015 | Isolamento de dados | P0 | Segurança |
| CA-016 | Persistência | P0 | Backend |
| CA-017 | Integração FL-001 | P1 | Integração |
| CA-018 | Performance | P1 | Performance |

---

## ✅ Checklist Etapa 3

- [x] 18 Critérios de Aceite mapeados
- [x] Formato Dado/Quando/Então
- [x] Teste para cada CA
- [x] Cobertura: Fluxos, dados, error cases, integração
- [x] Prioridades definidas (P0, P1)
- [x] Áreas mapeadas (Backend, Frontend, PDF, Segurança)

---

**Documento:** `03-criterios-de-aceite.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 3)

**Autor:** PO (Kiro)  
**Próximo:** Etapa 4 (Exploração Repositório - Tech Lead)

