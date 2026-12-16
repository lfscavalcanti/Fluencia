using System.Net.Http;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using Fluencia.Repositorio.Interfaces;
using FluenciaAPI.Dominio;
using Fluencia.Servicos.Interfaces;

namespace Fluencia.Servicos
{
    public class PlanoService : IPlanoService
    {
        private readonly IAiService _aiService;
        private readonly IResultadoRepositorio _resultadoRepositorio;
        private readonly IAlunoRepositorio _alunoRepositorio;

        public PlanoService(
            IAiService aiService,
            IResultadoRepositorio resultadoRepositorio,
            IAlunoRepositorio alunoRepositorio)
        {
            _aiService = aiService;
            _resultadoRepositorio = resultadoRepositorio;
            _alunoRepositorio = alunoRepositorio;
        }

        public async Task GerarPlano(Resultado resultado)
        {
            var aluno = await _alunoRepositorio.BuscarPorId(resultado.AlunoId);
            var pendentes = JsonSerializer.Deserialize<List<string>>(resultado.TopicosPendentes) ?? new List<string>();

            try
            {
                var topicos = string.Join(", ", pendentes.Take(12));
                string prompt =
                    "Crie um plano de estudos de inglês em português com exatamente 4 semanas e no máximo 200 palavras no total. " +
                    "Retorne um objeto JSON com a propriedade semanas, contendo 4 objetos com numero (1 a 4) e atividades (array com 1 ou 2 frases curtas). " +
                    "Não inclua propriedades extras, introdução, conclusão ou texto fora do JSON. " +
                    $"Aluno: {aluno?.Nome ?? "Aluno"}. Nível CEFR: {resultado.NivelIdentificado}. " +
                    $"Foque nestes tópicos onde o aluno teve dúvidas ou errou: {topicos}. " +
                    "As atividades devem ser práticas, curtas e objetivas.";

                var schema = JsonSerializer.SerializeToElement(new
                {
                    type = "object",
                    properties = new
                    {
                        semanas = new
                        {
                            type = "array",
                            minItems = 4,
                            maxItems = 4,
                            items = new
                            {
                                type = "object",
                                properties = new
                                {
                                    numero = new { type = "integer" },
                                    atividades = new
                                    {
                                        type = "array",
                                        minItems = 1,
                                        maxItems = 2,
                                        items = new { type = "string" }
                                    }
                                },
                                required = new[] { "numero", "atividades" },
                                additionalProperties = false
                            }
                        }
                    },
                    required = new[] { "semanas" },
                    additionalProperties = false
                });
                var resposta = await _aiService.GetAiJsonResponseAsync(prompt, schema);
                resultado.PlanoEstudos = FormatarPlano(resposta);
            }
            catch (HttpRequestException)
            {
                resultado.PlanoEstudos = MontarPlanoContingencia(
                    aluno?.Nome ?? "Aluno",
                    resultado.NivelIdentificado,
                    pendentes,
                    "Não foi possível gerar um plano personalizado pela IA local. Este é um plano de contingência.");
            }
            catch (OperationCanceledException)
            {
                resultado.PlanoEstudos = MontarPlanoContingencia(
                    aluno?.Nome ?? "Aluno",
                    resultado.NivelIdentificado,
                    pendentes,
                    "A geração de plano pela IA local excedeu o tempo limite. Este é um plano de contingência.");
            }
            catch (JsonException)
            {
                resultado.PlanoEstudos = MontarPlanoContingencia(
                    aluno?.Nome ?? "Aluno",
                    resultado.NivelIdentificado,
                    pendentes,
                    "A IA local retornou um plano em formato inválido. Este é um plano de contingência.");
            }
            catch (FormatException)
            {
                resultado.PlanoEstudos = MontarPlanoContingencia(
                    aluno?.Nome ?? "Aluno",
                    resultado.NivelIdentificado,
                    pendentes,
                    "A IA local retornou um plano fora da estrutura esperada. Este é um plano de contingência.");
            }

            await _resultadoRepositorio.Atualizar(resultado);
        }

        private static string FormatarPlano(string resposta)
        {
            using var documento = JsonDocument.Parse(resposta);
            JsonElement conteudoSemanas;
            if (documento.RootElement.ValueKind == JsonValueKind.Array)
            {
                conteudoSemanas = documento.RootElement;
            }
            else if (documento.RootElement.ValueKind == JsonValueKind.Object)
            {
                var propriedadeSemanas = documento.RootElement
                    .EnumerateObject()
                    .FirstOrDefault(propriedade =>
                        propriedade.Name.Equals("semanas", StringComparison.OrdinalIgnoreCase) ||
                        propriedade.Name.Equals("weeks", StringComparison.OrdinalIgnoreCase));

                if (propriedadeSemanas.Value.ValueKind != JsonValueKind.Array)
                    throw new FormatException("O plano deve conter um array de semanas.");

                conteudoSemanas = propriedadeSemanas.Value;
            }
            else
            {
                throw new FormatException("O plano retornado não tem uma estrutura JSON suportada.");
            }

            var semanas = JsonSerializer.Deserialize<List<SemanaPlano>>(
                conteudoSemanas.GetRawText(),
                new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
            if (semanas == null || semanas.Count != 4)
                throw new FormatException("O plano deve conter exatamente quatro semanas.");

            var secoes = new List<string>();
            for (var index = 0; index < semanas.Count; index++)
            {
                var semana = semanas[index];
                var atividades = semana.Atividades;
                if (semana.Numero != index + 1 ||
                    atividades == null ||
                    atividades.Count < 1 ||
                    atividades.Count > 2 ||
                    atividades.Any(string.IsNullOrWhiteSpace))
                {
                    throw new FormatException("Cada semana deve conter de uma a duas atividades válidas, em ordem.");
                }

                secoes.Add($"Semana {semana.Numero}{Environment.NewLine}- " +
                    string.Join($"{Environment.NewLine}- ", atividades.Select(atividade => atividade.Trim())));
            }

            var texto = string.Join($"{Environment.NewLine}{Environment.NewLine}", secoes);
            if (Regex.Matches(texto, @"\b[\p{L}\p{N}]+\b").Count > 350)
                throw new FormatException("O plano excedeu o limite de 350 palavras.");

            return texto;
        }

        private static string MontarPlanoContingencia(
            string nome,
            string nivel,
            List<string> pendentes,
            string aviso)
        {
            return $"{aviso}{Environment.NewLine}{Environment.NewLine}" +
                MontarPlanoPadrao(nome, nivel, pendentes);
        }

        private static string MontarPlanoPadrao(string nome, string nivel, List<string> pendentes)
        {
            var builder = new StringBuilder();
            builder.AppendLine($"Plano de estudos — {nome}");
            builder.AppendLine($"Nível identificado: {nivel}");
            builder.AppendLine();

            if (pendentes.Count == 0)
            {
                builder.AppendLine("Parabéns! Não há tópicos pendentes no momento. Continue praticando o conteúdo do seu nível atual.");
                return builder.ToString();
            }

            builder.AppendLine("Tópicos a reforçar:");
            foreach (var t in pendentes)
                builder.AppendLine($"  • {t}");

            builder.AppendLine();
            builder.AppendLine("Semana 1: revisão teórica e exercícios guiados em cada tópico.");
            builder.AppendLine("Semana 2: prática de frases e exercícios sobre os tópicos pendentes.");
            builder.AppendLine("Semana 3: conversação e produção textual curta aplicando as estruturas.");
            builder.AppendLine("Semana 4: simulado prático e revisão dos pontos com mais dúvidas.");

            return builder.ToString();
        }

        private sealed class SemanaPlano
        {
            public int Numero { get; set; }
            public List<string>? Atividades { get; set; }
        }
    }
}