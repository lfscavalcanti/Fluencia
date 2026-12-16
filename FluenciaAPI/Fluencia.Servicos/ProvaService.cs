using FluenciaAPI.Dominio;
using Fluencia.Repositorio.Interfaces;
using Fluencia.Servicos.Interfaces;

namespace Fluencia.Servicos
{
    public class ProvaService : IProvaService
    {
        private readonly IQuestaoRepositorio _questaoRepo;
        private readonly IAlunoRepositorio _alunoRepo;
        private readonly IProvaRepositorio _provaRepo;
        private readonly IResultadoRepositorio _resultadoRepo;
        private readonly IRespostaRepositorio _respostaRepo;
        private readonly ICertificadoService _certificadoService;

        public ProvaService(
            IQuestaoRepositorio questaoRepo,
            IAlunoRepositorio alunoRepo,
            IProvaRepositorio provaRepo,
            IResultadoRepositorio resultadoRepo,
            IRespostaRepositorio respostaRepo,
            ICertificadoService certificadoService)
        {
            _questaoRepo = questaoRepo;
            _alunoRepo = alunoRepo;
            _provaRepo = provaRepo;
            _resultadoRepo = resultadoRepo;
            _respostaRepo = respostaRepo;
            _certificadoService = certificadoService;
        }

        public async Task<Prova> CriarProvaDiagnostica(int alunoId, CancellationToken cancellationToken = default)
        {
            var aluno = await _alunoRepo.BuscarPorId(alunoId);
            if (aluno == null)
                throw new ArgumentException("Aluno não encontrado.");
            if (aluno.JaFezDiagnostico)
                throw new InvalidOperationException("Aluno já fez o diagnóstico.");

            var questoes = new List<Questao>();
            foreach (var nivel in new[] { "A1", "A2", "B1", "B2", "C1", "C2" })
            {
                var questoesNivel = await _questaoRepo.BuscarPorNivel(nivel, 10, cancellationToken);
                if (questoesNivel.Count < 10)
                    throw new InvalidOperationException($"Apenas {questoesNivel.Count} questões disponíveis para {nivel}.");
                questoes.AddRange(questoesNivel);
            }

            var prova = new Prova
            {
                AlunoId = alunoId,
                TipoProva = "Diagnostica",
                NivelProva = "Mista",
                QuantidadeQuestoes = questoes.Count,
                DataCriacao = DateTime.Now,
                Questoes = questoes.OrderBy(_ => Guid.NewGuid()).ToList()
            };
            prova.QuantidadeQuestoes = prova.Questoes.Count;

            await _provaRepo.Adicionar(prova);
            return prova;
        }

        public async Task<Prova> CriarProvaProgressao(int alunoId, CancellationToken cancellationToken = default)
        {
            var aluno = await _alunoRepo.BuscarPorId(alunoId);
            if (aluno == null)
                throw new ArgumentException("Aluno não encontrado.");
            if (!aluno.JaFezDiagnostico)
                throw new InvalidOperationException("Aluno precisa concluir o diagnóstico primeiro.");

            var nivelAtual = aluno.NivelAtual;
            var questoes = await _questaoRepo.BuscarPorNivel(nivelAtual, 20, cancellationToken);
            if (questoes.Count < 20)
                throw new InvalidOperationException($"Apenas {questoes.Count} questões disponíveis para {nivelAtual}.");

            var prova = new Prova
            {
                AlunoId = alunoId,
                TipoProva = "Progressao",
                NivelProva = nivelAtual,
                QuantidadeQuestoes = 20,
                DataCriacao = DateTime.Now,
                Questoes = questoes.OrderBy(_ => Guid.NewGuid()).ToList()
            };

            await _provaRepo.Adicionar(prova);
            return prova;
        }

        public async Task<Resultado> FinalizarProva(int provaId, Dictionary<int, char> respostas, CancellationToken cancellationToken = default)
        {
            var prova = await _provaRepo.BuscarPorId(provaId);
            if (prova == null)
                throw new ArgumentException("Prova não encontrada.");

            var aluno = await _alunoRepo.BuscarPorId(prova.AlunoId);
            if (aluno == null)
                throw new ArgumentException("Aluno não encontrado.");

            if (respostas == null || respostas.Count == 0)
                throw new ArgumentException("Nenhuma resposta fornecida.");
            if (respostas.Count != prova.QuantidadeQuestoes)
                throw new ArgumentException($"A prova exige {prova.QuantidadeQuestoes} respostas.");

            var acertos = 0;
            foreach (var item in respostas)
            {
                var questao = await _questaoRepo.BuscarPorId(item.Key);
                if (questao == null)
                    continue;

                var opcao = char.ToUpperInvariant(item.Value);
                var acertou = opcao != 'E' && opcao == char.ToUpperInvariant(questao.RespostaCorreta);
                if (acertou)
                    acertos++;

                await _respostaRepo.Adicionar(new Resposta
                {
                    AlunoId = prova.AlunoId,
                    QuestaoId = questao.Id,
                    OpcaoEscolhida = opcao,
                    NãoSei = opcao == 'E',
                    Acertou = acertou
                });
            }

            var total = respostas.Count;
            var percentual = total == 0 ? 0 : (acertos * 100) / total;
            var nivelAntes = aluno.NivelAtual;
            var avancou = false;
            var proximoNivel = (string?)null;

            if (prova.TipoProva == "Diagnostica")
            {
                var nivelIdentificado = IdentificarNivelPorPercentual(percentual);
                aluno.NivelDiagnostico = nivelIdentificado;
                aluno.NivelAtual = nivelIdentificado;
                aluno.JaFezDiagnostico = true;
                aluno.DataDiagnostico = DateTime.Now;
                proximoNivel = nivelIdentificado;
            }
            else
            {
                if (percentual >= 80)
                {
                    proximoNivel = ProximoNivel(nivelAntes);
                    if (proximoNivel != nivelAntes)
                    {
                        aluno.NivelAtual = proximoNivel;
                        avancou = true;
                    }
                }
            }

            await _alunoRepo.Atualizar(aluno);

            var resultado = new Resultado
            {
                AlunoId = prova.AlunoId,
                NivelIdentificado = prova.TipoProva == "Diagnostica"
                    ? aluno.NivelDiagnostico ?? aluno.NivelAtual
                    : nivelAntes,
                TopicosDominados = "[]",
                TopicosPendentes = "[]",
                PlanoEstudos = string.Empty,
                DataAvaliacao = DateTime.Now,
                Percentual = percentual,
                Acertos = acertos,
                TotalQuestoes = total,
                TipoProva = prova.TipoProva,
                ProximoNivel = proximoNivel,
                AvancouNivel = avancou
            };

            await _resultadoRepo.Adicionar(resultado);

            if (avancou)
            {
                resultado.NivelIdentificado = nivelAntes;
                await _certificadoService.GerarCertificado(resultado.Id);
            }

            prova.DataFinalizacao = DateTime.Now;
            await _provaRepo.Atualizar(prova);

            return resultado;
        }

        private static string IdentificarNivelPorPercentual(int percentual)
        {
            if (percentual < 20) return "A1";
            if (percentual < 35) return "A2";
            if (percentual < 50) return "B1";
            if (percentual < 65) return "B2";
            if (percentual < 80) return "C1";
            return "C2";
        }

        private static string ProximoNivel(string nivelAtual) => nivelAtual switch
        {
            "A1" => "A2",
            "A2" => "B1",
            "B1" => "B2",
            "B2" => "C1",
            "C1" => "C2",
            "C2" => "C2",
            _ => "A1"
        };
    }
}
