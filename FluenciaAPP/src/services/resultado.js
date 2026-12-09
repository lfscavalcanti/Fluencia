import { HttpClient } from './client';

export const obterHistorico = async (alunoId) => {
  try {
    const response = await HttpClient.get(`/api/Resultado/aluno/${alunoId}`);
    return response.data || [];
  } catch (error) {
    console.error('Erro ao buscar histórico:', error);
    throw error;
  }
};

export default {
  obterHistorico
};
