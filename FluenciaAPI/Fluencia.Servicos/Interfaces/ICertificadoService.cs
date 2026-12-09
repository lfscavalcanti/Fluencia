using FluenciaAPI.Dominio;

namespace Fluencia.Servicos.Interfaces
{
    public interface ICertificadoService
    {
        Task<Certificado> GerarCertificado(int resultadoId);
        Task<Certificado?> BuscarCertificado(int alunoId, string nivel);
        Task<List<Certificado>> ListarCertificadosDoAluno(int alunoId);
        Task<byte[]> DownloadPDF(int alunoId, string nivel);
    }
}
