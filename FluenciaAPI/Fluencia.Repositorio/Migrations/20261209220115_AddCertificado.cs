using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Fluencia.Repositorio.Migrations
{
    public partial class AddCertificado : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Certificados",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AlunoId = table.Column<int>(type: "int", nullable: false),
                    Nivel = table.Column<string>(type: "nvarchar(2)", maxLength: 2, nullable: false),
                    PDFBytes = table.Column<byte[]>(type: "varbinary(max)", nullable: false),
                    URLDownload = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    DataEmissao = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DataValidade = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ResultadoId = table.Column<int>(type: "int", nullable: false),
                    Revalidado = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                    DataRevalidacao = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Certificados", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Certificados_AlunoId_Nivel",
                table: "Certificados",
                columns: new[] { "AlunoId", "Nivel" },
                unique: true);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Certificados");
        }
    }
}
