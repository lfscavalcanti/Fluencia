using Microsoft.AspNetCore.Mvc;
using Fluencia.Servicos.Interfaces;
using FluenciaAPI.Dominio;
using FluenciaAPI.Api.Models;

namespace FluenciaAPI.Api.Controllers
{
    /// <summary>
    /// FL-004: Controller de Prova com Diagnóstico e Progressão
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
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
                var alunoId = int.Parse(Request.Query["alunoId"].FirstOrDefault() ?? "0");
                if (alunoId <= 0)
                    return Unauthorized("Aluno não identificado");

                var prova = await _provaService.CriarProvaDiagnostica(alunoId, cancellationToken);
                return Ok(MapearProva(prova));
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
                var alunoId = int.Parse(Request.Query["alunoId"].FirstOrDefault() ?? "0");
                if (alunoId <= 0)
                    return Unauthorized("Aluno não identificado");

                var prova = await _provaService.CriarProvaProgressao(alunoId, cancellationToken);
                return Ok(MapearProva(prova));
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
                if (model?.Respostas == null || model.Respostas.Count == 0)
                    return BadRequest(new { erro = "Nenhuma resposta fornecida" });

                var respostas = model.Respostas.ToDictionary(
                    r => r.QuestaoId,
                    r => char.ToUpperInvariant(r.OpcaoEscolhida));
                var resultado = await _provaService.FinalizarProva(provaId, respostas, cancellationToken);
                return Ok(resultado);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { erro = ex.Message });
            }
        }

        private static ProvaResponseModel MapearProva(Prova prova)
        {
            return new ProvaResponseModel
            {
                Id = prova.Id,
                AlunoId = prova.AlunoId,
                TipoProva = prova.TipoProva,
                NivelProva = prova.NivelProva,
                DataCriacao = prova.DataCriacao,
                DataFinalizacao = prova.DataFinalizacao,
                QuantidadeQuestoes = prova.QuantidadeQuestoes,
                Questoes = (prova.Questoes ?? Array.Empty<Questao>())
                    .Select(questao => new QuestaoProvaResponseModel
                    {
                        Id = questao.Id,
                        Nivel = questao.Nivel,
                        Topico = questao.Topico,
                        Enunciado = questao.Enunciado,
                        OpcaoA = questao.OpcaoA,
                        OpcaoB = questao.OpcaoB,
                        OpcaoC = questao.OpcaoC,
                        OpcaoD = questao.OpcaoD,
                        OpcaoE = questao.OpcaoE
                    })
                    .ToList()
            };
        }
    }
}
