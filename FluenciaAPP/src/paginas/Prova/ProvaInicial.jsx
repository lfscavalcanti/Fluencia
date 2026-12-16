import { Music, CheckCircle2, Lightbulb } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { provaService } from '../../services/prova';
import styles from './Prova.module.css';

/**
 * FL-004: Prova Diagnóstica - 60 questões mistas (diagnóstico)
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
  const alunoIdCarregado = useRef(null);

  // Carregar prova diagnóstica
  useEffect(() => {
    if (alunoIdCarregado.current === alunoId) return;
    alunoIdCarregado.current = alunoId;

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

  const handleRespostaSelecionada = (questaoId, opcao) => {
    setRespostas(prev => ({
      ...prev,
      [questaoId]: opcao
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
      const respostasEnviadas = Object.entries(respostas).map(([questaoId, opcaoEscolhida]) => ({
        questaoId: Number(questaoId),
        opcaoEscolhida
      }));
      const resultado = await provaService.finalizarProva(prova.id, respostasEnviadas);
      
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
        <h2><Music size={20} style={{ verticalAlign: 'middle', marginRight: 8 }} />Prova Diagnóstica</h2>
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
              { opcao: 'A', texto: questaoAtual.opcaoA },
              { opcao: 'B', texto: questaoAtual.opcaoB },
              { opcao: 'C', texto: questaoAtual.opcaoC },
              { opcao: 'D', texto: questaoAtual.opcaoD },
              { opcao: 'E', texto: questaoAtual.opcaoE || 'Não sei responder' }
            ].map(opcao => (
              <label
                key={opcao.opcao}
                className={`${styles.opcao} ${opcao.opcao === 'E' ? styles.opcaoE : ''}`}
              >
                <input
                  type="radio"
                  name={`questao-${questaoAtual.id}`}
                  value={opcao.opcao}
                  checked={respostas[questaoAtual.id] === opcao.opcao}
                  onChange={() => handleRespostaSelecionada(questaoAtual.id, opcao.opcao)}
                />
                <span className={styles.opcaoLabel}>
                  <strong>{opcao.opcao})</strong> {opcao.texto}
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
            disabled={enviando || respostasPreenchidas !== prova.questoes.length}
            className={styles.btnPrimario}
          >
            {enviando ? 'Enviando...' : <><CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Enviar Prova</>}
          </button>
        )}
      </div>

      <p className={styles.dica}>
        <Lightbulb size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Responda todas as questões para concluir a prova
      </p>
    </div>
  );
}
