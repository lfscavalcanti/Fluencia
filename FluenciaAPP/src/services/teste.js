import { HttpClient } from './client';

export default {
  obterQuestoes() {
    return HttpClient.get('/api/Teste/questoes');
  },

  responderProva(alunoId, respostas) {
    return HttpClient.post(`/api/Teste/responder/${alunoId}`, respostas);
  }
};