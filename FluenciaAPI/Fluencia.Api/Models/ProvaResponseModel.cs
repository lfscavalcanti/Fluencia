namespace FluenciaAPI.Api.Models
{
    public class ProvaResponseModel
    {
        public int Id { get; set; }
        public int AlunoId { get; set; }
        public string TipoProva { get; set; } = string.Empty;
        public string NivelProva { get; set; } = string.Empty;
        public DateTime DataCriacao { get; set; }
        public DateTime? DataFinalizacao { get; set; }
        public int QuantidadeQuestoes { get; set; }
        public List<QuestaoProvaResponseModel> Questoes { get; set; } = new();
    }

    public class QuestaoProvaResponseModel
    {
        public int Id { get; set; }
        public string Nivel { get; set; } = string.Empty;
        public string Topico { get; set; } = string.Empty;
        public string Enunciado { get; set; } = string.Empty;
        public string OpcaoA { get; set; } = string.Empty;
        public string OpcaoB { get; set; } = string.Empty;
        public string OpcaoC { get; set; } = string.Empty;
        public string OpcaoD { get; set; } = string.Empty;
        public string OpcaoE { get; set; } = string.Empty;
    }
}
