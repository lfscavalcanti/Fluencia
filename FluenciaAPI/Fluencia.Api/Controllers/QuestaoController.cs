using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using FluenciaAPI.Dominio;
using Fluencia.Api.Models;
using Fluencia.Repositorio.Interfaces;
using Fluencia.Servicos.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace Fluencia.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Policy = "ProfessorComSenhaAtualizada")]
    [AutoValidateAntiforgeryToken]
    public class QuestaoController : ControllerBase
    {
        private readonly IQuestaoRepositorio _questaoRepositorio;
        private readonly IQuestaoService _questaoService;
        private readonly IExtracaoService _extracaoService;

        public QuestaoController(
            IQuestaoRepositorio questaoRepositorio,
            IQuestaoService questaoService,
            IExtracaoService extracaoService)
        {
            _questaoRepositorio = questaoRepositorio;
            _questaoService = questaoService;
            _extracaoService = extracaoService;
        }

        // GET api/questao/professor/{professorId} - Nova: Listar questões do professor
        [HttpGet]
        [Route("professor/{professorId}")]
        public async Task<IActionResult> ListarPorProfessor(int professorId)
        {
            try
            {
                var professorAutenticadoId = ObterProfessorAutenticadoId();
                if (professorId <= 0)
                    return BadRequest("ProfessorId inválido.");
                if (professorId != professorAutenticadoId)
                    return Forbid();

                var questoes = await _questaoService.ListarPorProfessor(professorAutenticadoId);
                return Ok(questoes);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // POST api/questao/criar - Nova: Criar questão
        [HttpPost]
        [Route("criar")]
        public async Task<IActionResult> Criar([FromBody] CriarQuestaoModel model)
        {
            try
            {
                var questao = new Questao
                {
                    ProfessorId = ObterProfessorAutenticadoId(),
                    Nivel = model.Nivel,
                    Topico = model.Topico,
                    Enunciado = model.Enunciado,
                    OpcaoA = model.OpcaoA,
                    OpcaoB = model.OpcaoB,
                    OpcaoC = model.OpcaoC,
                    OpcaoD = model.OpcaoD,
                    RespostaCorreta = model.RespostaCorreta,
                    Ativa = true
                };

                var questaoSalva = await _questaoService.Criar(questao);
                return Ok(questaoSalva);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // PUT api/questao/{id} - Nova: Editar questão
        [HttpPut]
        [Route("{id}")]
        public async Task<IActionResult> Editar(int id, [FromBody] EditarQuestaoModel model)
        {
            try
            {
                var professorId = ObterProfessorAutenticadoId();
                var questao = await _questaoService.BuscarPorIdEProfessor(id, professorId);
                if (questao == null)
                    return NotFound("Questão não encontrada.");

                questao.Nivel = model.Nivel ?? questao.Nivel;
                questao.Topico = model.Topico ?? questao.Topico;
                questao.Enunciado = model.Enunciado ?? questao.Enunciado;
                questao.OpcaoA = model.OpcaoA ?? questao.OpcaoA;
                questao.OpcaoB = model.OpcaoB ?? questao.OpcaoB;
                questao.OpcaoC = model.OpcaoC ?? questao.OpcaoC;
                questao.OpcaoD = model.OpcaoD ?? questao.OpcaoD;
                if (model.RespostaCorreta != '\0')
                    questao.RespostaCorreta = model.RespostaCorreta;

                var questaoAtualizada = await _questaoService.Atualizar(questao);
                return Ok(questaoAtualizada);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // DELETE api/questao/{id} - Nova: Deletar questão (soft delete)
        [HttpDelete]
        [Route("{id}")]
        public async Task<IActionResult> Deletar(int id)
        {
            try
            {
                var professorId = ObterProfessorAutenticadoId();
                var questao = await _questaoService.BuscarPorIdEProfessor(id, professorId);
                if (questao == null)
                    return NotFound("Questão não encontrada.");

                await _questaoService.DeletarSoft(id);
                return Ok("Questão deletada com sucesso.");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // POST api/questao/cadastrar - Existente
        [HttpPost]
        [Route("cadastrar")]
        public async Task<IActionResult> Cadastrar([FromBody] CadastrarQuestaoModel model)
        {
            try
            {
                var questao = new Questao
                {
                    ProfessorId = ObterProfessorAutenticadoId(),
                    Nivel = model.Nivel,
                    Topico = model.Topico,
                    Enunciado = model.Enunciado,
                    OpcaoA = model.OpcaoA,
                    OpcaoB = model.OpcaoB,
                    OpcaoC = model.OpcaoC,
                    OpcaoD = model.OpcaoD,
                    OpcaoE = string.IsNullOrWhiteSpace(model.OpcaoE) ? "Não sei responder" : model.OpcaoE,
                    RespostaCorreta = model.RespostaCorreta
                };

                await _questaoRepositorio.Adicionar(questao);
                return Ok(questao);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // POST api/questao/upload - Existente
        [HttpPost]
        [Route("upload")]
        public async Task<IActionResult> Upload(IFormFile arquivo)
        {
            if (arquivo == null || arquivo.Length == 0)
                return BadRequest("Nenhum arquivo enviado.");

            try
            {
                using var stream = arquivo.OpenReadStream();
                int quantidade = await _extracaoService.ExtrairQuestoes(stream, arquivo.FileName);
                return Ok(new { Mensagem = $"{quantidade} questão(ões) importada(s) com sucesso!" });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET api/questao/listar - Existente
        [HttpGet]
        [Route("listar")]
        public async Task<IActionResult> ListarTodos()
        {
            try
            {
                var questoes = await _questaoService.ListarPorProfessor(ObterProfessorAutenticadoId());
                return Ok(questoes);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET api/questao/obter/{id} - Existente
        [HttpGet]
        [Route("obter/{id}")]
        public async Task<IActionResult> ObterPorId(int id)
        {
            try
            {
                var questao = await _questaoService.BuscarPorIdEProfessor(
                    id,
                    ObterProfessorAutenticadoId());

                if (questao == null)
                    return NotFound("Questão não encontrada.");

                return Ok(questao);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // DELETE api/questao/remover/{id} - Existente
        [HttpDelete]
        [Route("remover/{id}")]
        public async Task<IActionResult> Remover(int id)
        {
            try
            {
                var questao = await _questaoService.BuscarPorIdEProfessor(
                    id,
                    ObterProfessorAutenticadoId());
                if (questao == null)
                    return NotFound("Questão não encontrada.");

                await _questaoRepositorio.Remover(id);
                return Ok("Questão removida com sucesso.");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        private int ObterProfessorAutenticadoId()
        {
            return int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var professorId)
                ? professorId
                : 0;
        }
    }
}
