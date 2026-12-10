namespace FluenciaAPI.Dominio
{
    public class Aluno
    {
        public int Id { get; set; }
        public string Nome { get; set; }
        public string Email { get; set; }
        
        // ✨ FL-004: Campos de Nível (Diagnóstico + Progressão)
        public string? NivelDiagnostico { get; set; }     // Ex: "A1" (nullable até diagnóstico)
        public string NivelAtual { get; set; } = "A1";    // Ex: "A1" (default A1)
        public bool JaFezDiagnostico { get; set; }        // false → true após diagnóstico
        public DateTime? DataDiagnostico { get; set; }    // Quando fez diagnóstico
        
        public DateTime DataCadastro { get; set; }
    }
}