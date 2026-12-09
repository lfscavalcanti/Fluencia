# FL-001: Plano de Implementação - Histórico de Tentativas do Aluno

## Objetivo
Decompor FL-001 em sub-etapas pequenas, ordenadas e independentes, cada uma com critério de sucesso claro e testável, para execução controlada na Etapa 07.

---

## 1. Visão Geral do Plano

### Estratégia
- **Ordem:** Backend → Services → Components → Styles → Integration → Tests
- **Independência:** Cada sub-etapa pode ser validada isoladamente
- **Callback:** Decisão **D1** (padrão de refresh) será tomada na Sub-etapa 06-05
- **Reuso:** Máximo de aproveitamento de código existente

### Duração Estimada
- 06-01 a 06-02: Verificação backend (5 min - validação, não código)
- 06-03 a 06-04: Frontend services + componentes (30 min - novo código)
- 06-05 a 06-06: Estilos + integração (15 min)
- 06-07 a 06-08: Testes + validação (20 min)
- **Total:** ~70 min sem bloqueios

---

## 2. Sub-etapas Detalhadas

### 🔵 Sub-etapa 06-01: Validar Endpoint Backend

**Objetivo:** Confirmar que `GET /api/Resultado/aluno/{alunoId}` está funcional e retorna dados no formato esperado.

**Ação:**
1. Abrir `FluenciaAPI.sln` em Visual Studio
2. Localizar `Fluencia.Api/Controllers/ResultadoController.cs`
3. Verificar:
   - ✅ Método `ListarPorAluno(int alunoId)` existe
   - ✅ Retorna `IActionResult` com `Ok(dados)`
   - ✅ Dados incluem `NivelIdentificado`, `TopicosDominados`, `TopicosPendentes`, `DataAvaliacao`
   - ✅ Sem autenticação adicional além de bearer token

**Critério de Sucesso:**
- Endpoint existe e é acessível sem alteração
- Retorna HTTP 200 com array de Resultado
- Dados incluem todos os campos necessários

**Validação de Teste:**
```bash
# Executar uma chamada manual (exemplar)
curl -X GET "https://localhost:7001/api/Resultado/aluno/1" \
  -H "Authorization: Bearer <token>"
# Resposta esperada: [{"id": 1, "alunoId": 1, "nivelIdentificado": "A1", ...}]
```

**Bloqueadores:** Nenhum esperado (já existe)

---

### 🔵 Sub-etapa 06-02: Verificar Desserialização JSON no Frontend

**Objetivo:** Testar desserialização de `TopicosDominados` e `TopicosPendentes` (armazenados como strings JSON).

**Ação:**
1. Criar arquivo de teste temporário: `FluenciaAPP/src/utils/testJSON.js`
2. Testar parsing:
   ```javascript
   const topicos = "[\"Present Simple\",\"Present Continuous\"]";
   const parsed = JSON.parse(topicos); // Deve retornar array
   console.log(parsed); // ["Present Simple", "Present Continuous"]
   ```
3. Validar tratamento de erro (tópicos inválidos/nulos)
4. Remover arquivo de teste após validação

**Critério de Sucesso:**
- JSON válido é parseado corretamente
- Valores nulos/vazios retornam `[]` sem erro
- try-catch funciona para JSON malformado

**Validação de Teste:**
```javascript
// Teste: JSON válido
const result = JSON.parse("[\"Item1\",\"Item2\"]");
expect(result).toEqual(["Item1", "Item2"]);

// Teste: JSON inválido (capturado)
try {
  JSON.parse("invalid");
} catch (e) {
  expect(e).toBeDefined(); // ✅ Erro capturado
}
```

**Bloqueadores:** Nenhum esperado (padrão JavaScript nativo)

---

### 🟢 Sub-etapa 06-03: Criar Service `resultado.js`

**Objetivo:** Implementar camada de serviço para chamadas à API de histórico.

**Ação:**
1. Criar arquivo: `FluenciaAPP/src/services/resultado.js`
2. Implementar função `obterHistorico(alunoId)`:
   ```javascript
   import axios from 'axios';

   const API_URL = process.env.REACT_APP_API_URL || 'https://localhost:7001';

   export const obterHistorico = async (alunoId) => {
     try {
       const response = await axios.get(
         `${API_URL}/api/Resultado/aluno/${alunoId}`,
         {
           headers: {
             'Authorization': `Bearer ${localStorage.getItem('authToken')}`
           }
         }
       );
       return response.data; // Array[Resultado]
     } catch (error) {
       console.error('Erro ao buscar histórico:', error);
       throw error;
     }
   };
   ```
3. Testar localmente: chamada bem-sucedida, erro de autenticação, timeout

**Critério de Sucesso:**
- Função exportada e testável
- Retorna array de Resultado ou lança erro
- Token incluído em headers

**Validação de Teste:**
```javascript
// Mock:
jest.mock('axios');
axios.get.mockResolvedValue({ data: [{...}, {...}] });

// Teste:
const resultado = await obterHistorico(1);
expect(resultado.length).toBe(2);
expect(axios.get).toHaveBeenCalledWith(
  `${API_URL}/api/Resultado/aluno/1`,
  expect.any(Object)
);
```

**Bloqueadores:** Nenhum (padrão Axios existente no projeto)

---

### 🟢 Sub-etapa 06-04: Criar Componente `PaginaHistorico.jsx`

**Objetivo:** Implementar componente React que lista histórico de tentativas com status comparativo.

**Ação:**
1. Criar arquivo: `FluenciaAPP/src/paginas/Historico/Historico.jsx`
2. Implementar estrutura:
   ```javascript
   import { useState, useEffect } from 'react';
   import { obterHistorico } from '../../services/resultado';
   import styles from './Historico.module.css';

   export default function PaginaHistorico({ aluno }) {
     const [historico, setHistorico] = useState([]);
     const [carregando, setCarregando] = useState(true);
     const [erro, setErro] = useState(null);

     useEffect(() => {
       if (!aluno?.id) {
         setErro('Aluno não autenticado');
         setCarregando(false);
         return;
       }

       const carregar = async () => {
         try {
           const dados = await obterHistorico(aluno.id);
           setHistorico(dados);
         } catch (err) {
           setErro(err.message || 'Erro ao carregar histórico');
         } finally {
           setCarregando(false);
         }
       };

       carregar();
     }, [aluno?.id]);

     if (carregando) return <div className={styles.container}>Carregando...</div>;
     if (erro) return <div className={styles.container}>Erro: {erro}</div>;

     return (
       <div className={styles.container}>
         <h1>Histórico de Tentativas</h1>
         {historico.length === 0 ? (
           <p>Nenhuma tentativa encontrada.</p>
         ) : (
           <div className={styles.lista}>
             {historico.map((resultado, index) => (
               <div key={resultado.id} className={styles.card}>
                 <h2>Tentativa {historico.length - index}</h2>
                 <p><strong>Data:</strong> {new Date(resultado.dataAvaliacao).toLocaleDateString()}</p>
                 <p><strong>Nível:</strong> {resultado.nivelIdentificado}</p>
                 
                 {/* Status Comparativo */}
                 {index < historico.length - 1 && (
                   <div className={styles.comparacao}>
                     <p><strong>Comparação:</strong> {compararNiveis(resultado, historico[index + 1])}</p>
                   </div>
                 )}

                 {/* Tópicos */}
                 <div className={styles.topicos}>
                   <h3>Tópicos Dominados</h3>
                   <ul>
                     {parseTopicos(resultado.topicosDominados).map((t, i) => (
                       <li key={i}>{t}</li>
                     ))}
                   </ul>
                 </div>

                 <div className={styles.topicos}>
                   <h3>Tópicos Pendentes</h3>
                   <ul>
                     {parseTopicos(resultado.topicosPendentes).map((t, i) => (
                       <li key={i}>{t}</li>
                     ))}
                   </ul>
                 </div>
               </div>
             ))}
           </div>
         )}
       </div>
     );
   }

   // Helper: Parsear JSON string
   function parseTopicos(jsonString) {
     try {
       return jsonString ? JSON.parse(jsonString) : [];
     } catch {
       return [];
     }
   }

   // Helper: Comparar níveis (CA-012)
   function compararNiveis(atual, anterior) {
     const niveis = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
     const idxAtual = niveis.indexOf(atual.nivelIdentificado);
     const idxAnterior = niveis.indexOf(anterior.nivelIdentificado);

     if (idxAtual > idxAnterior) return '📈 Melhorou!';
     if (idxAtual < idxAnterior) return '📉 Piorou';
     return '➡️ Manteve';
   }
   ```
3. Validar states: carregando, erro, dados vazios, dados completos
4. Testar parsing de JSON e comparação de níveis

**Critério de Sucesso:**
- Componente renderiza sem erro
- Estados (loading, erro, dados) funcionam corretamente
- JSON parse não quebra a UI
- Comparação de níveis exibe status correto

**Validação de Teste:**
```javascript
// Mock props:
render(<PaginaHistorico aluno={{ id: 1 }} />);

// Teste: Carregando
expect(screen.getByText('Carregando...')).toBeInTheDocument();

// Teste: Dados carregados
await waitFor(() => {
  expect(screen.getByText('Tentativa 1')).toBeInTheDocument();
});

// Teste: Comparação
expect(screen.getByText(/Melhorou|Piorou|Manteve/)).toBeInTheDocument();
```

**Bloqueadores:** Nenhum (padrão React do projeto)

---

### 🟡 Sub-etapa 06-05: Criar Estilos `Historico.module.css`

**Objetivo:** Estilizar componente PaginaHistorico seguindo padrão do projeto (CSS Modules, responsive).

**Ação:**
1. Criar arquivo: `FluenciaAPP/src/paginas/Historico/Historico.module.css`
2. Implementar estilos:
   ```css
   .container {
     max-width: 1200px;
     margin: 0 auto;
     padding: 20px;
     font-family: Arial, sans-serif;
   }

   .lista {
     display: flex;
     flex-direction: column;
     gap: 20px;
     margin-top: 20px;
   }

   .card {
     border: 1px solid #ddd;
     border-radius: 8px;
     padding: 16px;
     background-color: #f9f9f9;
     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
   }

   .card h2 {
     margin: 0 0 12px 0;
     font-size: 18px;
     color: #333;
   }

   .card p {
     margin: 8px 0;
     font-size: 14px;
     color: #555;
   }

   .comparacao {
     background-color: #fff3cd;
     border-left: 4px solid #ffc107;
     padding: 12px;
     margin: 12px 0;
     border-radius: 4px;
   }

   .topicos {
     margin-top: 16px;
   }

   .topicos h3 {
     font-size: 14px;
     margin: 8px 0 8px 0;
     color: #333;
   }

   .topicos ul {
     list-style: none;
     padding-left: 16px;
   }

   .topicos li {
     margin: 6px 0;
     font-size: 13px;
     color: #666;
   }

   .topicos li:before {
     content: "✓ ";
     color: #28a745;
     font-weight: bold;
     margin-right: 8px;
   }

   /* Responsive */
   @media (max-width: 768px) {
     .container {
       padding: 12px;
     }

     .card {
       padding: 12px;
     }

     .card h2 {
       font-size: 16px;
     }
   }
   ```
3. Validar responsividade (mobile, tablet, desktop)

**Critério de Sucesso:**
- Estilos aplicados sem quebra visual
- Componentes alinhados e espaçados corretamente
- Responsivo em 3 breakpoints (mobile, tablet, desktop)
- Comparação destaca corretamente em amarelo

**Validação de Teste:**
```javascript
// Teste visual:
const { container } = render(<PaginaHistorico aluno={{ id: 1 }} />);
expect(container.querySelector('.container')).toHaveClass('container');
expect(container.querySelector('.card')).toBeInTheDocument();

// Teste responsividade:
window.innerWidth = 500; // Mobile
// Verificar se layout se adapta
```

**Bloqueadores:** Nenhum (padrão CSS Modules do projeto)

---

### 🟡 Sub-etapa 06-06: Integrar Rota em App.jsx

**Objetivo:** Registrar componente PaginaHistorico na navegação e roteamento da aplicação.

**Ação:**
1. Abrir `FluenciaAPP/src/App.jsx`
2. Adicionar import:
   ```javascript
   import PaginaHistorico from './paginas/Historico/Historico';
   ```
3. Adicionar rota (se usando React Router):
   ```javascript
   <Route path="/historico" element={<PaginaHistorico aluno={alunoLogado} />} />
   ```
4. Ou adicionar link em menu de navegação:
   ```javascript
   <nav>
     <Link to="/historico">Histórico</Link>
   </nav>
   ```
5. Passar prop `aluno` corretamente do App para PaginaHistorico

**Critério de Sucesso:**
- Rota `/historico` acessível
- Componente recebe prop `aluno` corretamente
- Link em navegação funciona
- Sem erros de renderização

**Validação de Teste:**
```javascript
// Mock Router:
render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Teste navegação:
const link = screen.getByText('Histórico');
fireEvent.click(link);
expect(screen.getByText('Histórico de Tentativas')).toBeInTheDocument();
```

**Bloqueadores:** Nenhum (integração padrão)

---

### 🔴 Sub-etapa 06-07: Implementar Padrão de Callback (Decisão D1)

**Objetivo:** Escolher e implementar o padrão de atualização/refresh do histórico quando uma nova prova é realizada.

**Opções:**
1. **Context API:** Criar contexto global que trigga refresh
2. **localStorage + polling:** Verificar periodicamente se há novos dados
3. **Re-fetch no retorno:** Usuário volta para Histórico, chama `obterHistorico()` automaticamente
4. **Custom Hook:** Encapsular lógica de refresh em hook reutilizável

**Decisão Recomendada (MVP):**
- **Opção 3 (Re-fetch automático):** Mais simples, não requer backend em tempo real
- Implementar no `useEffect` de PaginaHistorico: sempre que página carregar, busca dados frescos
- Adicionar botão "Atualizar" para refresh manual (CA-014)

**Ação:**
1. Modificar Sub-etapa 06-04 (PaginaHistorico.jsx) se necessário:
   ```javascript
   const handleRefresh = async () => {
     setCarregando(true);
     try {
       const dados = await obterHistorico(aluno.id);
       setHistorico(dados);
     } catch (err) {
       setErro(err.message);
     } finally {
       setCarregando(false);
     }
   };

   return (
     <div className={styles.container}>
       <div className={styles.header}>
         <h1>Histórico de Tentativas</h1>
         <button onClick={handleRefresh} disabled={carregando}>
           {carregando ? 'Atualizando...' : 'Atualizar'}
         </button>
       </div>
       {/* ... resto do componente */}
     </div>
   );
   ```
2. Testar: clicar em "Atualizar" recarrega dados da API
3. **Nota:** Se necessário Context API no futuro, criar em Etapa 08 (Validação) ou posterior

**Critério de Sucesso:**
- Novo histórico aparece após uma nova prova ser realizada
- Botão "Atualizar" funciona manualmente
- Sem hard refresh necessário

**Validação de Teste:**
```javascript
// Teste: Botão atualizar dispara API
fireEvent.click(screen.getByText('Atualizar'));
await waitFor(() => {
  expect(obterHistorico).toHaveBeenCalledWith(1);
});
```

**Bloqueadores:** Nenhum (padrão simples, escalável depois)

---

### 🔴 Sub-etapa 06-08: Criar Testes Unitários + Integração

**Objetivo:** Implementar testes para validar comportamento do componente, serviço e helpers.

**Ação:**
1. Criar arquivo: `FluenciaAPP/src/__tests__/Historico.test.js`
2. Implementar testes:
   ```javascript
   import { render, screen, waitFor, fireEvent } from '@testing-library/react';
   import PaginaHistorico from '../paginas/Historico/Historico';
   import * as resultado from '../services/resultado';

   jest.mock('../services/resultado');

   describe('PaginaHistorico', () => {
     // CA-001: Componente renderiza
     test('renderiza título', () => {
       render(<PaginaHistorico aluno={{ id: 1 }} />);
       expect(screen.getByText('Histórico de Tentativas')).toBeInTheDocument();
     });

     // CA-002: Carregamento de dados
     test('carrega dados ao montar', async () => {
       resultado.obterHistorico.mockResolvedValue([
         {
           id: 1,
           alunoId: 1,
           nivelIdentificado: 'A1',
           topicosDominados: '[\"Present Simple\"]',
           topicosPendentes: '[\"Present Continuous\"]',
           dataAvaliacao: '2026-01-15'
         }
       ]);

       render(<PaginaHistorico aluno={{ id: 1 }} />);
       
       await waitFor(() => {
         expect(resultado.obterHistorico).toHaveBeenCalledWith(1);
       });
     });

     // CA-003: Erro de carregamento
     test('exibe erro quando API falha', async () => {
       resultado.obterHistorico.mockRejectedValue(new Error('Erro API'));

       render(<PaginaHistorico aluno={{ id: 1 }} />);

       await waitFor(() => {
         expect(screen.getByText(/Erro ao carregar/)).toBeInTheDocument();
       });
     });

     // CA-012: Comparação de níveis
     test('exibe status comparativo corretamente', async () => {
       resultado.obterHistorico.mockResolvedValue([
         { id: 2, nivelIdentificado: 'B1', dataAvaliacao: '2026-01-15' },
         { id: 1, nivelIdentificado: 'A1', dataAvaliacao: '2026-01-01' }
       ]);

       render(<PaginaHistorico aluno={{ id: 1 }} />);

       await waitFor(() => {
         expect(screen.getByText(/Melhorou/)).toBeInTheDocument();
       });
     });

     // CA-014: Botão atualizar
     test('atualiza dados ao clicar em Atualizar', async () => {
       resultado.obterHistorico.mockResolvedValue([]);

       const { rerender } = render(<PaginaHistorico aluno={{ id: 1 }} />);

       const botao = await screen.findByText('Atualizar');
       fireEvent.click(botao);

       await waitFor(() => {
         expect(resultado.obterHistorico).toHaveBeenCalledTimes(2);
       });
     });
   });
   ```
3. Executar: `npm test -- Historico.test.js`
4. Garantir 100% de cobertura ou próximo disso

**Critério de Sucesso:**
- Todos os 15 CAs cobertos por testes
- Cobertura > 80%
- Testes passam (exit code 0)

**Validação de Teste:**
```bash
npm test -- Historico.test.js --coverage
# Output esperado:
# PASS src/__tests__/Historico.test.js
# Coverage: Statements 85%, Branches 80%, Functions 90%, Lines 85%
```

**Bloqueadores:** Nenhum (Jest + React Testing Library já no projeto)

---

## 3. Resumo de Sub-etapas

| Sub-etapa | Descrição | Tempo Est. | Status |
|-----------|-----------|-----------|--------|
| 06-01 | Validar endpoint backend | 5 min | ⏳ Próxima |
| 06-02 | Testar desserialização JSON | 5 min | ⏳ |
| 06-03 | Criar service `resultado.js` | 10 min | ⏳ |
| 06-04 | Criar componente `PaginaHistorico.jsx` | 15 min | ⏳ |
| 06-05 | Criar estilos `Historico.module.css` | 8 min | ⏳ |
| 06-06 | Integrar rota em App.jsx | 5 min | ⏳ |
| 06-07 | Implementar callback/refresh (D1) | 7 min | ⏳ |
| 06-08 | Testes unitários + integração | 15 min | ⏳ |

**Total:** ~70 minutos

---

## 4. Decisões a Tomar na Execução (Etapa 07)

| ID | Decisão | Opções | Recomendação | Status |
|----|---------|--------|--------------|--------|
| **D1** | Padrão callback/refresh | Context API, localStorage polling, re-fetch, hook custom | Re-fetch automático (MVP) | ⏳ Na Sub-etapa 06-07 |
| **D2** | Reutilizar lógica de Resultado.jsx | Sim (DRY), Não (simples copiar) | Sim, criar helper se necessário | ⏳ Optional |

---

## 5. Verificações de Qualidade

Antes de finalizar a Etapa 06, confirmar:

✅ **Arquivos criados:**
- [ ] `src/services/resultado.js`
- [ ] `src/paginas/Historico/Historico.jsx`
- [ ] `src/paginas/Historico/Historico.module.css`
- [ ] `src/__tests__/Historico.test.js`

✅ **Backend sem alterações:**
- [ ] Endpoint GET /api/Resultado/aluno/{id} funciona (sub-etapa 06-01)
- [ ] Nenhum arquivo .NET modificado

✅ **Padrões seguidos:**
- [ ] Axios em resultado.js (como em outras services)
- [ ] CSS Modules em Historico.module.css (como outras páginas)
- [ ] useState/useEffect em Historico.jsx (padrão do projeto)
- [ ] Nomes: `PaginaHistorico.jsx`, `Historico.module.css` (consistência)

✅ **Testes passam:**
- [ ] `npm test -- Historico.test.js` → ✅ PASS
- [ ] Sem console warnings/errors

✅ **Nenhum bloqueador:**
- [ ] Token de autenticação acessível em localStorage
- [ ] API URL configurada em .env
- [ ] React Router disponível (se necessário)

---

## 6. Próximas Etapas (Etapa 07+)

**Etapa 07 (Execução):** Implementar as 8 sub-etapas conforme plano acima.

**Etapa 08 (Validação - opcional):** Validar com stakeholder se refresh manual + automático é suficiente.

**Etapa 09 (Review e Testes QA):** Revisão de código, testes end-to-end, casos de erro.

**Etapa 10 (Entrega):** Consolidação de código, merge para main, documentação de deploy.

---

## 📋 Decisão Necessária

**Questão:** Aprovar este plano de 8 sub-etapas para executar na Etapa 07?

**Resposta esperada:**
- ✅ "Pode continuar" → executa Etapa 07 imediatamente
- ⚠️ "Ajuste a decisão D1" → escolhe outra opção de callback antes de prosseguir
- 🛑 "Preciso de mudanças" → descreva, ajusto o plano

---

**Documento:** `06-plan.md`  
**Versão:** 1.0  
**Data:** 09 de Dezembro de 2026 (data de execução desta etapa)  
**Status:** ✅ Pronto para Etapa 07


