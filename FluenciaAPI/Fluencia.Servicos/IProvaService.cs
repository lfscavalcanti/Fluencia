using FluenciaAPI.Dominio;

namespace Fluencia.Servicos.Interfaces
{
    /// <summary>
    /// FL-004: Serviço de Prova com lógica de Diagnóstico e Progressão
    /// </summary>
    public interface IProvaService
    {
        /// <summary>
        /// Criar prova diagnóstica (1ª vez do aluno)
        /// - 60 questões (10 de cada nível A1-C2)
        /// - Aleatórias
        /// </summary>
        Task<Prova> CriarProvaDiagnostica(int alunoId, CancellationToken cancellationToken = default);

        /// <summary>
        /// Criar prova de progressão (após diagnóstico)
        /// - 20 questões do nível atual do aluno
        /// - Aleatórias
        /// </summary>
        Task<Prova> CriarProvaProgressao(int alunoId, CancellationToken cancellationToken = default);

        /// <summary>
        /// Finalizar prova e calcular resultado
        /// - Se diagnóstica: identifica NivelDiagnostico + NivelAtual
        /// - Se progressão + 80%+: avança nível + gera certificado
        /// - Se progressão + <80%: mantém nível
        /// </summary>
        Task<Resultado> FinalizarProva(int provaId, Dictionary<int, char> respostas, CancellationToken cancellationToken = default);
    }
}
