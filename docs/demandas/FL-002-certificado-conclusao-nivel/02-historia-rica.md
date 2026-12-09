# FL-002: História Rica - Certificado de Conclusão de Nível

**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 2 - PO)

---

## 🎯 Objetivo

Detalhar FL-002 em forma de **história rica** com **regras confirmadas**, **fluxos claros** e **dúvidas abertas** resolvidas pelas decisões do PM.

---

## 📖 História Principal

### Narrativa

> **Como** aluno que completou um nível de inglês,  
> **Eu quero** ter um certificado digital que prove meu aprendizado,  
> **Para que** eu possa compartilhar meu progresso com terceiros (empregadores, amigos, etc).

---

## ✅ Decisões Confirmadas

### D1: Certificados por Nível
```
DECISÃO: Um certificado por nível (não múltiplos)

Regra: 
  - Primeira vez aluno completa nível B1 → Certificado B1 gerado
  - Se aluno faz B1 novamente e passa → Reutiliza certificado anterior
  - Se aluno quer nova versão → Pode clicar "Reemitir" (mesmo PDF)

Implementação:
  - Tabela certificado tem (alunoId, nivel, dataEmissao) UNIQUE
  - Se já existe: retorna o anterior
  - Se não existe: cria novo
```

### D2: Geração Automática
```
DECISÃO: Certificado gerado automaticamente (sem aprovação)

Regra:
  - Aluno faz prova final do nível
  - Se acertos >= 80% → Certificado criado na hora
  - Sistema notifica: "Parabéns! Seu certificado está pronto"
  - Aluno vê opção para visualizar/baixar

Implementação:
  - Trigger: ResultadoService detecta 80%+
  - Ação: CertificadoService.GerarCertificado() chamado
  - Sem filas, sem aprovação manual
```

### D3: Design Profissional
```
DECISÃO: Certificado com design profissional (logo, cores, formatação)

Componentes:
  - Logo Art Manha / Fluência (topo)
  - Título: "Certificado de Conclusão"
  - Dados: "Certificamos que [NOME]"
  - Nível: Exibido em destaque (A1-C2)
  - Data: Formatada (pt-BR)
  - Código único: FL-2026-B1-XXXXX (rastreável)
  - Assinatura digital: Rodapé com data/hora
  - Cores: Paleta Art Manha (vinho #581c2b, bege)
```

---

## 🔄 Fluxos Detalhados

### Fluxo 1: Conclusão de Nível → Certificado Gerado

```
ATOR: Aluno
PRÉ-CONDIÇÃO: Aluno fez prova final de nível B1

FLUXO PRINCIPAL:
1. Aluno acerta 80%+ em prova B1
2. Sistema processa resultado
3. Sistema detecta: "Nível B1 Concluído!"
4. Sistema checa: "Existe certificado B1 para este aluno?"
5. SIM → Reutiliza (pula para passo 7)
6. NÃO → Cria novo certificado (gera PDF, salva DB)
7. Sistema exibe: "✅ Certificado B1 gerado com sucesso"
8. Oferece: [Visualizar] [Baixar] [Compartilhar]

PÓS-CONDIÇÃO: Certificado salvo, PDF gerado, aluno notificado
```

### Fluxo 2: Aluno Visualiza Certificados

```
ATOR: Aluno
PRÉ-CONDIÇÃO: Aluno logado, pelo menos 1 certificado

FLUXO PRINCIPAL:
1. Aluno clica "Meus Certificados" (novo menu)
2. Sistema carrega: lista de certificados por nível
3. Sistema exibe:
   ✅ Nível A1 - Concluído em 05/01/2026
      [Visualizar PDF] [Baixar] [Compartilhar]
   
   ✅ Nível B1 - Concluído em 10/01/2026
      [Visualizar PDF] [Baixar] [Compartilhar]
   
   ⏳ Nível A2 - Em Progresso (65%)
      (sem certificado)

4. Se clica "Visualizar PDF" → Abre certificado em PDF viewer
5. Se clica "Baixar" → Faz download (certificado.pdf)
6. Se clica "Compartilhar" → Oferece opções (LinkedIn, email, etc)

PÓS-CONDIÇÃO: Aluno vê seus certificados
```

### Fluxo 3: Reemitir Certificado

```
ATOR: Aluno
PRÉ-CONDIÇÃO: Aluno já tem certificado B1

FLUXO PRINCIPAL:
1. Aluno clica "Reemitir" no certificado existente
2. Sistema verifica: "Este certificado já existe"
3. Sistema gera novo PDF com mesmos dados
4. Sistema oferece: [Visualizar] [Baixar] [Compartilhar]

PÓS-CONDIÇÃO: Novo PDF gerado (timestamp atualizado)
NOTA: Código único do certificado permanece o mesmo
```

---

## 📋 Regras de Negócio Confirmadas

### Regra 1: Elegibilidade para Certificado

```
Critério: Certificado emitido se:
  - Aluno acertou >= 80% em prova do nível
  - Aluno completou todas as questões
  - Resultado registrado com sucesso

Exceção: Se aluno fez nível 2x:
  - Primeira vez: Novo certificado
  - Segunda vez: Reutiliza certificado anterior
  - Aluno pode clicar "Reemitir" para novo PDF
```

### Regra 2: Um Certificado por Nível

```
Restrição:
  - Por aluno, existe MÁXIMO 1 certificado por nível (A1-C2)
  - Chave única: (alunoId, nivel)
  - Se já existe: retorna o anterior
  - Se não existe: cria novo

Exemplo:
  Aluno João:
    - Certificado A1 emitido em 05/01
    - Se João faz A1 novamente em 10/01 → Reutiliza certificado de 05/01
    - Pode clicar "Reemitir" → Novo PDF, mesma data de 05/01
```

### Regra 3: Código Único Rastreável

```
Formato: FL-YYYY-NN-XXXXX
  - FL: Prefixo (Fluência)
  - YYYY: Ano (2026)
  - NN: Nível (A1, A2, B1, etc)
  - XXXXX: Sequencial (00001, 00002, ...)

Exemplo: FL-2026-B1-00042

Propriedades:
  - Único por certificado
  - Não muda se reemite
  - Permite rastreamento (audit trail)
```

### Regra 4: Validação de Certificado

```
Alguém (terceiro) quer verificar se certificado é legítimo?

Futuro: Sistema ofereceria endpoint para validação:
  GET /api/certificado/validar/FL-2026-B1-00042
  → { "valido": true, "aluno": "João", "nivel": "B1", "data": "10/01/2026" }

MVP: Sem validação pública (apenas visual)
```

### Regra 5: Retenção e Privacidade

```
Aluno pode:
  - Visualizar qualquer momento
  - Baixar/Compartilhar
  - Solicitar exclusão (LGPD)

Sistema:
  - Mantém certificado enquanto aluno ativo
  - Se aluno deleta conta → Certificados também deletados
```

---

## 🎨 Dados do Certificado (PDF)

### Campos Obrigatórios

```
Layout do Certificado PDF:

┌─────────────────────────────────────────────────────┐
│                                                     │
│           [LOGO ART MANHA - TOPO]                   │
│                                                     │
│        ✦ Certificado de Conclusão ✦                 │
│                                                     │
│  Certificamos que                                   │
│                                                     │
│  ══════════════════════════════════════             │
│  JOÃO SILVA DOS SANTOS                              │
│  ══════════════════════════════════════             │
│                                                     │
│  Completou com sucesso o nível de inglês           │
│                                                     │
│           ╔═════════════╗                           │
│           ║   NÍVEL B1  ║                           │
│           ╚═════════════╝                           │
│                                                     │
│  De acordo com o quadro europeu de referência      │
│  para as línguas (CEFR)                            │
│                                                     │
│  Data de Conclusão: 10 de Dezembro de 2026          │
│                                                     │
│  Código: FL-2026-B1-00042                          │
│                                                     │
│  ───────────────────────────────────────           │
│  Assinado digitalmente em 10/01/2026 às 14:30     │
│  Sistema Fluência - Art Manha Escola de Idiomas   │
│                                                     │
│           [FUNDO COM PALETA ART MANHA]             │
│           [CORES: VINHO #581c2b, BEGE #ede3d8]    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Dados Inclusos

| Campo | Fonte | Descrição |
|-------|-------|-----------|
| `Nome Aluno` | `aluno.nome` | Do cadastro |
| `Nível CEFR` | `certificado.nivel` | A1-C2 |
| `Data Conclusão` | `certificado.dataConclusao` | Quando passou 80% |
| `Código Único` | `certificado.codigoUnico` | FL-YYYY-NN-XXXXX |
| `Data Emissão` | `certificado.dataEmissao` | Quando PDF gerado |
| `Hora Assinatura` | `certificado.timestampAssinatura` | Hora exata |

---

## 📱 UX/UI - Dashboard Aluno

### Nova Seção: "Meus Certificados"

```
┌─────────────────────────────────────────────────┐
│ Dashboard do Aluno                              │
├─────────────────────────────────────────────────┤
│                                                 │
│ [Fazer Prova] [Meu Resultado] [Histórico]      │
│ [>>> Meus Certificados <<<]  ← NOVA SEÇÃO     │
│                                                 │
│ ═══════════════════════════════════════════════ │
│                                                 │
│ Seus Certificados (3 de 6 níveis completados)   │
│                                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │ ✅ Nível A1                                 │ │
│ │    Concluído em: 05 de Dezembro de 2026      │ │
│ │                                              │ │
│ │    [Visualizar] [Baixar PDF] [Compartilhar] │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │ ✅ Nível A2                                 │ │
│ │    Concluído em: 08 de Dezembro de 2026      │ │
│ │                                              │ │
│ │    [Visualizar] [Baixar PDF] [Compartilhar] │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │ ✅ Nível B1                                 │ │
│ │    Concluído em: 10 de Dezembro de 2026      │ │
│ │                                              │ │
│ │    [Visualizar] [Baixar PDF] [Compartilhar] │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ ⏳ Níveis Restantes:                            │
│    B2 (68% concluído)                           │
│    C1 (Não iniciado)                            │
│    C2 (Não iniciado)                            │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 🏗️ Componentes de Sistema

### Backend (Novo)

```
Entidade Certificado:
  - id (GUID)
  - alunoId (FK → Aluno)
  - nivel (A1-C2)
  - dataConclusao
  - dataEmissao
  - codigoUnico (FL-YYYY-NN-XXXXX)
  - statusAprovacao (aprovado/pendente - sempre "aprovado" MVP)
  - pdfUrl (caminho arquivo PDF)
  - timestampAssinatura
  - dataAtualizacao

Endpoints:
  GET /api/certificado/meus          → Lista certificados do aluno
  GET /api/certificado/{id}          → Detalhe certificado
  POST /api/certificado/gerar        → Trigger geração (interno)
  GET /api/certificado/{id}/pdf      → Download PDF
  DELETE /api/certificado/{id}       → Aluno deleta (raro)

Services:
  CertificadoService.GerarCertificado(alunoId, nivel)
  CertificadoService.VisualizarMeus(alunoId)
  CertificadoService.DescarregarPDF(certificadoId)
  
PDFService (novo):
  PDFService.GerarCertificadoPDF(dados) → Retorna stream PDF
```

### Frontend (Novo)

```
Componente: PaginaMeusCertificados
  - Estados: certificados[], carregando, erro
  - useEffect: Carregar certificados ao montar
  - Renderizar: Lista de certificados com botões
  - Padrão: CSS Modules, Axios

Service: certificado.js
  - obterMeusCertificados(alunoId)
  - obterCertificado(certificadoId)
  - baixarCertificadoPDF(certificadoId)
  - deletarCertificado(certificadoId)
  - compartilharCertificado(certificadoId, plataforma)
```

---

## 🔄 Fluxo Integrado com FL-001

### Como FL-002 se conecta a FL-001?

```
FL-001 (Histórico):
  - Aluno vê todas suas tentativas
  - Vê níveis atingidos
  - Vê comparação entre tentativas

FL-002 (Certificado):
  - Detecta quando 80%+ atingido
  - Gera certificado automático
  - Oferece download/compartilhamento

Integração:
  1. Aluno termina prova B1 (80%+)
  2. Sistema gera Resultado (FL-001)
  3. Sistema detecta elegibilidade
  4. Sistema gera Certificado (FL-002)
  5. Aluno notificado: "Parabéns! Novo certificado!"
  6. Aluno pode ir a "Meus Certificados" e visualizar
```

---

## ⚠️ Dúvidas Abertas Resolvidas

### Q: E se aluno fez B1 e ficou em 79%? Recebe certificado?
**R:** Não. Regra é >= 80%. Se 79%, não elegível, sem certificado.

### Q: Aluno pode deletar seu certificado?
**R:** Sim, mas raro. Se deleta, pode clicar "Reemitir" para gerar novamente (mesmo código).

### Q: Certificado expira?
**R:** Não. CEFR é permanente. Certificado válido eternamente.

### Q: Certificado serve para validação de terceiros?
**R:** MVP: Não (apenas visual). Futuro: Sistema ofereceria validação via código único.

### Q: Aluno pode compartilhar certificado no LinkedIn?
**R:** Futuro: Sim (integração LinkedIn). MVP: Manual (download + upload).

---

## 📊 Resumo da História Rica

### Componentes Confirmados

| Item | Status | Descrição |
|------|--------|-----------|
| **Trigger** | ✅ Confirmado | 80%+ em prova final |
| **Geração** | ✅ Automática | Sem aprovação |
| **Dados** | ✅ Mapeado | 7 campos principais |
| **Design** | ✅ Profissional | Logo, cores, formatação |
| **Regra Certificado** | ✅ Um por nível | Reutiliza se repetir |
| **Código Único** | ✅ Rastreável | FL-YYYY-NN-XXXXX |
| **UX** | ✅ Mapeado | Nova seção dashboard |

### Próximas Ações (Etapa 3)

- ✅ Converter história em **15 Critérios de Aceite (CAs)**
- ✅ Formato: Dado/Quando/Então
- ✅ Cobertura: Fluxos, dados, error cases, edge cases

---

## ✅ Checklist Etapa 2

- [x] História rica formatada
- [x] Decisões confirmadas integradas
- [x] 3 fluxos detalhados
- [x] 5 regras de negócio
- [x] Dados mapeados
- [x] UX/UI proposta
- [x] Componentes identificados
- [x] Integração com FL-001
- [x] Dúvidas resolvidas

---

**Documento:** `02-historia-rica.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ COMPLETO (Etapa 2)

**Autor:** PO (Kiro)  
**Próximo:** Etapa 3 (Critérios de Aceite - PO)

