using iTextSharp.text;
using iTextSharp.text.pdf;
using System;
using System.IO;

namespace Fluencia.Servicos
{
    public class PDFService
    {
        public byte[] GerarCertificado(string nomeAluno, string nivel, DateTime dataEmissao)
        {
            try
            {
                using (MemoryStream ms = new MemoryStream())
                {
                    // Criar documento
                    Document doc = new Document(PageSize.A4.Rotate(), 50, 50, 50, 50);
                    PdfWriter writer = PdfWriter.GetInstance(doc, ms);
                    doc.Open();

                    // Fonte
                    Font fontTitulo = new Font(Font.FontFamily.TIMES_ROMAN, 36, Font.BOLD, BaseColor.BLUE);
                    Font fontSubtitulo = new Font(Font.FontFamily.TIMES_ROMAN, 24, Font.NORMAL, BaseColor.BLACK);
                    Font fontConteudo = new Font(Font.FontFamily.TIMES_ROMAN, 14, Font.NORMAL, BaseColor.BLACK);

                    // Título
                    Paragraph titulo = new Paragraph("CERTIFICADO DE CONCLUSÃO", fontTitulo);
                    titulo.Alignment = Element.ALIGN_CENTER;
                    doc.Add(titulo);

                    // Espaço
                    doc.Add(new Paragraph(" "));
                    doc.Add(new Paragraph(" "));

                    // Nível
                    Paragraph nivelPara = new Paragraph($"Nível: {nivel}", fontSubtitulo);
                    nivelPara.Alignment = Element.ALIGN_CENTER;
                    doc.Add(nivelPara);

                    // Espaço
                    doc.Add(new Paragraph(" "));
                    doc.Add(new Paragraph(" "));

                    // Nome do Aluno
                    Paragraph nomeAlunoPara = new Paragraph($"Certificamos que {nomeAluno}", fontConteudo);
                    nomeAlunoPara.Alignment = Element.ALIGN_CENTER;
                    doc.Add(nomeAlunoPara);

                    Paragraph concluiu = new Paragraph($"concluiu com êxito o nível {nivel} de inglês segundo o padrão CEFR.", fontConteudo);
                    concluiu.Alignment = Element.ALIGN_CENTER;
                    doc.Add(concluiu);

                    // Espaço
                    doc.Add(new Paragraph(" "));
                    doc.Add(new Paragraph(" "));

                    // Data
                    Paragraph dataPara = new Paragraph($"Emitido em: {dataEmissao:dd/MM/yyyy}", fontConteudo);
                    dataPara.Alignment = Element.ALIGN_CENTER;
                    doc.Add(dataPara);

                    // Fechar documento
                    doc.Close();

                    return ms.ToArray();
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Erro ao gerar PDF: {ex.Message}", ex);
            }
        }
    }
}
