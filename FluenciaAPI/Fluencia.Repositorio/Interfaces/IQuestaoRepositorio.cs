using FluenciaAPI.Dominio;

namespace Fluencia.Repositorio.Interfaces
{
    public interface IQuestaoRepositorio
    {
        Task Adicionar(Questao questao);
        Task Atualizar(Questao questao);
        Task<Questao?> BuscarPorId(int id);
        Task<Questao?> BuscarPorIdEProfessor(int id, int professorId);
        Task<List<Questao>> ListarTodos();
        Task<List<Questao>> ListarPorProfessor(int professorId);
        Task DeletarSoft(int id);
        Task Remover(int id);
    }
}