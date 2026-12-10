using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Fluencia.Servicos.Interfaces;
using FluenciaAPI.Api.Models;

namespace FluenciaAPI.Api.Controllers
{
    /// <summary>
    /// ✨ FL-004: Controller de Prova com Diagnóstico e Progressão
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ProvaController : ControllerBase
    {
        private readonly IProvaService _provaService;

        public ProvaController(IProvaService provaService)
        {
            _provaService = provaService;
        }

        /// <summary>
        /// POST /api/prova/diagnostica
        /// Criar prova diagnóstica (1ª vez do aluno)
        /// </summary>
        [HttpPost("diagnostica")]
        public async Task<IActionResult> CriarProvaDiagnostica(CancellationToken cancellationToken)
        {
            try
            {
                // ⚠️ TODO: Extrair alunoId do JWT token
                var alunoId = int.Parse(User.FindFirst("alunoId")?.Value ?? "0");
                if (alunoId <= 0)
                    return Unauthorized("Aluno não identificado");

                var prova = await _provaService.CriarProvaDiagnostica(alunoId, cancellationToken);
                return Ok(prova);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
        }

        /// <summary>
        /// POST /api/prova/progressao
        /// Criar prova de progressão (após diagnóstico)
        /// </summary>
        [HttpPost("progressao")]
        public async Task<IActionResult> CriarProvaProgressao(CancellationToken cancellationToken)
        {
            try
            {
                var alunoId = int.Parse(User.FindFirst("alunoId")?.Value ?? "0");
                if (alunoId <= 0)
                    return Unauthorized("Aluno não identificado");

                var prova = await _provaService.CriarProvaProgressao(alunoId, cancellationToken);
                return Ok(prova);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
        }

        /// <summary>
        /// POST /api/prova/{provaId}/finalizar
        /// Finalizar prova e calcular resultado + progressão de nível
        /// </summary>
        [HttpPost("{provaId}/finalizar")]
        public async Task<IActionResult> FinalizarProva(int provaId, [FromBody] FinalizarProvaModel model, CancellationToken cancellationToken)
        {
            try
            {
                if (model?.RespostaIds == null || model.RespostaIds.Count == 0)
                    return BadRequest(new { erro = "Nenhuma resposta fornecida" });

                var resultado = await _provaService.FinalizarProva(provaId, model.RespostaIds, cancellationToken);
                return Ok(resultado);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
        }
    }
}
