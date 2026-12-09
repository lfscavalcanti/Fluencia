using FluenciaAPI.Dominio;

namespace Fluencia.Servicos.Interfaces
{
    public interface IQuestaoService
    {
        Task<Questao> Criar(Questao questao);
        Task<Questao> Atualizar(Questao questao);
        Task<Questao?> BuscarPorId(int id);
        Task<Questao?> BuscarPorIdEProfessor(int id, int professorId);
        Task<List<Questao>> ListarPorProfessor(int professorId);
        Task Deletar(int id);
        Task DeletarSoft(int id);
    }
}
