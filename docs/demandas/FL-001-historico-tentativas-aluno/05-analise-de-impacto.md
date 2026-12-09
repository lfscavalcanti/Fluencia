# FL-001: Análise de Impacto - Histórico de Tentativas do Aluno

## Objetivo
Analisar o impacto da demanda FL-001 no Fluência antes de planejar ou codificar, mapeando componentes afetados, dependências, riscos e decisões pendentes.

---

## 1. Visão Geral do Impacto

### Resumo Executivo
A demanda FL-001 (Histórico de Tentativas) é **de baixo risco técnico** porque:
- ✅ 90% da infraestrutura já existe (banco, endpoint, repositório)
- ✅ Reusa padrões estabelecidos (componentes, serviços, estilos)
- ✅ Não altera camadas críticas (autenticação, prova, resultado individual)
- ⚠️ Único desafio novo: callback/atualização em tempo real

**Impacto Geral:** Principalmente **Front-end** (novo componente + serviço)  
**Back-end:** Sem alteração (apenas reutilização)

---

## 2. Matriz de Impacto por Componente

### BACK-END (ASP.NET Core 6.0)

#### 2.1 Fluencia.Dominio

| Entidade | Impacto | Alteração | Risco |
|----------|---------|-----------|-------|
| `Resultado.cs` | Reutilizada | ❌ Nenhuma | ✅ Nenhum |
| Outros | Não afetados | ❌ Nenhuma | ✅ Nenhum |

**Análise:** Campos de `Resultado` já têm tudo necessário (Id, AlunoId, NivelIdentificado, TopicosDominados, TopicosPendentes, PlanoEstudos, DataAvaliacao). **Nada a fazer aqui.**

---

#### 2.2 Fluencia.Repositorio

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| `ResultadoRepositorio.ListarPorAluno()` | Reutilizada | ❌ Nenhuma | ✅ Nenhum |
| `FluenciaContexto.cs` | Referenciada | ❌ Nenhuma | ✅ Nenhum |
| `BaseRepositorio.cs` | Referenciada | ❌ Nenhuma | ✅ Nenhum |

**Análise:** Método `ListarPorAluno()` já:
- ✅ Retorna `IEnumerable<Resultado>`
- ✅ Ordena por `DataAvaliacao` DESC
- ✅ Filtra por `AlunoId`

**Nada a fazer aqui. Reuso puro.**

**Validação de CA:**
- ✅ CA-001 (Listar DESC): Repository faz `.OrderByDescending()`
- ✅ CA-013 (Acesso Restrito): Já valida `AlunoId`

---

#### 2.3 Fluencia.Servicos

| Serviço | Impacto | Alteração | Necessário? |
|---------|---------|-----------|-----------|
| `AvaliacaoService` | Não afetado | ❌ Nenhuma | Não |
| `AiService` | Não afetado | ❌ Nenhuma | Não |
| `PlanoService` | Não afetado | ❌ Nenhuma | Não |
| Novo `ResultadoService` | Possível | ⚠️ Talvez | Opcional |

**Análise:** 
- Não há regra de negócio nova que exija processamento no back-end
- Listagem é consulta simples (EF Core já faz)
- Desserialização de JSON é responsabilidade do front-end
- **Decisão:** Não criar `ResultadoService` (opcional, pode fazer direto no Controller)

**Validação de CA:**
- Nenhum CA requer lógica de serviço (CA-001 até CA-015 são consulta + front-end)

---

#### 2.4 Fluencia.Api

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| `ResultadoController.GET /api/Resultado/aluno/{id}` | Reutilizada | ❌ Nenhuma | ✅ Nenhum |
| `Program.cs` | Referenciado | ❌ Nenhuma | ✅ Nenhum |

**Análise:** Endpoint já existe e retorna:
- ✅ Array[Resultado] em JSON
- ✅ Ordenado DESC
- ✅ Serializa TopicosDominados/Pendentes como JSON strings

**Nada a fazer aqui.**

**Validação de CA:**
- ✅ CA-002 (Dados Mínimos): Endpoint retorna todos os campos
- ✅ CA-014 (API retorna JSON): Já faz isso
- ✅ CA-015 (Callback atualiza): Front-end chama novamente GET

---

#### 2.5 Banco de Dados (SQL Server)

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| Tabela `Resultado` | Consultada | ❌ Nenhuma | ✅ Nenhum |
| Índices existentes | Reutilizados | ❌ Nenhuma | ✅ Nenhum |

**Análise:** Tabela tem todos os campos necessários e índices (provavelmente em AlunoId e DataAvaliacao).

**Nada a fazer aqui.**

---

### FRONT-END (React + Vite)

#### 3.1 App.jsx

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| State `aluno` | Reuso | ❌ Nenhuma | ✅ Nenhum |
| State `perfilAtivo` | Reuso | ❌ Nenhuma | ✅ Nenhum |
| Routing/Navegação | Estendida | ⚠️ Adicionar rota | ⚠️ Médio |

**Análise:**
- `aluno` em props é passado para novo componente `PaginaHistorico` (confirmado P2: Props)
- Sem alteração de estado, apenas novo branch de renderização
- **Risco:** Quebrar layout se não gerenciar rotas corretamente

**Validação de CA:**
- ✅ CA-013 (Acesso Restrito): `aluno` identificado em props

---

#### 3.2 services/client.js

| Componente | Impacto | Alteração | Risco |
|-----------|---------|-----------|-------|
| Axios client | Reuso | ❌ Nenhuma | ✅ Nenhum |

**Análise:** Cliente Axios já configurado com baseURL e headers corretos. **Nada a fazer.**

---

#### 3.3 services/resultado.js (NOVO)

| Componente | Impacto | Alteração | Necessário | Risco |
|-----------|---------|-----------|-----------|-------|
| `obterHistorico(alunoId)` | Nova | ✅ Criar | Sim | 🟢 Baixo |

**Análise:**
```javascript
// services/resultado.js (NOVO)
import client from './client';

export const obterHistorico = async (alunoId) => {
  try {
    const response = await client.get(`/Resultado/aluno/${alunoId}`);
    return response.data; // Array[Resultado]
  } catch (erro) {
    console.error('Erro ao buscar histórico:', erro);
    throw erro;
  }
};
```

**Risco:** Nenhum (simples wrapper do Axios)

**Validação de CA:**
- ✅ CA-014 (API retorna JSON): Serviço chama endpoint

---

#### 3.4 PaginaHistorico.jsx (NOVO)

| Componente | Impacto | Alteração | Necessário | Risco |
|-----------|---------|-----------|-----------|-------|
| `PaginaHistorico` | Nova | ✅ Criar | Sim | 🟡 Médio |

**Análise:**
```javascript
// src/paginas/Historico/Historico.jsx (NOVO)
import { useState, useEffect } from 'react';
import { obterHistorico } from '../../services/resultado';
import styles from './Historico.module.css';

export default function PaginaHistorico({ aluno }) {
  const [historico, setHistorico] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregar = async () => {
      try {
        const dados = await obterHistorico(aluno.id);
        setHistorico(dados);
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    };
    
    if (aluno?.id) {
      carregar();
    }
  }, [aluno.id]);

  // Renderização com:
  // - CA-001: Lista DESC (dados já vêm assim)
  // - CA-002: Exibe data, nível, contadores
  // - CA-003: Status comparativo (Melhorou/Piorou/Manteve)
  // - CA-004: Expande para plano
  // - CA-005: Botão "Refazer Prova"
  // - CA-007: Sem histórico → mensagem
}
```

**Risco Médio:** 
- ⚠️ Dependência de `aluno` em props (se null, quebra)
- ⚠️ Callback de atualização não implementado (ver Lacuna abaixo)

**Validação de CA:**
- ✅ CA-001: Recebe array DESC (do backend)
- ✅ CA-002: Renderiza data, nível, contadores
- ⚠️ CA-003: Precisa comparar níveis (lógica em React)
- ⚠️ CA-004: Precisa de modal/expandir
- ✅ CA-005: Precisa de botão e navegação
- ✅ CA-006: Precisa refazer GET após nova prova (callback)
- ✅ CA-007: Precisa de mensagem "sem histórico"
- ✅ CA-008: Primeira tentativa sem comparação
- ✅ CA-009: Validar autenticação (já faz por props)

---

#### 3.5 Historico.module.css (NOVO)

| Componente | Impacto | Alteração | Necessário | Risco |
|-----------|---------|-----------|-----------|-------|
| Estilos | Novos | ✅ Criar | Sim | 🟢 Baixo |

**Análise:** CSS Modules seguindo padrão existente. Nenhuma complexidade.

**Risco:** Nenhum (puramente visual)

---

#### 3.6 Resultado.jsx (EXISTENTE)

| Componente | Impacto | Alteração | Necessário | Risco |
|-----------|---------|-----------|-----------|-------|
| `Resultado.jsx` | Referenciada | ❌ Nenhuma | Talvez | 🟢 Baixo |

**Análise:** Pode reutilizar componentes de exibição (ex: badge de nível), mas não obrigatório. Pode duplicar código ou refatorar.

**Decisão:** Reusar lógica onde fizer sentido (ex: formatação de nível), mas não quebrar componente existente.

**Risco:** Nenhum (refatoração é opcional)

---

#### 3.7 Prova.jsx (EXISTENTE)

| Componente | Impacto | Alteração | Necessário | Risco |
|-----------|---------|-----------|-----------|-------|
| `Prova.jsx` | Redireção | ❌ Nenhuma | Não | ✅ Nenhum |

**Análise:** Histórico redireciona para Prova (botão "Refazer"). Prova já existe e funciona. Apenas navegação.

**Risco:** Nenhum

**Validação de CA:**
- ✅ CA-005: Botão redireciona para Prova

---

#### 3.8 CadastroAluno.jsx (EXISTENTE)

| Componente | Impacto | Alteração | Necessário | Risco |
|-----------|---------|-----------|-----------|-------|
| `CadastroAluno.jsx` | Autenticação | ❌ Nenhuma | Não | ✅ Nenhum |

**Análise:** Valida autenticação do aluno. Histórico reutiliza esse fluxo.

**Risco:** Nenhum

**Validação de CA:**
- ✅ CA-009: Sem autenticação, redireciona para login

---

## 3. Dependências e Fluxo de Dados

### Fluxo Completo Mapeado

```
1. Aluno Logado (autenticado em CadastroAluno.jsx)
   └─ aluno em props via App.jsx
   
2. Clica "Meu Histórico"
   └─ Navega para PaginaHistorico.jsx (NOVO)
   
3. PaginaHistorico.jsx monta
   └─ useEffect chama obterHistorico(aluno.id) (NOVO)
   
4. services/resultado.js (NOVO)
   └─ Chama Axios GET /api/Resultado/aluno/{id}
   
5. Back-end (REUTILIZADO)
   └─ ResultadoController.GET
      └─ ResultadoRepositorio.ListarPorAluno()
         └─ SQL Server: SELECT * FROM Resultado WHERE AlunoId=1 ORDER BY DESC
   
6. JSON Array[Resultado] retorna
   └─ topicosDominados: "[\"JSON\", \"string\"]"
   └─ topicosPendentes: "[\"JSON\", \"string\"]"
   
7. React recebe em PaginaHistorico
   └─ setHistorico(dados)
   └─ JSON.parse() desserializa (CA-010)
   └─ Renderiza com comparação de níveis (CA-003)
   
8. Usuário clica "Refazer Prova"
   └─ Navigate para Prova.jsx (EXISTENTE)
   
9. Aluno completa nova prova
   └─ Resultado criado no banco
   └─ Callback: retorna a PaginaHistorico
   └─ useEffect refaz GET /api/Resultado/aluno/1
   └─ Novo resultado aparece no topo
```

### Dependências Críticas

| Dependência | Tipo | Status | Impacto se Quebrar |
|-----------|------|--------|-------------------|
| App.jsx passa `aluno` por props | Props | ✅ Existe | Histórico não carrega |
| Endpoint GET /api/Resultado/{id} | API | ✅ Existe | Nenhum dado retorna |
| Tabela Resultado no banco | BD | ✅ Existe | Nada a consultar |
| Prova.jsx para redireção | Componente | ✅ Existe | Não pode refazer |
| CadastroAluno.jsx para autenticação | Componente | ✅ Existe | Sem autorização |

**Conclusão:** Todas as dependências críticas já existem. ✅

---

## 4. Riscos Identificados

### Risco 1: Callback/Atualização Automática (MÉDIO)

**Descrição:** Após aluno completar prova em Prova.jsx, histórico precisa atualizar.

**Cenário de Falha:**
- Aluno refaz prova, resultado é salvo
- Volta para histórico, mas dados ainda são os antigos
- Usuário fica confuso (ou precisa refrescar a página)

**Probabilidade:** 🟡 Média (implementação errada do callback)

**Impacto:** 🟡 Médio (UX ruim, não quebra funcionalidade)

**Solução Proposta (a decidir em Etapa 06):**
- **Opção A:** Context API - `HistoricoContext` dispara refresh ao sair de Prova
- **Opção B:** localStorage - Prova escreve flag, Histórico lê no useEffect
- **Opção C:** Polling - Histórico faz GET a cada N segundos (não recomendado)
- **Opção D:** Pedir novo resultado na volta de Prova (mais simples)

**Recomendação:** Opção A (Context) ou D (simples)

---

### Risco 2: Desserialização JSON com Erro (BAIXO)

**Descrição:** `TopicosDominados` chega como string JSON `"[\"Verb To Be\"]"`. Se `JSON.parse()` falhar, quebra.

**Cenário de Falha:**
- Backend retorna malformado: `"[Verb To Be"` (sem aspas, sem fecha)
- `JSON.parse()` lança exceção
- Histórico não renderiza

**Probabilidade:** 🟢 Baixa (back-end é confiável)

**Impacto:** 🔴 Alto (componente quebra)

**Solução Proposta:**
```javascript
const desserializar = (jsonString) => {
  try {
    return typeof jsonString === 'string' ? JSON.parse(jsonString) : [];
  } catch (e) {
    console.error('Erro ao desserializar:', e);
    return [];
  }
};
```

**Recomendação:** Implementar try-catch na desserialização

---

### Risco 3: Quebra de Login/Autenticação (BAIXO)

**Descrição:** Se `aluno` props ficar null ou undefined, componente quebra.

**Cenário de Falha:**
- Sessão expirou, aluno = null
- PaginaHistorico tenta acessar `aluno.id` → erro

**Probabilidade:** 🟢 Baixa (validação em App.jsx)

**Impacto:** 🔴 Alto (redireciona para login)

**Solução Proposta:**
```javascript
useEffect(() => {
  if (!aluno?.id) {
    // Redireciona para login
    navigate('/login'); // ou equivalente
    return;
  }
  // ... carregar histórico
}, [aluno?.id]);
```

**Recomendação:** Validação explícita no useEffect

---

### Risco 4: Quebra de Comparação de Níveis (MÉDIO)

**Descrição:** Comparar níveis para gerar "Melhorou/Piorou" (P1: SIM).

**Cenário de Falha:**
- `NivelIdentificado` é string: "B1", "A2"
- Se tentar comparação numérica (B1 > A2), dá erro
- Status fica confuso ou não exibe

**Probabilidade:** 🟡 Média (implementação errada)

**Impacto:** 🟡 Médio (CA-003 falha)

**Solução Proposta:**
```javascript
const nivelIndice = { 'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5, 'C2': 6 };

const compararNiveis = (nivelAtual, nivelAnterior) => {
  const atual = nivelIndice[nivelAtual] || 0;
  const anterior = nivelIndice[nivelAnterior] || 0;
  
  if (atual > anterior) return 'Melhorou';
  if (atual < anterior) return 'Piorou';
  return 'Manteve';
};
```

**Recomendação:** Usar mapa de índices (garantido)

---

### Risco 5: Performance com 100+ Tentativas (BAIXO)

**Descrição:** Sem paginação (P4: NÃO), renderizar 100+ cards pode ser lento.

**Probabilidade:** 🟢 Baixa (MVP, dados ainda são poucos)

**Impacto:** 🟢 Baixo (opcional otimizar depois)

**Solução Proposta (futuro):**
- Virtualization (react-window)
- Paginação
- Lazy loading

**Recomendação:** Começar sem, otimizar se necessário

---

## 5. Possíveis Regressões

### Regressão 1: Fluxo da Prova Quebra

**Cenário:** Ao refatorar App.jsx para adicionar rota de Histórico, quebra navegação para Prova.

**Probabilidade:** 🟢 Baixa (simples adição de rota)

**Mitigação:** Testar fluxo completo (Cadastro → Prova → Resultado → Histórico → Refazer)

---

### Regressão 2: Login Professor Quebra

**Cenário:** Alterações em App.jsx afetam estado de `perfilAtivo` (aluno/professor).

**Probabilidade:** 🟢 Baixa (apenas novo branch)

**Mitigação:** Manter `perfilAtivo` intacto, apenas adicionar condição

---

### Regressão 3: Resultado Individual Quebra

**Cenário:** Se reutilizar componentes de Resultado.jsx, quebra lógica existente.

**Probabilidade:** 🟢 Baixa (reuso é opcional)

**Mitigação:** Não refatorar Resultado.jsx, duplicar código se necessário

---

## 6. Decisões Pendentes (a Resolver em Etapa 06)

| ID | Decisão | Impacto | Resposta Esperada |
|----|---------|--------|-------------------|
| D1 | Como implementar callback (Context/localStorage/simples)? | Alto | Tech Lead escolhe padrão |
| D2 | Reusar componentes de Resultado.jsx? | Médio | Sim = refatoração, Não = duplicação |
| D3 | Paginação desde início ou adicionar depois? | Baixo | Já confirmado (P4: NÃO) |
| D4 | Try-catch na desserialização JSON? | Médio | Sim, implementar |

---

## 7. Mapa de Componentes Afetados

```
BACK-END (Sem alteração):
  ✅ Fluencia.Dominio.Resultado.cs
  ✅ Fluencia.Repositorio.ResultadoRepositorio.cs
  ✅ Fluencia.Api.ResultadoController.cs
  ✅ SQL Server.Resultado table

FRONT-END (Reutilização + Novo):
  ✅ App.jsx (reutiliza, estende rotas)
  ✅ services/client.js (reutiliza)
  ✅ Prova.jsx (reutiliza via redireção)
  ✅ CadastroAluno.jsx (reutiliza autenticação)
  
  🆕 PaginaHistorico.jsx (NOVO)
  🆕 Historico.module.css (NOVO)
  🆕 services/resultado.js (NOVO)
```

---

## 8. Resumo de Alterações por Arquivo

### Sem Alteração (Reutilizar)
✅ `Fluencia.Dominio/Resultado.cs`  
✅ `Fluencia.Repositorio/ResultadoRepositorio.cs`  
✅ `Fluencia.Api/ResultadoController.cs`  
✅ `Fluencia.Api/Program.cs`  
✅ `src/App.jsx` (apenas adicionar rota/branch)  
✅ `src/services/client.js`  
✅ `src/paginas/Prova/Prova.jsx`  
✅ `src/paginas/CadastroAluno/CadastroAluno.jsx`  
✅ SQL Server (tabela Resultado)

### Criar Novo (Implementação)
🆕 `src/paginas/Historico/Historico.jsx` (componente principal)  
🆕 `src/paginas/Historico/Historico.module.css` (estilos)  
🆕 `src/services/resultado.js` (serviço Axios)

### Possível Refatoração (Opcional)
🔄 `src/paginas/Resultado/Resultado.jsx` (extrair componentes reutilizáveis)

---

## 9. Validação de CAs Contra Arquitetura

| CA | Regra | Componente | Status |
|----|-------|-----------|--------|
| CA-001 | Listar DESC | Backend (Repository) + Frontend (renderiza) | ✅ OK |
| CA-002 | Dados Mínimos | Backend (API) + Frontend (renderiza) | ✅ OK |
| CA-003 | Status Comparativo | Frontend (lógica de comparação) | ⚠️ Novo |
| CA-004 | Expandir Plano | Frontend (modal/drawer) | 🆕 Novo |
| CA-005 | Refazer Prova | Frontend (navegação para Prova.jsx) | ✅ OK |
| CA-006 | Atualiza em Tempo Real | Frontend (callback/refresh) | ⚠️ Lacuna |
| CA-007 | Sem Histórico | Frontend (mensagem) | 🆕 Novo |
| CA-008 | Primeira Tentativa | Frontend (lógica) | 🆕 Novo |
| CA-009 | Sem Autenticação | Frontend (validação aluno) | ✅ OK |
| CA-010 | Desserializar JSON | Frontend (JSON.parse) | 🆕 Novo |
| CA-011 | Data Formatada | Frontend (formatação) | 🆕 Novo |
| CA-012 | Cores CEFR | Frontend (CSS) | 🆕 Novo |
| CA-013 | Acesso Restrito | Backend (endpoint valida) | ✅ OK |
| CA-014 | API retorna JSON | Backend (já faz) | ✅ OK |
| CA-015 | Callback atualiza | Frontend (useEffect) | ⚠️ Lacuna |

**Legenda:**
- ✅ OK: Já existe, sem risco
- 🆕 Novo: Precisa criar, baixo risco
- ⚠️ Lacuna: Crítico, precisa de decisão

---

## 10. Próximo Passo (Etapa 06: Plan)

A Etapa 06 vai:
1. Usar este mapa de impacto
2. Dividir em **sub-etapas pequenas** (5-8 etapas)
3. **Ordenar por dependência** (ex: serviço antes de componente)
4. Definir **validação por etapa** (como testar cada uma)
5. Mapear **pontos de parada** para revisão antes de continuar

---

## Fonte e Rastreamento

**Entrada:**
- ✅ `01-entendimento.md` (problema, fatos)
- ✅ `02-historia-rica.md` (6 regras, 5 exceções)
- ✅ `03-criterios-de-aceite.md` (15 CAs)
- ✅ `04-exploracao-repositorio.md` (arquitetura)

**Saída:** `05-analise-de-impacto.md` (este documento)

**Próximo:** `06-plan.md` (Tech Lead)

---

**Documento:** `05-analise-de-impacto.md`  
**Data:** 13 de Julho de 2026  
**Status:** ✅ Pronto para Plano de Implementação  
**Perfil:** Tech Lead  
**Próximo Review:** Tech Lead (Etapa 06)

