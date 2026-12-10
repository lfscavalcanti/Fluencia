using Microsoft.EntityFrameworkCore;
using FluenciaAPI.Dominio;
using Fluencia.Repositorio.Interfaces;

namespace Fluencia.Repositorio
{
    public class QuestaoRepositorio : BaseRepositorio, IQuestaoRepositorio
    {
        public QuestaoRepositorio(FluenciaContexto contexto) : base(contexto)
        {
        }

        public async Task Adicionar(Questao questao)
        {
            questao.DataCriacao = DateTime.Now;
            questao.DataAtualizacao = DateTime.Now;
            await _contexto.Questoes.AddAsync(questao);
            await _contexto.SaveChangesAsync();
        }

        public async Task Atualizar(Questao questao)
        {
            questao.DataAtualizacao = DateTime.Now;
            _contexto.Questoes.Update(questao);
            await _contexto.SaveChangesAsync();
        }

        public async Task<Questao?> BuscarPorId(int id)
        {
            return await _contexto.Questoes.FindAsync(id);
        }

        public async Task<Questao?> BuscarPorIdEProfessor(int id, int professorId)
        {
            return await _contexto.Questoes
                .Where(q => q.Id == id && q.ProfessorId == professorId)
                .FirstOrDefaultAsync();
        }

        public async Task<List<Questao>> ListarTodos()
        {
            return await _contexto.Questoes
                .Where(q => q.Ativa)
                .OrderByDescending(q => q.DataCriacao)
                .ToListAsync();
        }

        public async Task<List<Questao>> ListarPorProfessor(int professorId)
        {
            return await _contexto.Questoes
                .Where(q => q.ProfessorId == professorId && q.Ativa)
                .OrderByDescending(q => q.DataCriacao)
                .ToListAsync();
        }

        public async Task DeletarSoft(int id)
        {
            var questao = await BuscarPorId(id);
            if (questao != null)
            {
                questao.Ativa = false;
                await Atualizar(questao);
            }
        }

        public async Task Remover(int id)
        {
            var questao = await BuscarPorId(id);
            if (questao != null)
            {
                _contexto.Questoes.Remove(questao);
                await _contexto.SaveChangesAsync();
            }
        }

        /// <summary>
        /// ✨ FL-004: Buscar questões por nível (para diagnóstico e progressão)
        /// </summary>
        public async Task<List<Questao>> BuscarPorNivel(string nivel, int quantidade, CancellationToken cancellationToken = default)
        {
            var questoes = await _contexto.Questoes
                .Where(q => q.Nivel == nivel && q.Ativa)
                .OrderBy(q => EF.Functions.Random())  // Aleatório
                .Take(quantidade)
                .ToListAsync(cancellationToken);

            return questoes;
        }
    }
}
