import axios from 'axios';

/**
 * ✨ FL-004: Serviço de Prova - Diagnóstico e Progressão
 */

const API = 'http://localhost:5177/api/prova';

export const provaService = {
  /**
   * Criar prova diagnóstica (1ª vez do aluno)
   * - 60 questões mistas
   * - Aleatórias
   */
  criarProvaDiagnostica: async (alunoId) => {
    try {
      const { data } = await axios.post(`${API}/diagnostica`);
      return data;
    } catch (error) {
      console.error('Erro ao criar prova diagnóstica:', error);
      throw error;
    }
  },

  /**
   * Criar prova de progressão (após diagnóstico)
   * - 20 questões do nível atual
   */
  criarProvaProgressao: async (alunoId) => {
    try {
      const { data } = await axios.post(`${API}/progressao`);
      return data;
    } catch (error) {
      console.error('Erro ao criar prova de progressão:', error);
      throw error;
    }
  },

  /**
   * Finalizar prova e obter resultado
   * - Calcula percentual
   * - Se diagnóstico: identifica nível
   * - Se progressão: avança ou repete nível
   */
  finalizarProva: async (provaId, respostaIds) => {
    try {
      const { data } = await axios.post(`${API}/${provaId}/finalizar`, {
        respostaIds
      });
      return data;
    } catch (error) {
      console.error('Erro ao finalizar prova:', error);
      throw error;
    }
  }
};
