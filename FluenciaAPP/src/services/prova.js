import { HttpClient } from './client';

export const provaService = {
  criarProvaDiagnostica: async (alunoId) => {
    const { data } = await HttpClient.post(`/api/prova/diagnostica?alunoId=${alunoId}`);
    return data;
  },
  criarProvaProgressao: async (alunoId) => {
    const { data } = await HttpClient.post(`/api/prova/progressao?alunoId=${alunoId}`);
    return data;
  },
  finalizarProva: async (provaId, respostas) => {
    const { data } = await HttpClient.post(`/api/prova/${provaId}/finalizar`, {
      respostas
    });
    return data;
  }
};
