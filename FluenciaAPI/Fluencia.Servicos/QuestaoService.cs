using Fluencia.Repositorio.Interfaces;
using FluenciaAPI.Dominio;
using Fluencia.Servicos.Interfaces;

namespace Fluencia.Servicos
{
    public class QuestaoService : IQuestaoService
    {
        private readonly IQuestaoRepositorio _questaoRepositorio;

        public QuestaoService(IQuestaoRepositorio questaoRepositorio)
        {
            _questaoRepositorio = questaoRepositorio;
        }

        public async Task<Questao> Criar(Questao questao)
        {
            try
            {
                ValidarQuestao(questao);
                ValidarOpcoesDuplicadas(questao);
                await _questaoRepositorio.Adicionar(questao);
                return questao;
            }
            catch (Exception ex)
            {
                throw new Exception($"Erro ao criar questão: {ex.Message}", ex);
            }
        }

        public async Task<Questao> Atualizar(Questao questao)
        {
            try
            {
                ValidarQuestao(questao);
                ValidarOpcoesDuplicadas(questao);
                await _questaoRepositorio.Atualizar(questao);
                return questao;
            }
            catch (Exception ex)
            {
                throw new Exception($"Erro ao atualizar questão: {ex.Message}", ex);
            }
        }

        public async Task<Questao?> BuscarPorId(int id)
        {
            return await _questaoRepositorio.BuscarPorId(id);
        }

        public async Task<Questao?> BuscarPorIdEProfessor(int id, int professorId)
        {
            return await _questaoRepositorio.BuscarPorIdEProfessor(id, professorId);
        }

        public async Task<List<Questao>> ListarPorProfessor(int professorId)
        {
            return await _questaoRepositorio.ListarPorProfessor(professorId);
        }

        public async Task Deletar(int id)
        {
            await _questaoRepositorio.Remover(id);
        }

        public async Task DeletarSoft(int id)
        {
            await _questaoRepositorio.DeletarSoft(id);
        }

        private void ValidarQuestao(Questao questao)
        {
            if (string.IsNullOrWhiteSpace(questao.Enunciado))
                throw new ArgumentException("Enunciado é obrigatório.");

            if (questao.Enunciado.Length > 1000)
                throw new ArgumentException("Enunciado não pode exceder 1000 caracteres.");

            if (string.IsNullOrWhiteSpace(questao.OpcaoA) || string.IsNullOrWhiteSpace(questao.OpcaoB) ||
                string.IsNullOrWhiteSpace(questao.OpcaoC) || string.IsNullOrWhiteSpace(questao.OpcaoD))
                throw new ArgumentException("Todas as 4 opções são obrigatórias.");

            if (questao.OpcaoA.Length > 500 || questao.OpcaoB.Length > 500 || 
                questao.OpcaoC.Length > 500 || questao.OpcaoD.Length > 500)
                throw new ArgumentException("Opções não podem exceder 500 caracteres.");

            if (!char.IsLetter(questao.RespostaCorreta) || 
                (questao.RespostaCorreta != 'A' && questao.RespostaCorreta != 'B' && 
                 questao.RespostaCorreta != 'C' && questao.RespostaCorreta != 'D'))
                throw new ArgumentException("Resposta correta deve ser A, B, C ou D.");

            if (string.IsNullOrWhiteSpace(questao.Nivel))
                throw new ArgumentException("Nível é obrigatório.");

            if (string.IsNullOrWhiteSpace(questao.Topico))
                throw new ArgumentException("Tópico é obrigatório.");

            if (questao.ProfessorId <= 0)
                throw new ArgumentException("ProfessorId é inválido.");
        }

        private void ValidarOpcoesDuplicadas(Questao questao)
        {
            var opcoes = new[] { questao.OpcaoA, questao.OpcaoB, questao.OpcaoC, questao.OpcaoD };
            var opcoesSemDuplicatas = new HashSet<string>(opcoes);

            if (opcoesSemDuplicatas.Count != opcoes.Length)
                throw new ArgumentException("Opções não podem ser duplicadas.");
        }
    }
}
