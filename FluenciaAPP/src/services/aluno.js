import { HttpClient } from './client';

export default {
  cadastrarAluno(nome, email) {
    return HttpClient.post('/api/Aluno/cadastrar', {
      nome: nome,
      email: email
    });
  },

  buscarPorEmail(email) {
    return HttpClient.get('/api/Aluno/buscar-por-email', { params: { email } });
  },

  obterResultados(alunoId) {
    return HttpClient.get(`/api/Resultado/aluno/${alunoId}`);
  }
};