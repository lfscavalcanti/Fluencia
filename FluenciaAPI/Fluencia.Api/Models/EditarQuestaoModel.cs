namespace Fluencia.Api.Models
{
    public class EditarQuestaoModel
    {
        public int ProfessorId { get; set; }
        public string? Enunciado { get; set; }
        public string? OpcaoA { get; set; }
        public string? OpcaoB { get; set; }
        public string? OpcaoC { get; set; }
        public string? OpcaoD { get; set; }
        public char RespostaCorreta { get; set; }
        public string? Nivel { get; set; }
        public string? Topico { get; set; }
    }
}
