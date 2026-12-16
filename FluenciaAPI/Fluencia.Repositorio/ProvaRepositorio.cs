using FluenciaAPI.Dominio;
using Fluencia.Repositorio.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Fluencia.Repositorio
{
    public class ProvaRepositorio : BaseRepositorio, IProvaRepositorio
    {
        public ProvaRepositorio(FluenciaContexto contexto) : base(contexto)
        {
        }

        public async Task Adicionar(Prova prova)
        {
            await _contexto.Provas.AddAsync(prova);
            await _contexto.SaveChangesAsync();
        }

        public async Task Atualizar(Prova prova)
        {
            _contexto.Provas.Update(prova);
            await _contexto.SaveChangesAsync();
        }

        public async Task<Prova?> BuscarPorId(int id)
        {
            return await _contexto.Provas.FindAsync(id);
        }
    }
}
