import { HttpClient } from './client';

export default {
  login(codigo, senha) {
    return HttpClient.post('/api/Professor/login', {
      codigo: codigo,
      senha: senha
    });
  },

  alterarSenha(id, novaSenha) {
    return HttpClient.put('/api/Professor/alterar-senha', {
      id: id,
      novaSenha: novaSenha
    });
  },

  listarAlunos() {
    return HttpClient.get('/api/Aluno/listar');
  },

  obterResultadosAluno(alunoId) {
    return HttpClient.get(`/api/Resultado/aluno/${alunoId}`);
  },

  cadastrarQuestao(dados) {
    return HttpClient.post('/api/Questao/cadastrar', dados);
  }
};