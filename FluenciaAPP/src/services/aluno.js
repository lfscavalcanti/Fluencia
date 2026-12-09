import { HttpClient } from './client';

export default {
  cadastrarAluno(nome, email) {
    return HttpClient.post('/api/Aluno/cadastrar', {
      nome: nome,
      email: email
    });
  },

  listarAlunos() {
    return HttpClient.get('/api/Aluno/listar');
  },

  obterResultados(alunoId) {
    return HttpClient.get(`/api/Resultado/aluno/${alunoId}`);
  }
};