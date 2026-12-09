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

    if (idxAtual > idxAnterior) return { status: 'Melhorou', emoji: '📈', classe: 'melhorou' };
    if (idxAtual < idxAnterior) return { status: 'Piorou', emoji: '📉', classe: 'piorou' };
    return { status: 'Manteve', emoji: '➡️', classe: 'manteve' };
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

                {comparacao && (
                  <div className={`${styles.comparacao} ${styles[comparacao.classe]}`}>
                    <p>
                      <strong>Comparação:</strong> {comparacao.emoji} {comparacao.status} em relação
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
                          ✓ {topico}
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
