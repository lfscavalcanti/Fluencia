namespace FluenciaAPI.Dominio
{
    public class Prova
    {
        public int Id { get; set; }
        
        // FL-004: FK Aluno (relação)
        public int AlunoId { get; set; }
        public virtual Aluno? Aluno { get; set; }
        
        // FL-004: Tipo de prova (Diagnóstica ou Progressão)
        public string TipoProva { get; set; } = "Progressao";  // "Diagnostica" ou "Progressao"
        
        // FL-004: Nível da prova
        public string NivelProva { get; set; } = "A1";  // "Mista" se diagnóstico, "A1"-"C2" se progressão
        
        // Existentes
        public DateTime DataCriacao { get; set; }
        public DateTime? DataFinalizacao { get; set; }
        public int QuantidadeQuestoes { get; set; }
        
        // Relacionamento com Questões (se existir)
        [System.ComponentModel.DataAnnotations.Schema.NotMapped]
        public virtual ICollection<Questao>? Questoes { get; set; }
    }
}
