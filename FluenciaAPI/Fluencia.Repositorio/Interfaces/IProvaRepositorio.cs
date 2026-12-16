using FluenciaAPI.Dominio;

namespace Fluencia.Repositorio.Interfaces
{
    public interface IProvaRepositorio
    {
        Task Adicionar(Prova prova);
        Task Atualizar(Prova prova);
        Task<Prova?> BuscarPorId(int id);
    }
}
