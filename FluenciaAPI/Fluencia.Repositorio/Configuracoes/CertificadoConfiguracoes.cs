using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using FluenciaAPI.Dominio;

namespace Fluencia.Repositorio.Configuracoes
{
    public class CertificadoConfiguracoes : IEntityTypeConfiguration<Certificado>
    {
        public void Configure(EntityTypeBuilder<Certificado> builder)
        {
            builder.HasKey(c => c.Id);
            builder.Property(c => c.AlunoId).IsRequired();
            builder.Property(c => c.Nivel).IsRequired().HasMaxLength(2);
            builder.Property(c => c.PDFBytes).IsRequired();
            builder.Property(c => c.URLDownload).HasMaxLength(500);
            builder.Property(c => c.DataEmissao).IsRequired();
            builder.Property(c => c.DataValidade).IsRequired();
            builder.Property(c => c.ResultadoId).IsRequired();
            builder.Property(c => c.Revalidado).IsRequired().HasDefaultValue(false);
            builder.Property(c => c.DataRevalidacao);

            builder.HasIndex(c => new { c.AlunoId, c.Nivel })
                .IsUnique();
        }
    }
}
