namespace FluenciaAPI.Api.Models
{
    /// <summary>
    /// ✨ FL-004: DTO para finalizar prova com respostas do aluno
    /// </summary>
    public class FinalizarProvaModel
    {
        /// <summary>
        /// Lista de IDs de Respostas selecionadas pelo aluno
        /// </summary>
        public List<int> RespostaIds { get; set; } = new();
    }
}
