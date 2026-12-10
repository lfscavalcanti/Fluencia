import React, { useState, useEffect } from 'react';
import { provaService } from '../../services/prova';
import styles from './Prova.module.css';

/**
 * ✨ FL-004: Prova Diagnóstica - 60 questões mistas (diagnóstico)
 * - 10 questões de cada nível (A1-C2)
 * - Aleatórias
 * - Resultado identifica nível do aluno
 */
export function ProvaInicial({ alunoId, onProvaCompleta }) {
  const [prova, setProva] = useState(null);
  const [respostas, setRespostas] = useState({});
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // Carregar prova diagnóstica
  useEffect(() => {
    const carregar = async () => {
      try {
        const provaData = await provaService.criarProvaDiagnostica(alunoId);
        setProva(provaData);
      } catch (error) {
        console.error('Erro ao carregar prova:', error);
      } finally {
        setLoading(false);
      }
    };
    carregar();
  }, [alunoId]);

  const handleRespostaSelecionada = (questaoId, respostaId) => {
    setRespostas(prev => ({
      ...prev,
      [questaoId]: respostaId
    }));
  };

  const handleProxima = () => {
    if (currentQuestion < prova.questoes.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleAnterior = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleEnviar = async () => {
    setEnviando(true);
    try {
      const respostaIds = Object.values(respostas);
      const resultado = await provaService.finalizarProva(prova.id, respostaIds);
      
      // Callback com resultado
      if (onProvaCompleta) {
        onProvaCompleta(resultado);
      }
    } catch (error) {
      console.error('Erro ao enviar prova:', error);
      alert('Erro ao processar resultado. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  if (loading) return <div className={styles.loading}>Carregando prova...</div>;
  if (!prova) return <div className={styles.error}>Erro ao carregar prova</div>;

  const questaoAtual = prova.questoes?.[currentQuestion];
  const progresso = ((currentQuestion + 1) / prova.questoes.length) * 100;
  const respostasPreenchidas = Object.keys(respostas).length;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>🎵 Prova Diagnóstica</h2>
        <p className={styles.subtitle}>Vamos identificar seu nível de inglês</p>
        <p className={styles.info}>Esta prova avalia seus conhecimentos em todos os níveis (A1-C2)</p>
      </div>

      <div className={styles.progressBar}>
        <div className={styles.progress} style={{ width: `${progresso}%` }}></div>
      </div>
      <p className={styles.progressText}>
        Questão {currentQuestion + 1} de {prova.questoes.length} | Respondidas: {respostasPreenchidas}
      </p>

      {questaoAtual && (
        <div className={styles.questaoBox}>
          <h4 className={styles.questaoNumero}>Questão {currentQuestion + 1}</h4>
          <p className={styles.enunciado}>{questaoAtual.enunciado}</p>

          <div className={styles.opcoes}>
            {[
              { id: questaoAtual.id * 4 + 1, texto: questaoAtual.opcaoA, label: 'A' },
              { id: questaoAtual.id * 4 + 2, texto: questaoAtual.opcaoB, label: 'B' },
              { id: questaoAtual.id * 4 + 3, texto: questaoAtual.opcaoC, label: 'C' },
              { id: questaoAtual.id * 4 + 4, texto: questaoAtual.opcaoD, label: 'D' }
            ].map(opcao => (
              <label key={opcao.id} className={styles.opcao}>
                <input
                  type="radio"
                  name={`questao-${questaoAtual.id}`}
                  value={opcao.id}
                  checked={respostas[questaoAtual.id] === opcao.id}
                  onChange={() => handleRespostaSelecionada(questaoAtual.id, opcao.id)}
                />
                <span className={styles.opcaoLabel}>
                  <strong>{opcao.label})</strong> {opcao.texto}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className={styles.navegacao}>
        <button
          onClick={handleAnterior}
          disabled={currentQuestion === 0}
          className={styles.btnSecundario}
        >
          ← Anterior
        </button>

        {currentQuestion < prova.questoes.length - 1 ? (
          <button onClick={handleProxima} className={styles.btnPrimario}>
            Próxima →
          </button>
        ) : (
          <button
            onClick={handleEnviar}
            disabled={enviando || respostasPreenchidas === 0}
            className={styles.btnPrimario}
          >
            {enviando ? 'Enviando...' : '✅ Enviar Prova'}
          </button>
        )}
      </div>

      <p className={styles.dica}>
        💡 Responda todas as questões para concluir a prova
      </p>
    </div>
  );
}
