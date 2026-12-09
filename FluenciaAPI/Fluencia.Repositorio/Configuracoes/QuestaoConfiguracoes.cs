using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using FluenciaAPI.Dominio;

namespace Fluencia.Repositorio.Configuracoes
{
    public class QuestaoConfiguracoes : IEntityTypeConfiguration<Questao>
    {
        public void Configure(EntityTypeBuilder<Questao> builder)
        {
            builder.HasKey(q => q.Id);
            builder.Property(q => q.ProfessorId).IsRequired();
            builder.Property(q => q.Nivel).IsRequired().HasMaxLength(2);
            builder.Property(q => q.Topico).IsRequired().HasMaxLength(100);
            builder.Property(q => q.Enunciado).IsRequired().HasMaxLength(1000);
            builder.Property(q => q.OpcaoA).IsRequired().HasMaxLength(500);
            builder.Property(q => q.OpcaoB).IsRequired().HasMaxLength(500);
            builder.Property(q => q.OpcaoC).IsRequired().HasMaxLength(500);
            builder.Property(q => q.OpcaoD).IsRequired().HasMaxLength(500);
            builder.Property(q => q.OpcaoE).HasMaxLength(500);
            builder.Property(q => q.RespostaCorreta).IsRequired();
            builder.Property(q => q.Ativa).IsRequired().HasDefaultValue(true);
            builder.Property(q => q.DataCriacao).IsRequired();
            builder.Property(q => q.DataAtualizacao).IsRequired();

            builder.HasIndex(q => q.ProfessorId);
        }
    }
}
