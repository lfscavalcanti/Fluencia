using System.Text.Json;

namespace Fluencia.Servicos
{
    public interface IAiService
    {
        Task<string> GetAiResponseAsync(string prompt);
        Task<string> GetAiJsonResponseAsync(string prompt, JsonElement schema);
    }
}