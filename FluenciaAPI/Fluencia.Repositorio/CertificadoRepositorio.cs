using Microsoft.EntityFrameworkCore;
using FluenciaAPI.Dominio;
using Fluencia.Repositorio.Interfaces;

namespace Fluencia.Repositorio
{
    public class CertificadoRepositorio : BaseRepositorio, ICertificadoRepositorio
    {
        public CertificadoRepositorio(FluenciaContexto contexto) : base(contexto)
        {
        }

        public async Task Adicionar(Certificado certificado)
        {
            await _contexto.Certificados.AddAsync(certificado);
            await _contexto.SaveChangesAsync();
        }

        public async Task Atualizar(Certificado certificado)
        {
            _contexto.Certificados.Update(certificado);
            await _contexto.SaveChangesAsync();
        }

        public async Task<Certificado?> BuscarPorId(int id)
        {
            return await _contexto.Certificados.FindAsync(id);
        }

        public async Task<Certificado?> BuscarPorAlunoENivel(int alunoId, string nivel)
        {
            return await _contexto.Certificados
                .Where(c => c.AlunoId == alunoId && c.Nivel == nivel && !c.Revalidado)
                .OrderByDescending(c => c.DataEmissao)
                .FirstOrDefaultAsync();
        }

        public async Task<List<Certificado>> ListarTodos()
        {
            return await _contexto.Certificados
                .OrderByDescending(c => c.DataEmissao)
                .ToListAsync();
        }

        public async Task<List<Certificado>> ListarPorAluno(int alunoId)
        {
            return await _contexto.Certificados
                .Where(c => c.AlunoId == alunoId && !c.Revalidado)
                .OrderByDescending(c => c.DataEmissao)
                .ToListAsync();
        }

        public async Task<bool> ExisteParaAlunoENivel(int alunoId, string nivel)
        {
            return await _contexto.Certificados
                .AnyAsync(c => c.AlunoId == alunoId && c.Nivel == nivel && !c.Revalidado);
        }
    }
}
