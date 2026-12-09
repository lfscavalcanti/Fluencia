import { HttpClient } from './client';

export const listarPorProfessor = async (professorId) => {
  try {
    const response = await HttpClient.get(`/api/questao/professor/${professorId}`);
    return response.data || [];
  } catch (error) {
    console.error('Erro ao listar questões:', error);
    throw error;
  }
};

export const criar = async (questao) => {
  try {
    const response = await HttpClient.post('/api/questao/criar', questao);
    return response.data;
  } catch (error) {
    console.error('Erro ao criar questão:', error);
    throw error;
  }
};

export const editar = async (id, questao) => {
  try {
    const response = await HttpClient.put(`/api/questao/${id}`, questao);
    return response.data;
  } catch (error) {
    console.error('Erro ao editar questão:', error);
    throw error;
  }
};

export const deletar = async (id, professorId) => {
  try {
    const response = await HttpClient.delete(`/api/questao/${id}?professorId=${professorId}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao deletar questão:', error);
    throw error;
  }
};

export default {
  listarPorProfessor,
  criar,
  editar,
  deletar
};
