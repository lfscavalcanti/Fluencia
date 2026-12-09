using Microsoft.AspNetCore.Mvc;
using Fluencia.Servicos.Interfaces;

namespace Fluencia.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CertificadoController : ControllerBase
    {
        private readonly ICertificadoService _certificadoService;

        public CertificadoController(ICertificadoService certificadoService)
        {
            _certificadoService = certificadoService;
        }

        // POST api/certificado/gerar/{resultadoId} - Gera novo certificado
        [HttpPost("gerar/{resultadoId}")]
        public async Task<IActionResult> GerarCertificado(int resultadoId)
        {
            try
            {
                var certificado = await _certificadoService.GerarCertificado(resultadoId);
                return Ok(new
                {
                    certificado.Id,
                    certificado.AlunoId,
                    certificado.Nivel,
                    certificado.DataEmissao,
                    certificado.DataValidade,
                    certificado.URLDownload
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET api/certificado/{alunoId}/{nivel} - Busca certificado específico
        [HttpGet("{alunoId}/{nivel}")]
        public async Task<IActionResult> BuscarCertificado(int alunoId, string nivel)
        {
            try
            {
                var certificado = await _certificadoService.BuscarCertificado(alunoId, nivel);
                if (certificado == null)
                    return NotFound("Certificado não encontrado.");

                return Ok(new
                {
                    certificado.Id,
                    certificado.AlunoId,
                    certificado.Nivel,
                    certificado.DataEmissao,
                    certificado.DataValidade
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET api/certificado/aluno/{alunoId} - Lista certificados do aluno
        [HttpGet("aluno/{alunoId}")]
        public async Task<IActionResult> ListarCertificadosDoAluno(int alunoId)
        {
            try
            {
                var certificados = await _certificadoService.ListarCertificadosDoAluno(alunoId);
                var lista = certificados.Select(c => new
                {
                    c.Id,
                    c.Nivel,
                    c.DataEmissao,
                    c.DataValidade,
                    c.URLDownload
                }).ToList();

                return Ok(lista);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET api/certificado/download/{alunoId}/{nivel} - Download PDF
        [HttpGet("download/{alunoId}/{nivel}")]
        public async Task<IActionResult> DownloadPDF(int alunoId, string nivel)
        {
            try
            {
                var pdfBytes = await _certificadoService.DownloadPDF(alunoId, nivel);
                return File(pdfBytes, "application/pdf", $"Certificado_{nivel}.pdf");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
