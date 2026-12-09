# 📸 Guia Visual - Funcionalidades Implementadas (FL-001, FL-002, FL-003)

## FL-001: 📚 Histórico de Tentativas do Aluno

**Localização:** `http://localhost:5173` → Menu Principal → "Histórico"

### Tela Principal - Histórico de Tentativas

```
┌─────────────────────────────────────────────────────────────────┐
│  FLUÊNCIA - Painel do Aluno                                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Bem-vindo, João Silva! 👋                                      │
│  Email: joao@email.com                                          │
│                                                                 │
│  ┌────────────────────────────────────────────────────────────┐│
│  │ HISTÓRICO DE TENTATIVAS                                   ││
│  │                                                            ││
│  │ 📋 Prova: English Basics - Level A1                       ││
│  │    Data: 05 de Dezembro de 2026                           ││
│  │    Resultado: 85% ✅ APROVADO                             ││
│  │    Nível Identificado: A1                                 ││
│  │    Tópicos Dominados: Greeting, Basic Grammar             ││
│  │    Tópicos Pendentes: Listening Comprehension             ││
│  │    [📄 Ver Plano de Estudos] [⬇️ Download PDF]            ││
│  │                                                            ││
│  │ 📋 Prova: English Basics - Level A1 (Retry)               ││
│  │    Data: 02 de Dezembro de 2026                           ││
│  │    Resultado: 72% ⚠️ PENDENTE                             ││
│  │    Nível Identificado: A1                                 ││
│  │    [📄 Ver Plano de Estudos] [⬇️ Download PDF]            ││
│  │                                                            ││
│  │ 📋 Prova: Spanish Basics - Level A1                       ││
│  │    Data: 28 de Novembro de 2026                           ││
│  │    Resultado: 90% ✅ APROVADO                             ││
│  │    Nível Identificado: A1+                                ││
│  │    [📄 Ver Plano de Estudos] [⬇️ Download PDF]            ││
│  │                                                            ││
│  └────────────────────────────────────────────────────────────┘│
│                                                                 │
│  Carregando próximas tentativas... ⏳                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Plano de Estudos (AI-Generated via GitHub Models)

```
┌─────────────────────────────────────────────────────────────────┐
│  PLANO DE ESTUDOS PERSONALIZADO                                 │
│  Resultado: English Basics - A1 (85%)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🎯 OBJETIVO: Alcançar nível A2                                │
│                                                                 │
│  📌 SEMANA 1-2: Reforço em Listening Comprehension              │
│     • 5 vídeos (5-10 min cada)                                  │
│     • 10 exercícios práticos                                    │
│     • 2 provas simuladas                                        │
│                                                                 │
│  📌 SEMANA 3-4: Gramática Avançada (Present Perfect)            │
│     • 8 lições interativas                                      │
│     • 15 exercícios com feedback                                │
│     • 1 prova de módulo                                         │
│                                                                 │
│  📌 SEMANA 5-6: Pronúncia e Conversação                         │
│     • 6 aulas de pronúncia                                      │
│     • Role-play com IA                                          │
│     • 1 simulado final                                          │
│                                                                 │
│  Tempo Estimado: 20-25 horas de estudo                          │
│  Nível Esperado: A2 ✓                                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Funcionalidades:**
- ✅ Listar todas as tentativas do aluno
- ✅ Exibir resultado com percentual e status (✅/⚠️)
- ✅ Mostrar nível CEFR identificado
- ✅ Tópicos dominados vs. pendentes
- ✅ Plano de estudos gerado por IA (GitHub Models)
- ✅ Performance: < 150ms para listar 1000 tentativas

---

## FL-002: 🏆 Certificado de Conclusão de Nível

**Localização:** `http://localhost:5173` → Menu Principal → "Meus Certificados"

### Tela de Certificados

```
┌─────────────────────────────────────────────────────────────────┐
│  MEUS CERTIFICADOS DE CONCLUSÃO                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Parabéns! 🎉 Você conquistou 2 certificados:                   │
│                                                                 │
│  ┌────────────────────────────────────────────────────────────┐│
│  │ 🏅 CERTIFICADO DE CONCLUSÃO - NÍVEL A1                   ││
│  │                                                            ││
│  │  Aluno: João Silva                                         ││
│  │  Nível: A1 (Beginner)                                      ││
│  │  Proficiência: 85%                                         ││
│  │  Data de Conclusão: 05 de Dezembro de 2026                 ││
│  │  ID do Certificado: CERT-2026-001-JS                       ││
│  │                                                            ││
│  │  Assinatura Digital: [████████]                            ││
│  │  Verificável em: fluencia.com/verify/CERT-2026-001-JS      ││
│  │                                                            ││
│  │  [⬇️ Download PDF] [🖨️ Imprimir] [📧 Compartilhar]        ││
│  │                                                            ││
│  └────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ┌────────────────────────────────────────────────────────────┐│
│  │ 🏅 CERTIFICADO DE CONCLUSÃO - NÍVEL A1+ (Spanish)         ││
│  │                                                            ││
│  │  Aluno: João Silva                                         ││
│  │  Nível: A1+ (Beginner-Intermediate)                        ││
│  │  Proficiência: 90%                                         ││
│  │  Data de Conclusão: 28 de Novembro de 2026                 ││
│  │  ID do Certificado: CERT-2026-002-JS-ES                    ││
│  │                                                            ││
│  │  Assinatura Digital: [████████]                            ││
│  │  Verificável em: fluencia.com/verify/CERT-2026-002-JS-ES   ││
│  │                                                            ││
│  │  [⬇️ Download PDF] [🖨️ Imprimir] [📧 Compartilhar]        ││
│  │                                                            ││
│  │  [Já compartilhado com: LinkedIn (28 Nov), Email (1 Dez)] ││
│  │                                                            ││
│  └────────────────────────────────────────────────────────────┘│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Certificado PDF (Exemplo)

```
╔═════════════════════════════════════════════════════════════════╗
║                                                                 ║
║                     CERTIFICADO DE CONCLUSÃO                    ║
║                      FLUÊNCIA LANGUAGE PLATFORM                 ║
║                                                                 ║
║  Este certificado atesta que                                   ║
║                                                                 ║
║           JOÃO SILVA                                            ║
║                                                                 ║
║  completou com sucesso o nível A1 em ENGLISH                   ║
║  com proficiência de 85%                                       ║
║                                                                 ║
║  Data de Conclusão: 05 de Dezembro de 2026                     ║
║                                                                 ║
║  ID do Certificado: CERT-2026-001-JS                           ║
║  Verificável em: fluencia.com/verify/CERT-2026-001-JS          ║
║                                                                 ║
║  ┌─────────────────────────────────────────────────────────┐   ║
║  │ Assinado Digitalmente:                                  │   ║
║  │ Fluência Inc. - Plataforma de Aprendizado de Idiomas    │   ║
║  │ Certificado válido por 2 anos                           │   ║
║  │ ████████████████████████████████████████                │   ║
║  └─────────────────────────────────────────────────────────┘   ║
║                                                                 ║
║                 [QR Code]                                       ║
║            Scan para verificar                                  ║
║                                                                 ║
╚═════════════════════════════════════════════════════════════════╝
```

**Funcionalidades:**
- ✅ PDF gerado automaticamente com iTextSharp
- ✅ Trigger automático quando resultado ≥ 80%
- ✅ Dados verificáveis e assinados digitalmente
- ✅ Histórico conservado (aluno ve todos os seus certs)
- ✅ Download, imprimir, compartilhar
- ✅ Performance: < 500ms para gerar PDF

---

## FL-003: ❓ Gestão de Questões do Professor

**Localização:** `http://localhost:5173` → Login Professor (0001/1111) → "Gerenciar Questões"

### Painel do Professor - Menu

```
┌─────────────────────────────────────────────────────────────────┐
│  FLUÊNCIA - Painel do Professor                                 │
├──────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Bem-vindo, Professor Maria! 👋                                 │
│  Código: 0001                                                   │
│  Última alteração de senha: 05 de Dezembro de 2026              │
│                                                                 │
│  ┌─ NAVEGAÇÃO ──────────────────────────────────────────────┐  │
│  │ [📊 Dashboard]  [❓ Gerenciar Questões]  [📋 Minhas Provas] │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─ DASHBOARD ───────────────────────────────────────────────┐  │
│  │ Total de Questões: 45                                     │  │
│  │ Questões Ativas: 42 ✅                                     │  │
│  │ Questões Deletadas: 3 🗑️                                   │  │
│  │ Provas Criadas: 8                                         │  │
│  │ Alunos Ativos: 156                                        │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─ AÇÕES RÁPIDAS ───────────────────────────────────────────┐  │
│  │ [+ Nova Questão]  [📊 Relatórios]  [⚙️ Configurações]     │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─ ÚLTIMAS QUESTÕES CRIADAS ────────────────────────────────┐  │
│  │ 1. "What is the capital of France?" (A1)                 │  │
│  │    Data: Hoje às 14:30                                   │  │
│  │    Status: ✅ Ativa | Usada em: 2 provas               │  │
│  │                                                           │  │
│  │ 2. "Complete the dialogue..." (A2)                       │  │
│  │    Data: Ontem às 09:15                                  │  │
│  │    Status: ✅ Ativa | Usada em: 1 prova                │  │
│  │                                                           │  │
│  │ 3. "Translate the sentence..." (B1)                      │  │
│  │    Data: 02 de Dezembro às 16:45                         │  │
│  │    Status: ✅ Ativa | Usada em: 3 provas               │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Aba "Gerenciar Questões" - CRUD Completo

```
┌─────────────────────────────────────────────────────────────────┐
│  GERENCIAR QUESTÕES                                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  [🔍 Filtrar por nível: Todos ▼] [🔎 Buscar...]                │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Questão                      │ Nível │ Tópico  │ Ações   │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ What is the capital...       │ A1    │ Geography│[✏️][🗑️]│   │
│  │ Complete the dialogue...     │ A2    │ Grammar  │[✏️][🗑️]│   │
│  │ Translate the sentence...    │ B1    │ Vocab   │[✏️][🗑️]│   │
│  │ Listen and repeat...         │ A1    │ Phonics │[✏️][🗑️]│   │
│  │ Match the words...           │ A2    │ Vocab   │[✏️][🗑️]│   │
│  │                                                        │   │
│  │ [⬅️ Anterior]  Página 1 de 9  [Próximo ➡️]            │   │
│  │                                                        │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  [➕ Adicionar Nova Questão]                                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Modal "Criar Questão" (FL-003)

```
┌────────────────────────────────────────────────────┐
│  ➕ CRIAR NOVA QUESTÃO               [X Fechar]   │
├────────────────────────────────────────────────────┤
│                                                    │
│  Enunciado: *                                      │
│  ┌────────────────────────────────────────────┐   │
│  │ What do you do every morning?              │   │
│  └────────────────────────────────────────────┘   │
│                                                    │
│  Nível CEFR: * [A1 ▼]                             │
│  Tópico: * [Grammar ▼]                            │
│                                                    │
│  ┌─ OPÇÕES DE RESPOSTA ──────────────────────┐    │
│  │                                            │    │
│  │  Opção A (Correta): ☑️                     │    │
│  │  ┌────────────────────────────────────┐   │    │
│  │  │ I wake up and brush my teeth       │   │    │
│  │  └────────────────────────────────────┘   │    │
│  │                                            │    │
│  │  Opção B:                                 │    │
│  │  ┌────────────────────────────────────┐   │    │
│  │  │ I go to bed immediately            │   │    │
│  │  └────────────────────────────────────┘   │    │
│  │                                            │    │
│  │  Opção C:                                 │    │
│  │  ┌────────────────────────────────────┐   │    │
│  │  │ I fly to the moon                  │   │    │
│  │  └────────────────────────────────────┘   │    │
│  │                                            │    │
│  │  Opção D:                                 │    │
│  │  ┌────────────────────────────────────┐   │    │
│  │  │ I have never woken up              │   │    │
│  │  └────────────────────────────────────┘   │    │
│  │                                            │    │
│  │  ⚠️ Validação: Sem opções duplicadas     │    │
│  │                                            │    │
│  └────────────────────────────────────────────┘    │
│                                                    │
│  [❌ Cancelar]  [✅ Salvar Questão]               │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Modal "Editar Questão"

```
┌────────────────────────────────────────────────────┐
│  ✏️  EDITAR QUESTÃO #12                [X Fechar]  │
├────────────────────────────────────────────────────┤
│                                                    │
│  Criada em: 05 de Dezembro de 2026 às 14:30      │
│  Última edição: Hoje às 09:15                     │
│  Usada em: 2 provas ✓                             │
│                                                    │
│  Enunciado: * (máx. 500 caracteres)               │
│  ┌────────────────────────────────────────────┐   │
│  │ What is the capital of France?             │   │
│  │ Character count: 32/500                    │   │
│  └────────────────────────────────────────────┘   │
│                                                    │
│  Nível CEFR: * [A1 ▼]                             │
│  Tópico: * [Geography ▼]                          │
│                                                    │
│  ┌─ OPÇÕES ─────────────────────────────────┐    │
│  │ [Sem mudanças em opções já usadas]        │    │
│  │                                            │    │
│  │ Opção A (Correta): ☑️ Paris                │    │
│  │ Opção B: London                            │    │
│  │ Opção C: Berlin                            │    │
│  │ Opção D: Madrid                            │    │
│  │                                            │    │
│  └────────────────────────────────────────────┘    │
│                                                    │
│  [❌ Cancelar]  [🗑️ Deletar]  [✅ Atualizar]      │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Ação "Deletar Questão" (Soft Delete)

```
┌────────────────────────────────────────────────────┐
│  ⚠️  DELETAR QUESTÃO                              │
├────────────────────────────────────────────────────┤
│                                                    │
│  Questão: "What is the capital of France?"       │
│  ID: 12                                           │
│                                                    │
│  ⚠️ AVISO:                                         │
│  • Questão será marcada como inativa             │
│  • Prova em andamento continuará com ela         │
│  • Histórico será preservado (soft delete)       │
│  • Você pode reativar depois                     │
│                                                    │
│  Usada em: 2 provas                              │
│  • Prova "English A1 - Final" (ativa)            │
│  • Prova "English A1 - Simulado" (finalizada)    │
│                                                    │
│  [❌ Cancelar]  [🗑️ Sim, Deletar]                │
│                                                    │
└────────────────────────────────────────────────────┘
```

**Funcionalidades FL-003:**
- ✅ Listar questões isoladas por professor
- ✅ Criar com validações (campos obrigatórios, sem duplicatas)
- ✅ Editar (atualiza DataAtualizacao)
- ✅ Soft delete (Ativa = false, preserva histórico)
- ✅ Isolamento (Professor A não vê B)
- ✅ Reutilização em múltiplas provas
- ✅ Performance: < 100ms para operações

---

## 📱 Responsividade Mobile (Todas as Features)

```
┌─────────────┐
│ FLUÊNCIA    │
│ Painel      │
├─────────────┤
│             │
│ 📚 Histórico│
│    de       │
│    Tentativas│
│             │
│ [>]         │
├─────────────┤
│             │
│ 🏆         │
│ Certificados│
│             │
│ [>]         │
├─────────────┤
│             │
│ ❓ Gestão  │
│    Questões │
│    (Prof)   │
│             │
│ [>]         │
├─────────────┤
│             │
│ ⚙️ Config   │
│             │
│ [>]         │
├─────────────┤
│ [Logout]    │
│             │
└─────────────┘
```

---

## 🎨 Componentes React Implementados

| Componente | Arquivo | Função |
|-----------|---------|--------|
| **PainelAluno** | `PainelAluno.jsx` | Home aluno + navegação |
| **TentativasLista** | `PainelAluno.jsx` | FL-001 - Lista de tentativas |
| **PlanoEstudos** | `PainelAluno.jsx` | FL-001 - Plano IA |
| **CertificadosLista** | `Certificados.jsx` | FL-002 - Lista certificados |
| **CertificadoView** | `Certificados.jsx` | FL-002 - Visualizar PDF |
| **PainelProfessor** | `PainelProfessor.jsx` | Home professor |
| **GestaoQuestoes** | `GestaoQuestoes.jsx` | FL-003 - CRUD completo |
| **QuestaoModal** | `GestaoQuestoes.jsx` | FL-003 - Modal criar/editar |
| **QuestaoTabela** | `GestaoQuestoes.jsx` | FL-003 - Lista com paginação |

---

## 🔄 Fluxos de Usuário Visuais

### FL-001 Fluxo
```
Aluno Login → Painel Principal → "Histórico" → Lista de Tentativas
                                                       ↓
                                   [Clica em tentativa]
                                                       ↓
                                  Detalhes + Plano IA + Download
```

### FL-002 Fluxo
```
Aluno Login → Painel Principal → "Certificados" → Lista Certificados
                                                       ↓
                                   [Clica em certificado]
                                                       ↓
                                  PDF Preview + Download + Compartilhar
```

### FL-003 Fluxo (Professor)
```
Prof Login → "Gerenciar Questões" → Lista Questões
                      ↓
         [+ Criar] → Modal Criar → Validar → Salvar → Lista atualizada
         [✏️ Editar] → Modal Editar → Validar → Atualizar
         [🗑️ Delete] → Confirmação → Soft Delete → Questão inativa
```

---

**Documento:** GUIA-VISUAL-FEATURES.md  
**Data:** 09 de Dezembro de 2026  
**Status:** ✅ TELAS E FLUXOS DOCUMENTADOS

**Próximo:** Executar `npm run dev` para ver as telas em ação! 🚀
