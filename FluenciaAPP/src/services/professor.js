import { HttpClient, refreshCsrfToken } from './client';

export default {
  async login(codigo, senha) {
    const response = await HttpClient.post('/api/Professor/login', {
      codigo: codigo,
      senha: senha
    });
    await refreshCsrfToken();
    return response;
  },

  async alterarSenha(novaSenha) {
    const response = await HttpClient.put('/api/Professor/alterar-senha', {
      novaSenha: novaSenha
    });
    await refreshCsrfToken();
    return response;
  },

  async logout() {
    const response = await HttpClient.post('/api/Professor/logout');
    await refreshCsrfToken();
    return response;
  },

  listarAlunos() {
    return HttpClient.get('/api/Aluno/listar');
  },

  obterResultadosAluno(alunoId) {
    return HttpClient.get(`/api/Resultado/professor/aluno/${alunoId}`);
  },

  cadastrarQuestao(dados) {
    return HttpClient.post('/api/Questao/cadastrar', dados);
  }
};