using Fluencia.Repositorio.Interfaces;
using FluenciaAPI.Dominio;
using Fluencia.Servicos.Interfaces;

namespace Fluencia.Servicos
{
    public class CertificadoService : ICertificadoService
    {
        private readonly ICertificadoRepositorio _certificadoRepositorio;
        private readonly IResultadoRepositorio _resultadoRepositorio;
        private readonly IAlunoRepositorio _alunoRepositorio;
        private readonly PDFService _pdfService;

        public CertificadoService(
            ICertificadoRepositorio certificadoRepositorio,
            IResultadoRepositorio resultadoRepositorio,
            IAlunoRepositorio alunoRepositorio,
            PDFService pdfService)
        {
            _certificadoRepositorio = certificadoRepositorio;
            _resultadoRepositorio = resultadoRepositorio;
            _alunoRepositorio = alunoRepositorio;
            _pdfService = pdfService;
        }

        public async Task<Certificado> GerarCertificado(int resultadoId)
        {
            try
            {
                // Buscar resultado
                var resultado = await _resultadoRepositorio.BuscarPorId(resultadoId);
                if (resultado == null)
                    throw new InvalidOperationException("Resultado não encontrado.");

                // Buscar aluno
                var aluno = await _alunoRepositorio.BuscarPorId(resultado.AlunoId);
                if (aluno == null)
                    throw new InvalidOperationException("Aluno não encontrado.");

                // Verificar se já existe certificado para este nível
                var certificadoExistente = await _certificadoRepositorio
                    .BuscarPorAlunoENivel(resultado.AlunoId, resultado.NivelIdentificado);

                if (certificadoExistente != null && !certificadoExistente.Revalidado)
                    return certificadoExistente;  // Reutilizar certificado existente

                // Gerar PDF
                var pdfBytes = _pdfService.GerarCertificado(
                    aluno.Nome,
                    resultado.NivelIdentificado,
                    DateTime.Now
                );

                // Criar entidade certificado
                var certificado = new Certificado
                {
                    AlunoId = resultado.AlunoId,
                    Nivel = resultado.NivelIdentificado,
                    PDFBytes = pdfBytes,
                    URLDownload = $"/api/certificados/{resultado.AlunoId}/{resultado.NivelIdentificado}",
                    DataEmissao = DateTime.Now,
                    DataValidade = DateTime.Now.AddYears(2),  // Válido por 2 anos
                    ResultadoId = resultadoId,
                    Revalidado = false
                };

                // Salvar no banco
                await _certificadoRepositorio.Adicionar(certificado);

                return certificado;
            }
            catch (Exception ex)
            {
                throw new Exception($"Erro ao gerar certificado: {ex.Message}", ex);
            }
        }

        public async Task<Certificado?> BuscarCertificado(int alunoId, string nivel)
        {
            return await _certificadoRepositorio.BuscarPorAlunoENivel(alunoId, nivel);
        }

        public async Task<List<Certificado>> ListarCertificadosDoAluno(int alunoId)
        {
            return await _certificadoRepositorio.ListarPorAluno(alunoId);
        }

        public async Task<byte[]> DownloadPDF(int alunoId, string nivel)
        {
            var certificado = await _certificadoRepositorio.BuscarPorAlunoENivel(alunoId, nivel);
            if (certificado == null)
                throw new InvalidOperationException("Certificado não encontrado.");

            return certificado.PDFBytes;
        }
    }
}
