using FluenciaAPI.Dominio;
using Fluencia.Repositorio;
using Fluencia.Repositorio.Interfaces;
using Fluencia.Servicos.Interfaces;

namespace Fluencia.Servicos
{
    /// <summary>
    /// ✨ FL-004: Implementação de Prova com lógica de Diagnóstico e Progressão
    /// </summary>
    public class ProvaService : IProvaService
    {
        private readonly IQuestaoRepositorio _questaoRepo;
        // ⚠️ TODO: Adicionar IAlunoRepositorio, IResultadoRepositorio, ICertificadoService
        // Por enquanto, versão simplificada

        public ProvaService(
            IQuestaoRepositorio questaoRepo)
        {
            _questaoRepo = questaoRepo;
        }

        /// <summary>
        /// Sub-etapa 7.3a: Criar Prova Diagnóstica (60 Q mistas)
        /// </summary>
        public async Task<Prova> CriarProvaDiagnostica(int alunoId, CancellationToken cancellationToken = default)
        {
            // ⚠️ TODO: Validar aluno com IAlunoRepositorio
            
            // Buscar 10 questões de cada nível (60 total)
            var niveis = new[] { "A1", "A2", "B1", "B2", "C1", "C2" };
            var questoes = new List<Questao>();

            foreach (var nivel in niveis)
            {
                var q = await _questaoRepo.BuscarPorNivel(nivel, 10, cancellationToken);
                if (q.Count < 10)
                    throw new InvalidOperationException($"Apenas {q.Count} questões disponíveis para {nivel} (mínimo: 10)");
                questoes.AddRange(q);
            }

            // Embaralhar questões
            questoes = questoes.OrderBy(_ => Guid.NewGuid()).ToList();

            var prova = new Prova
            {
                AlunoId = alunoId,
                TipoProva = "Diagnostica",
                NivelProva = "Mista",
                QuantidadeQuestoes = questoes.Count,
                DataCriacao = DateTime.Now,
                Questoes = questoes
            };

            return prova;
        }

        /// <summary>
        /// Sub-etapa 7.3b: Criar Prova de Progressão (20 Q nível atual)
        /// </summary>
        public async Task<Prova> CriarProvaProgressao(int alunoId, CancellationToken cancellationToken = default)
        {
            // ⚠️ TODO: Validar aluno e verificar JaFezDiagnostico com IAlunoRepositorio
            
            var nivelAtual = "A1"; // ⚠️ TODO: buscar do aluno
            
            // Buscar 20 questões do nível atual
            var questoes = await _questaoRepo.BuscarPorNivel(nivelAtual, 20, cancellationToken);
            
            if (questoes.Count < 20)
                throw new InvalidOperationException($"Apenas {questoes.Count} questões disponíveis para {nivelAtual} (mínimo: 20)");

            // Embaralhar
            questoes = questoes.OrderBy(_ => Guid.NewGuid()).ToList();

            var prova = new Prova
            {
                AlunoId = alunoId,
                TipoProva = "Progressao",
                NivelProva = nivelAtual,
                QuantidadeQuestoes = questoes.Count,
                DataCriacao = DateTime.Now,
                Questoes = questoes
            };

            return prova;
        }

        /// <summary>
        /// Sub-etapa 7.3c: Finalizar Prova e Calcular Resultado + Lógica de Nível
        /// </summary>
        public async Task<Resultado> FinalizarProva(int provaId, List<int> respostaIds, CancellationToken cancellationToken = default)
        {
            // ⚠️ TODO: Buscar Prova por ID (precisa IProvaRepositorio)
            // ⚠️ TODO: Validar respostas e contar acertos
            
            if (respostaIds == null || respostaIds.Count == 0)
                throw new ArgumentException("Nenhuma resposta fornecida");

            // Contar acertos (placeholder)
            var acertos = respostaIds.Count / 2;
            var percentual = (acertos * 100) / respostaIds.Count;

            // PLACEHOLDER - será refinado com IProvaRepositorio
            var resultado = new Resultado
            {
                AlunoId = 1, // ⚠️ TODO: vir do JWT
                Percentual = percentual,
                DataAvaliacao = DateTime.Now,
                NivelIdentificado = "A1"  // TODO: será calculado
            };

            return resultado;
        }

        /// <summary>
        /// Helper: Identificar nível por percentual (diagnóstico)
        /// </summary>
        private string IdentificarNivelPorPercentual(int percentual)
        {
            // Lógica: média simples de desempenho por nível
            if (percentual < 20) return "A1";
            if (percentual < 35) return "A2";
            if (percentual < 50) return "B1";
            if (percentual < 65) return "B2";
            if (percentual < 80) return "C1";
            return "C2";
        }

        /// <summary>
        /// Helper: Próximo nível na sequência CEFR
        /// </summary>
        private string ProximoNivel(string nivelAtual) => nivelAtual switch
        {
            "A1" => "A2",
            "A2" => "B1",
            "B1" => "B2",
            "B2" => "C1",
            "C1" => "C2",
            "C2" => "C2",  // Já no máximo
            _ => "A1"
        };
    }
}
