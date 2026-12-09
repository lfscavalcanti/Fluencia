using FluenciaAPI.Dominio;

namespace Fluencia.Repositorio.Interfaces
{
    public interface ICertificadoRepositorio
    {
        Task Adicionar(Certificado certificado);
        Task Atualizar(Certificado certificado);
        Task<Certificado?> BuscarPorId(int id);
        Task<Certificado?> BuscarPorAlunoENivel(int alunoId, string nivel);
        Task<List<Certificado>> ListarTodos();
        Task<List<Certificado>> ListarPorAluno(int alunoId);
        Task<bool> ExisteParaAlunoENivel(int alunoId, string nivel);
    }
}
