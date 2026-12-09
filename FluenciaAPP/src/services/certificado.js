import { HttpClient } from './client';

export const gerarCertificado = async (resultadoId) => {
  try {
    const response = await HttpClient.post(`/api/certificado/gerar/${resultadoId}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao gerar certificado:', error);
    throw error;
  }
};

export const buscarCertificado = async (alunoId, nivel) => {
  try {
    const response = await HttpClient.get(`/api/certificado/${alunoId}/${nivel}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar certificado:', error);
    throw error;
  }
};

export const listarCertificados = async (alunoId) => {
  try {
    const response = await HttpClient.get(`/api/certificado/aluno/${alunoId}`);
    return response.data || [];
  } catch (error) {
    console.error('Erro ao listar certificados:', error);
    throw error;
  }
};

export const downloadPDF = async (alunoId, nivel) => {
  try {
    const response = await HttpClient.get(
      `/api/certificado/download/${alunoId}/${nivel}`,
      { responseType: 'blob' }
    );
    
    // Criar URL do blob e baixar
    const url = window.URL.createObjectURL(response.data);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Certificado_${nivel}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Erro ao baixar certificado:', error);
    throw error;
  }
};

export default {
  gerarCertificado,
  buscarCertificado,
  listarCertificados,
  downloadPDF
};
