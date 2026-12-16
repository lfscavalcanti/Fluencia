# FL-004: Critérios de Aceite - Identidade & Fluxo

---

## Critérios de Aceite (22 CAs)

### FLUXO DE NÍVEIS (8 CAs)

**CA-04-001: Prova Diagnóstica Exibida na 1ª Vez**
```gherkin
Dado aluno novo se cadastra
Quando entra no painel
Então vê botão "Começar Diagnóstico"
E prova diagnóstica tem 60 questões (10 de cada nível A1-C2)
E todas aleatórias
```

**CA-04-002: Resultado Diagnóstico Identifica 1 Nível**
```gherkin
Dado aluno fez prova diagnóstica
Quando clica "Enviar"
Então resultado mostra 1 nível: "Seu nível é A1"
E campo Aluno.NivelDiagnostico = "A1"
E campo Aluno.NivelAtual = "A1"
E campo Aluno.JaFezDiagnostico = true
```

**CA-04-003: Subsequentes São Apenas do Nível Atual**
```gherkin
Dado Aluno.NivelAtual = "A1"
Quando aluno acessa próxima prova
Então todas 20 questões são APENAS A1
E não aparecem questões A2, B1, etc
```

**CA-04-004: Resultado ≥ 80% Avança Nível**
```gherkin
Dado Aluno em prova A1 com 20 questões
Quando resultado = 85%
Então Aluno.NivelAtual muda A1 → A2
E apareça mensagem "Parabéns! Certificado A1 conquistado"
E botão "Avançar para A2"
```

**CA-04-005: Resultado < 80% Repete Nível**
```gherkin
Dado Aluno em prova A1 com 20 questões
Quando resultado = 75%
Então Aluno.NivelAtual continua = "A1"
E apareça mensagem "Continue em A1"
E botão "Tentar Novamente em A1"
E opção E ("Não sei responder") tem destaque visual bege/âmbar
E sem certificado
```

**CA-04-006: Certificado ao Avançar Nível**
```gherkin
Dado Aluno atingiu 80%+ em A1
Quando clica "Avançar"
Então Certificado criado com:
  - Aluno: Maria
  - Nível: A1
  - Data: Hoje
  - PDFBytes gerado via iTextSharp
E botão "Download Certificado A1"
```

**CA-04-007: Painel Exibe Nível Atual**
```gherkin
Dado Aluno.NivelAtual = "B1"
Quando entra no painel
Então vê:
  - "NÍVEL ATUAL: B1"
  - "Certificados: 2 (A1, A2)"
  - Botões para "Prova B1" e "Avançar B1→B2"
```

**CA-04-008: Histórico Mostra Progressão**
```gherkin
Dado Aluno fez provas em A1, A2, B1
Quando clica "Histórico"
Então vê:
  - Prova A1: 72% (Diagnóstico)
  - Prova A1: 85% - Avançou
  - Prova A2: 90% - Avançou
  - Prova B1: 78% (Pendente)
```

---

### IDENTIDADE VISUAL (8 CAs)

**CA-04-009: Logo ART MANHA no Header**
```gherkin
Dado usuário em qualquer página
Quando carrega
Então vê logo ART MANHA:
  - Localização: canto superior esquerdo
  - Tamanho: 60x60px (responsivo)
  - Subtítulo "Escola de Música e Idiomas"
  - Sem o descritor "SINAIS DE CANTO"
  - Clicável (volta home)
```

**CA-04-010: Paleta Primária Marrom #7A2F2F**
```gherkin
Dado paleta de cores
Quando usuário vê:
  - Botões primários: fundo marrom #7A2F2F
  - Títulos principais: preto #333333 (conforme decisão de negócio e CA-04-015)
  - Tab ativa: linha marrom
  - Hover: marrom escuro -10%
```

**CA-04-011: Fundo Bege #F5E6D3**
```gherkin
Dado páginas principais
Quando carrega
Então background = #F5E6D3
E todos cards/modals respeitam cor
E texto legível sobre bege
```

**CA-04-012: Texto Preto #333333**
```gherkin
Dado corpo de texto
Quando renderiza
Então:
  - Parágrafo: #333333
  - Input: #333333
  - Label: #333333
  - Legibilidade: AA+ (WCAG)
```

**CA-04-013: Ícones Musicais Integrados**
```gherkin
Dado elementos visuais
Quando usuário vê:
  - Nível com ícone `Music` e rótulo textual "A1"
  - Botões com componente SVG e rótulo textual "Começar"
  - Certificado com ícone `Award` e nível visível
  - Componentes SVG de `lucide-react`, sem caracteres pictográficos
  - Ícones decorativos não substituem rótulos acessíveis
  - Sem saturação (máx. 5 por tela)
```

**CA-04-014: Fundo sem Elementos Decorativos (revisado)**
```gherkin
Dado background da página
Quando renderiza
Então:
  - Não exibe pautas nem linhas decorativas cruzando o conteúdo
  - Mantém o fundo limpo e a leitura sem interferências
```

**CA-04-015: Tipografia Consistente**
```gherkin
Dado tipografia em ART MANHA
Quando renderiza
Então:
  - Títulos: bold, 24px, preto
  - Subtítulos: 16px, marrom
  - Corpo: 14px, #333333
  - Fonte: Sans-serif (Inter/Roboto)
  - Ligação coesiva visual
```

**CA-04-016: Responsividade (Mobile + Desktop)**
```gherkin
Dado página em mobile (375px)
Quando renderiza
Então:
  - Logo: reduz para 40x40px
  - Buttons: full-width
  - Cores mantidas
  - Sem quebras visuais
  - Legível em 320px+
```

---

### BACKEND - ENTIDADES (4 CAs)

**CA-04-017: Aluno com Campos de Nível**
```gherkin
Dado entidade Aluno
Quando verifico schema
Então possui:
  - NivelDiagnostico: string "A1" (nullable até diagnóstico)
  - NivelAtual: string "A1" (após diagnóstico)
  - JaFezDiagnostico: bool (false → true após diagnóstico)
  - DataDiagnostico: DateTime (nullable)
```

**CA-04-018: Prova com Tipo e Nível**
```gherkin
Dado entidade Prova
Quando verifico schema
Então possui:
  - TipoProva: string enum ("Diagnostica", "Progressao")
  - NivelProva: string ("Mista" se diagnóstico, "A1"-"C2" se progressão)
  - AlunoId: foreign key
  - Questões filtradas por NivelProva
```

**CA-04-019: ProvaService com Lógica Correta**
```gherkin
Dado ProvaService
Quando chamo CriarProvaDiagnostica(alunoId)
Então:
  - Busca 10 questões de cada nível (60 total)
  - Aleatorizadas
  - Retorna Prova com TipoProva="Diagnostica"
  - Questões NUNCA repetidas na mesma prova

Quando chamo CriarProvaProgressao(alunoId)
Então:
  - Busca 20 questões APENAS NivelAtual
  - Aleatorizadas
  - Retorna Prova com TipoProva="Progressao"
```

**CA-04-020: FinalizarProva com Lógica Acerto**
```gherkin
Dado FinalizarProva(provaId, respostaIds)
Quando calculo resultado
Então:
  - Conta acertos vs total
  - Se primeira (Diagnostica): define NivelDiagnostico + NivelAtual
  - Se ≥ 80%: NivelAtual avança (+1)
  - Se < 80%: NivelAtual mantém
  - Se avançou: gera Certificado
  - Registra resultado em Resultado
```

---

### FRONTEND - COMPONENTES (2 CAs)

**CA-04-021: SelecaoProva Exibe Prova Correta**
```gherkin
Dado SelecaoProva component
Quando JaFezDiagnostico = false
Então exibe ProvaInicial (60 Q mistas)

Quando JaFezDiagnostico = true
Então exibe ProvaProgressao (20 Q do nível)
```

**CA-04-022: IndicadorNivel Mostra "Você está em X"**
```gherkin
Dado IndicadorNivel component
Quando renderiza
Então mostra:
  - "NÍVEL ATUAL: A1"
  - Badges com certificados conquistados
  - Botão claro para próximo nível
  - Ícones SVG mapeados, sem emojis nos textos
  - Sem confusão visual
```

---

## Resumo dos CAs

| Categoria | CAs | Status |
|-----------|-----|--------|
| Fluxo de Níveis | 8 | Pendente |
| Identidade Visual | 8 | Pendente |
| Backend Entidades | 4 | Pendente |
| Frontend Componentes | 2 | Pendente |
| **TOTAL** | **22** | Pendente |

---

**Documento:** 03-criterios-de-aceite.md (FL-004)  
**Status:** COMPLETO

**Total de CAs para FL-004:** 22  
**CAs Acumuladas (FL-001+002+003+004):** 53 + 22 = **75 CAs**
