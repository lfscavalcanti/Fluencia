namespace FluenciaAPI.Dominio
{
    public class Certificado
    {
        public int Id { get; set; }
        public int AlunoId { get; set; }
        public string Nivel { get; set; }  // A1, A2, B1, B2, C1, C2
        public byte[] PDFBytes { get; set; }  // PDF gerado
        public string URLDownload { get; set; }  // URL temporária ou permanente
        public DateTime DataEmissao { get; set; }
        public DateTime DataValidade { get; set; }  // Certificados podem expirar
        public int ResultadoId { get; set; }  // Referência ao resultado que gerou o cert
        public bool Revalidado { get; set; }  // Flag para revalidação (caso aluno suba de nível)
        public DateTime? DataRevalidacao { get; set; }
    }
}
