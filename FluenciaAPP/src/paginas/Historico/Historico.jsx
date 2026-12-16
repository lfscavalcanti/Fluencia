import { TrendingUp, TrendingDown, ArrowRight, Check } from 'lucide-react';

import { useState, useEffect } from 'react';
import { obterHistorico } from '../../services/resultado';
import styles from './Historico.module.css';

const NIVEIS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export default function PaginaHistorico({ aluno }) {
  const [historico, setHistorico] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    if (!aluno?.id) {
      return;
    }

    const carregar = async () => {
      try {
        setCarregando(true);
        setErro(null);
        const dados = await obterHistorico(aluno.id);
        setHistorico(dados || []);
      } catch (err) {
        console.error('Erro ao carregar histórico:', err);
        setErro(err.message || 'Erro ao carregar histórico');
      } finally {
        setCarregando(false);
      }
    };

    carregar();
  }, [aluno?.id]);

  const handleRefresh = async () => {
    try {
      setCarregando(true);
      setErro(null);
      const dados = await obterHistorico(aluno.id);
      setHistorico(dados || []);
    } catch (err) {
      setErro(err.message || 'Erro ao atualizar histórico');
    } finally {
      setCarregando(false);
    }
  };

  const parseTopicos = (jsonString) => {
    try {
      return Array.isArray(jsonString)
        ? jsonString
        : JSON.parse(jsonString || '[]');
    } catch {
      return [];
    }
  };

  const compararNiveis = (nivelAtual, nivelAnterior) => {
    const idxAtual = NIVEIS.indexOf(nivelAtual);
    const idxAnterior = NIVEIS.indexOf(nivelAnterior);

    if (idxAtual > idxAnterior) return { status: 'Melhorou', icone: <TrendingUp size={16} aria-hidden="true" style={{ verticalAlign: 'middle' }} />, classe: 'melhorou' };
    if (idxAtual < idxAnterior) return { status: 'Piorou', icone: <TrendingDown size={16} aria-hidden="true" style={{ verticalAlign: 'middle' }} />, classe: 'piorou' };
    return { status: 'Manteve', icone: <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: 'middle' }} />, classe: 'manteve' };
  };

  if (!aluno?.id) {
    return (
      <div className={styles.container}>
        <h1>Histórico de Tentativas</h1>
        <div className={styles.erro}>
          <p>Aluno não autenticado</p>
        </div>
      </div>
    );
  }

  if (carregando && historico.length === 0) {
    return (
      <div className={styles.container}>
        <h1>Histórico de Tentativas</h1>
        <p className={styles.mensagem}>Carregando...</p>
      </div>
    );
  }

  if (erro && historico.length === 0) {
    return (
      <div className={styles.container}>
        <h1>Histórico de Tentativas</h1>
        <div className={styles.erro}>
          <p>Erro: {erro}</p>
          <button onClick={handleRefresh} className={styles.botao_atualizar}>
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Histórico de Tentativas</h1>
        <button
          onClick={handleRefresh}
          disabled={carregando}
          className={styles.botao_atualizar}
        >
          {carregando ? 'Atualizando...' : 'Atualizar'}
        </button>
      </div>

      {historico.length === 0 ? (
        <p className={styles.mensagem}>Nenhuma tentativa encontrada.</p>
      ) : (
        <div className={styles.lista}>
          {historico.map((resultado, index) => {
            const dominados = parseTopicos(resultado.topicosDominados);
            const pendentes = parseTopicos(resultado.topicosPendentes);
            const possuiPercentual =
              resultado.percentual !== null &&
              resultado.percentual !== undefined &&
              Number.isFinite(Number(resultado.percentual));
            const totalQuestoes = Number(resultado.totalQuestoes) || 0;
            const tipoProva = resultado.tipoProva === 'Diagnostica'
              ? 'Diagnóstico'
              : resultado.tipoProva === 'Progressao'
                ? 'Progressão'
                : 'Avaliação anterior';
            const desfecho = resultado.tipoProva === 'Diagnostica'
              ? `Nível identificado: ${resultado.nivelIdentificado}`
              : resultado.tipoProva === 'Progressao'
                ? resultado.avancouNivel
                  ? `Avançou para ${resultado.proximoNivel}`
                  : `Manteve ${resultado.nivelIdentificado}`
                : 'Não há dados de progressão para esta avaliação.';
            const comparacao =
              index < historico.length - 1
                ? compararNiveis(resultado.nivelIdentificado, historico[index + 1].nivelIdentificado)
                : null;

            return (
              <div key={resultado.id} className={styles.card}>
                <div className={styles.card_header}>
                  <div>
                    <h2>Tentativa {historico.length - index}</h2>
                    <p className={styles.data}>
                      {new Date(resultado.dataAvaliacao).toLocaleDateString('pt-BR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className={styles.badge_nivel}>
                    <span>{resultado.nivelIdentificado}</span>
                  </div>
                </div>

                <div className={styles.resultadoResumo} role="group" aria-label="Resumo da tentativa">
                  <span>{tipoProva}</span>
                  {possuiPercentual && <strong>{resultado.percentual}%</strong>}
                  {totalQuestoes > 0 && (
                    <span>{resultado.acertos} de {totalQuestoes} questões</span>
                  )}
                  <span>{desfecho}</span>
                </div>

                {comparacao && (
                  <div className={`${styles.comparacao} ${styles[comparacao.classe]}`}>
                    <p>
                      <strong>Comparação:</strong> {comparacao.icone} {comparacao.status} em relação
                      à tentativa anterior
                    </p>
                  </div>
                )}

                <div className={styles.grid_topicos}>
                  <div className={styles.painel}>
                    <h4>Tópicos Dominados</h4>
                    {dominados.length > 0 ? (
                      dominados.map((topico, idx) => (
                        <div key={idx} className={styles.item_verde}>
                          <Check size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />{topico}
                        </div>
                      ))
                    ) : (
                      <p className={styles.vazio}>Nenhum tópico dominado.</p>
                    )}
                  </div>

                  <div className={styles.painel}>
                    <h4>Tópicos a Reforçar</h4>
                    {pendentes.length > 0 ? (
                      pendentes.map((topico, idx) => (
                        <div key={idx} className={styles.item_laranja}>
                          • {topico}
                        </div>
                      ))
                    ) : (
                      <p className={styles.vazio}>Nenhuma pendência encontrada.</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
