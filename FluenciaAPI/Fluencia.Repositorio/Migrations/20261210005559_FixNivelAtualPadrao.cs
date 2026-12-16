using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Fluencia.Repositorio.Migrations
{
    public partial class FixNivelAtualPadrao : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "NivelAtual",
                table: "Alunos",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "A1",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldDefaultValue: "");
            migrationBuilder.Sql(
                "UPDATE [Alunos] SET [NivelAtual] = 'A1' WHERE [NivelAtual] IS NULL OR LTRIM(RTRIM([NivelAtual])) = '';");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
