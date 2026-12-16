/**
 * Historico.mock.js
 * Mock data para simular resposta da API em testes
 */

export const resultadoMockList = [
  {
    id: 2,
    alunoId: 1,
    nomeAluno: "João Silva",
    nivelIdentificado: "B1",
    topicosDominados: ["Present Simple", "Past Simple", "Present Continuous"],
    topicosPendentes: ["Present Perfect", "Past Perfect"],
    planoEstudos: "Foco em Present Perfect para consolidar B1",
    dataAvaliacao: "2026-01-15T10:30:00"
  },
  {
    id: 1,
    alunoId: 1,
    nomeAluno: "João Silva",
    nivelIdentificado: "A1",
    topicosDominados: ["Alphabet", "Numbers", "Colors"],
    topicosPendentes: ["Present Simple", "Past Simple", "Present Continuous"],
    planoEstudos: "Reforço em tempos verbais básicos",
    dataAvaliacao: "2026-01-01T14:00:00"
  }
];

export const resultadoMockEmpty = [];

export const resultadoMockError = new Error("Erro ao buscar histórico: timeout");

/**
 * Função para testar parseTopicos (já desserializado pelo backend)
 */
export const testParseTopicos = () => {
  // Caso 1: Array direto (backend serializado)
  const arrayDireto = ["Present Simple", "Past Simple"];
  console.log("Array direto:", arrayDireto);

  // Caso 2: String JSON (fallback)
  const stringJson = JSON.stringify(["Present Simple", "Past Simple"]);
  console.log("String JSON:", stringJson);

  // Caso 3: Nulo
  const nulo = null;
  console.log("Nulo:", nulo);

  // Caso 4: Vazio
  const vazio = "";
  console.log("Vazio:", vazio);
};

/**
 * Função para testar compararNiveis
 */
export const testCompararNiveis = () => {
  const niveis = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const casos = [
    { nome: "Melhorou", atual: 'B1', anterior: 'A1', esperado: 'Melhorou' },
    { nome: "Piorou", atual: 'A2', anterior: 'B1', esperado: 'Piorou' },
    { nome: "Manteve", atual: 'B1', anterior: 'B1', esperado: 'Manteve' }
  ];

  casos.forEach(caso => {
    const idxAtual = niveis.indexOf(caso.atual);
    const idxAnterior = niveis.indexOf(caso.anterior);

    let resultado = '';
    if (idxAtual > idxAnterior) resultado = 'Melhorou';
    if (idxAtual < idxAnterior) resultado = 'Piorou';
    if (idxAtual === idxAnterior) resultado = 'Manteve';

    const status = resultado === caso.esperado ? 'PASSOU' : 'FALHOU';
    console.log(`${status} ${caso.nome}: ${resultado}`);
  });
};

export default {
  resultadoMockList,
  resultadoMockEmpty,
  resultadoMockError,
  testParseTopicos,
  testCompararNiveis
};
