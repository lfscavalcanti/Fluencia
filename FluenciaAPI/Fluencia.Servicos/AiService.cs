using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using Fluencia.Servicos.Interfaces;
using Microsoft.Extensions.Configuration;

namespace Fluencia.Servicos
{
    public class AiService : IAiService
    {
        private readonly HttpClient _httpClient;
        private readonly Uri _generateEndpoint;
        private readonly string _model;

        public AiService(HttpClient httpClient, IConfiguration config)
        {
            var baseUrl = config["Ollama:BaseUrl"];
            if (!Uri.TryCreate(baseUrl, UriKind.Absolute, out var baseUri) ||
                (baseUri.Scheme != Uri.UriSchemeHttp && baseUri.Scheme != Uri.UriSchemeHttps))
            {
                throw new InvalidOperationException(
                    "Configure Ollama:BaseUrl com uma URL HTTP ou HTTPS válida.");
            }

            _model = config["Ollama:Model"] ?? string.Empty;
            if (string.IsNullOrWhiteSpace(_model))
            {
                throw new InvalidOperationException("Configure Ollama:Model.");
            }

            _httpClient = httpClient;
            _generateEndpoint = new Uri($"{baseUrl.TrimEnd('/')}/api/generate");
        }

        public Task<string> GetAiResponseAsync(string prompt)
        {
            return GetResponseAsync(prompt, null);
        }

        public Task<string> GetAiJsonResponseAsync(string prompt, JsonElement schema)
        {
            if (schema.ValueKind != JsonValueKind.Object)
                throw new ArgumentException("O schema de resposta deve ser um objeto JSON.", nameof(schema));

            return GetResponseAsync(prompt, schema);
        }

        private async Task<string> GetResponseAsync(string prompt, JsonElement? jsonSchema)
        {
            if (string.IsNullOrWhiteSpace(prompt))
                throw new ArgumentException("O prompt não pode estar vazio.", nameof(prompt));

            var modelPrompt = _model.StartsWith("qwen3", StringComparison.OrdinalIgnoreCase)
                ? $"/no_think\n{prompt}"
                : prompt;

            var requestBody = new Dictionary<string, object>
            {
                ["model"] = _model,
                ["system"] = "Responda apenas com a saída solicitada pelo prompt. Não exiba raciocínio interno, rascunhos ou etapas intermediárias. Não use emojis.",
                ["prompt"] = modelPrompt,
                ["stream"] = false,
                ["think"] = false,
                ["options"] = jsonSchema.HasValue
                    ? new Dictionary<string, object>
                    {
                        ["num_predict"] = 600,
                        ["temperature"] = 0.2,
                        ["repeat_penalty"] = 1.1
                    }
                    : new Dictionary<string, object>
                    {
                        ["num_predict"] = 600
                    }
            };
            if (jsonSchema.HasValue)
                requestBody["format"] = jsonSchema.Value;

            using var response = await _httpClient.PostAsJsonAsync(_generateEndpoint, requestBody);
            if (!response.IsSuccessStatusCode)
            {
                var details = await response.Content.ReadAsStringAsync();
                throw new HttpRequestException(
                    $"Ollama retornou HTTP {(int)response.StatusCode} ({response.StatusCode}): {details}",
                    null,
                    response.StatusCode);
            }

            var result = await response.Content.ReadFromJsonAsync<OllamaGenerateResponse>();
            var generatedText = result?.Response?.Trim();
            if (generatedText is not null)
            {
                var thinkEnd = generatedText.LastIndexOf("</think>", StringComparison.OrdinalIgnoreCase);
                if (thinkEnd >= 0)
                    generatedText = generatedText[(thinkEnd + "</think>".Length)..].Trim();
            }

            if (string.IsNullOrWhiteSpace(generatedText))
            {
                throw new InvalidOperationException(
                    "Ollama retornou uma resposta sem o campo 'response'.");
            }

            return generatedText;
        }

        private sealed record OllamaGenerateResponse(
            [property: JsonPropertyName("response")] string? Response);
    }
}
