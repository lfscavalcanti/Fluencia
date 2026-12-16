using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Fluencia.Repositorio.Migrations
{
    public partial class AddNiveisToAluno : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Percentual",
                table: "Resultados",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<DateTime>(
                name: "DataDiagnostico",
                table: "Alunos",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "JaFezDiagnostico",
                table: "Alunos",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "NivelAtual",
                table: "Alunos",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "A1");

            migrationBuilder.AddColumn<string>(
                name: "NivelDiagnostico",
                table: "Alunos",
                type: "nvarchar(max)",
                nullable: true);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Percentual",
                table: "Resultados");

            migrationBuilder.DropColumn(
                name: "DataDiagnostico",
                table: "Alunos");

            migrationBuilder.DropColumn(
                name: "JaFezDiagnostico",
                table: "Alunos");

            migrationBuilder.DropColumn(
                name: "NivelAtual",
                table: "Alunos");

            migrationBuilder.DropColumn(
                name: "NivelDiagnostico",
                table: "Alunos");
        }
    }
}
