using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using FluenciaAPI.Dominio;
using Fluencia.Api.Models;
using Fluencia.Repositorio.Interfaces;

namespace Fluencia.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [AutoValidateAntiforgeryToken]
    public class AlunoController : ControllerBase
    {
        private readonly IAlunoRepositorio _alunoRepositorio;

        public AlunoController(IAlunoRepositorio alunoRepositorio)
        {
            _alunoRepositorio = alunoRepositorio;
        }

        // POST api/aluno/cadastrar
        [HttpPost("cadastrar")]
        [AllowAnonymous]
        public async Task<IActionResult> Cadastrar([FromBody] CadastrarAlunoModel model)
        {
            if (string.IsNullOrWhiteSpace(model.Nome) || string.IsNullOrWhiteSpace(model.Email))
            {
                return BadRequest("Nome e E-mail são obrigatórios.");
            }

            // 1. Verifica se já existe um aluno com esse e-mail cadastrado
            var alunos = await _alunoRepositorio.ListarTodos();
            var alunoExistente = alunos.FirstOrDefault(a => a.Email.Trim().ToLower() == model.Email.Trim().ToLower());

            if (alunoExistente != null)
            {
                // Opção A: Bloqueia e avisa que o e-mail já está em uso!
                return BadRequest("Este e-mail já está cadastrado no sistema.");
            }

            // 2. Se não existe, cria o novo aluno
            var aluno = new Aluno
            {
                Nome = model.Nome.Trim(),
                Email = model.Email.Trim(),
                DataCadastro = DateTime.Now
            };

            await _alunoRepositorio.Adicionar(aluno);
            return Ok(aluno);
        }

        [HttpGet("buscar-por-email")]
        [AllowAnonymous]
        public async Task<IActionResult> BuscarPorEmail([FromQuery] string email)
        {
            if (string.IsNullOrWhiteSpace(email))
                return BadRequest("E-mail é obrigatório.");

            var aluno = await _alunoRepositorio.BuscarPorEmail(email);
            return aluno == null ? NotFound("Nenhum aluno encontrado com este e-mail.") : Ok(aluno);
        }

        // GET api/aluno/listar
        [HttpGet]
        [Route("listar")]
        [Authorize(Policy = "ProfessorComSenhaAtualizada")]
        public async Task<IActionResult> ListarTodos()
        {
            try
            {
                var alunos = await _alunoRepositorio.ListarTodos();
                return Ok(alunos);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET api/aluno/obter/{id}
        [HttpGet]
        [Route("obter/{id}")]
        [Authorize(Policy = "ProfessorComSenhaAtualizada")]
        public async Task<IActionResult> ObterPorId(int id)
        {
            try
            {
                var aluno = await _alunoRepositorio.BuscarPorId(id);

                if (aluno == null)
                    return NotFound("Aluno não encontrado.");

                return Ok(aluno);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        // Endpoints Dapper        

        // PUT api/aluno/atualizar-email
        [HttpPut]
        [Route("atualizar-email")]
        [Authorize(Policy = "ProfessorComSenhaAtualizada")]
        public async Task<IActionResult> AtualizarEmail(int id, [FromBody] string novoEmail)
        {
            try
            {
                await _alunoRepositorio.AtualizarEmailViaProcedure(id, novoEmail);
                return Ok("E-mail atualizado com sucesso via Stored Procedure!");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET api/aluno/view
        [HttpGet]
        [Route("view")]
        [Authorize(Policy = "ProfessorComSenhaAtualizada")]
        public async Task<IActionResult> ListarViaView()
        {
            try
            {
                var alunos = await _alunoRepositorio.ListarAlunosViaView();
                return Ok(alunos);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET api/aluno/nome-funcao/{id}
        [HttpGet]
        [Route("nome-funcao/{id}")]
        [Authorize(Policy = "ProfessorComSenhaAtualizada")]
        public async Task<IActionResult> ObterNomeFuncao(int id)
        {
            try
            {
                var nome = await _alunoRepositorio.ObterNomeAlunoViaFunction(id);
                return Ok(new { AlunoId = id, Nome = nome });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}