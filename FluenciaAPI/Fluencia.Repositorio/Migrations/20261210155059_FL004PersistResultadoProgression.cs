using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Fluencia.Repositorio.Migrations
{
    public partial class FL004PersistResultadoProgression : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Acertos",
                table: "Resultados",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<bool>(
                name: "AvancouNivel",
                table: "Resultados",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "ProximoNivel",
                table: "Resultados",
                type: "nvarchar(2)",
                maxLength: 2,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "TipoProva",
                table: "Resultados",
                type: "nvarchar(20)",
                maxLength: 20,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "TotalQuestoes",
                table: "Resultados",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Acertos",
                table: "Resultados");

            migrationBuilder.DropColumn(
                name: "AvancouNivel",
                table: "Resultados");

            migrationBuilder.DropColumn(
                name: "ProximoNivel",
                table: "Resultados");

            migrationBuilder.DropColumn(
                name: "TipoProva",
                table: "Resultados");

            migrationBuilder.DropColumn(
                name: "TotalQuestoes",
                table: "Resultados");
        }
    }
}
