using System.Threading.Tasks;
using System.Security.Claims;
using Fluencia.Dominio.Entidades;
using Fluencia.Api.Models;
using Fluencia.Repositorio.Interfaces;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Fluencia.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [AutoValidateAntiforgeryToken]
    public class ProfessorController : ControllerBase
    {
        private const string PasswordHashPrefix = "v1:";
        private const string PrimeiroAcessoClaim = "PrimeiroAcesso";
        private readonly IProfessorRepositorio _repositorio;
        private readonly IPasswordHasher<Professor> _passwordHasher;
        private readonly IAntiforgery _antiforgery;

        public ProfessorController(
            IProfessorRepositorio repositorio,
            IPasswordHasher<Professor> passwordHasher,
            IAntiforgery antiforgery)
        {
            _repositorio = repositorio;
            _passwordHasher = passwordHasher;
            _antiforgery = antiforgery;
        }

        [AllowAnonymous]
        [HttpGet("csrf-token")]
        public IActionResult ObterTokenAntifalsificacao()
        {
            var tokens = _antiforgery.GetAndStoreTokens(HttpContext);
            if (tokens.RequestToken == null)
                throw new InvalidOperationException("Não foi possível gerar o token antifalsificação.");

            return Ok(new CsrfTokenResponse(tokens.RequestToken));
        }

        [HttpPost("cadastrar")]
        [Authorize(Policy = "ProfessorComSenhaAtualizada")]
        public async Task<IActionResult> Cadastrar([FromBody] CadastrarProfessorModel model)
        {
            if (string.IsNullOrWhiteSpace(model.Nome))
            {
                return BadRequest("O nome do professor é obrigatório.");
            }

            var professor = new Professor
            {
                Nome = model.Nome.Trim()
            };
            professor.Senha = CriarHashSenha(professor, "1111");

            var professorCriado = await _repositorio.CadastrarAsync(professor);

            return Ok(new
            {
                mensagem = "Professor cadastrado com sucesso!",
                id = professorCriado.Id,
                codigo = professorCriado.Codigo,
                nome = professorCriado.Nome,
                primeiroAcesso = professorCriado.PrimeiroAcesso
            });
        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login([FromBody] LoginProfessorModel model)
        {
            if (string.IsNullOrWhiteSpace(model.Codigo) || string.IsNullOrWhiteSpace(model.Senha))
                return Unauthorized("Código de acesso ou senha inválidos.");

            var professor = await _repositorio.ObterPorCodigoAsync(model.Codigo);

            if (professor == null || !await VerificarSenhaAsync(professor, model.Senha))
            {
                return Unauthorized("Código de acesso ou senha inválidos.");
            }

            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                CriarPrincipal(professor));

            return Ok(new
            {
                id = professor.Id,
                codigo = professor.Codigo,
                nome = professor.Nome,
                primeiroAcesso = professor.PrimeiroAcesso
            });
        }

        [HttpPost("logout")]
        [Authorize(Roles = "Professor")]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return NoContent();
        }

        [HttpPut("alterar-senha")]
        [Authorize(Roles = "Professor")]
        public async Task<IActionResult> AlterarSenha([FromBody] AlterarSenhaModel model)
        {
            if (model.NovaSenha == null ||
                model.NovaSenha.Length != 4 ||
                model.NovaSenha.Any(caractere => caractere < '0' || caractere > '9'))
            {
                return BadRequest("A nova senha deve conter exatamente 4 dígitos.");
            }

            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var professorId))
                return Unauthorized();

            var professor = await _repositorio.ObterPorCodigoAsync(User.Identity?.Name ?? string.Empty);
            if (professor == null || professor.Id != professorId)
                return Unauthorized();

            var atualizado = await _repositorio.AlterarSenhaAsync(
                professorId,
                CriarHashSenha(professor, model.NovaSenha));

            if (!atualizado)
            {
                return NotFound("Professor não encontrado.");
            }

            var claims = User.Claims
                .Where(claim => claim.Type != PrimeiroAcessoClaim)
                .Append(new Claim(PrimeiroAcessoClaim, "false"));
            var identidade = new ClaimsIdentity(
                claims,
                CookieAuthenticationDefaults.AuthenticationScheme);
            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(identidade));

            return Ok(new { mensagem = "Senha alterada com sucesso!" });
        }

        private string CriarHashSenha(Professor professor, string senha)
        {
            return PasswordHashPrefix + _passwordHasher.HashPassword(professor, senha);
        }

        private async Task<bool> VerificarSenhaAsync(Professor professor, string senha)
        {
            if (professor.Senha.StartsWith(PasswordHashPrefix, StringComparison.Ordinal))
            {
                var hash = professor.Senha.Substring(PasswordHashPrefix.Length);
                var resultado = _passwordHasher.VerifyHashedPassword(professor, hash, senha);
                if (resultado == PasswordVerificationResult.Failed)
                    return false;

                if (resultado == PasswordVerificationResult.SuccessRehashNeeded)
                {
                    await _repositorio.AtualizarSenhaHashAsync(
                        professor.Id,
                        CriarHashSenha(professor, senha));
                }

                return true;
            }

            if (!string.Equals(professor.Senha, senha, StringComparison.Ordinal))
                return false;

            await _repositorio.AtualizarSenhaHashAsync(
                professor.Id,
                CriarHashSenha(professor, senha));
            return true;
        }

        private static ClaimsPrincipal CriarPrincipal(Professor professor)
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, professor.Id.ToString()),
                new Claim(ClaimTypes.Name, professor.Codigo),
                new Claim(ClaimTypes.Role, "Professor"),
                new Claim(PrimeiroAcessoClaim, professor.PrimeiroAcesso ? "true" : "false")
            };

            return new ClaimsPrincipal(new ClaimsIdentity(
                claims,
                CookieAuthenticationDefaults.AuthenticationScheme));
        }
    }
}