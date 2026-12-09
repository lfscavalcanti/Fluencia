import { useState, useEffect } from 'react';
import styles from './Prova.module.css';
import testeService from '../../services/teste';

const Prova = ({ aluno, onFinalizarProva }) => {
  const [questoes, setQuestoes] = useState([]);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState([]);
  const [opcaoSelecionada, setOpcaoSelecionada] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    testeService.obterQuestoes()
      .then((response) => {
        setQuestoes(response.data);
        setCarregando(false);
      })
      .catch((err) => {
        console.log(err);
        setErro('Não foi possível carregar as questões da prova.');
        setCarregando(false);
      });
  }, []);

  const handleProxima = () => {
    if (!opcaoSelecionada) {
      alert('Por favor, selecione uma opção antes de avançar.');
      return;
    }

    const questaoAtual = questoes[indiceAtual];
    const novasRespostas = [
      ...respostas,
      {
        questaoId: questaoAtual.id,
        opcaoEscolhida: opcaoSelecionada
      }
    ];

    setRespostas(novasRespostas);
    setOpcaoSelecionada('');

    if (indiceAtual + 1 < questoes.length) {
      setIndiceAtual(indiceAtual + 1);
    } else {
      submeterProva(novasRespostas);
    }
  };

  const submeterProva = (respostasFinais) => {
    setEnviando(true);
    setErro(null);

    testeService.responderProva(aluno.id, respostasFinais)
      .then((response) => {
        onFinalizarProva(response.data);
      })
      .catch((err) => {
        console.log(err);
        setErro('Erro ao processar respostas da prova.');
        setEnviando(false);
      });
  };

  if (carregando) return <p className={styles.status}>Carregando questões da prova...</p>;
  if (enviando) return <p className={styles.status}>Avaliando respostas e gerando plano de estudos com IA...</p>;
  if (erro) return <p className={styles.status}>{erro}</p>;
  if (questoes.length === 0) return <p className={styles.status}>Nenhuma questão cadastrada para o teste.</p>;

  const questao = questoes[indiceAtual];
  const opcoes = [
    { letra: 'A', texto: questao.opcaoA },
    { letra: 'B', texto: questao.opcaoB },
    { letra: 'C', texto: questao.opcaoC },
    { letra: 'D', texto: questao.opcaoD },
    { letra: 'E', texto: questao.opcaoE || 'Não sei responder' }
  ];

  return (
    <div className={styles.card}>
      <div className={styles.cabecalho}>
        <span>Aluno: <strong>{aluno.nome}</strong></span>
        <span>Questão {indiceAtual + 1} de {questoes.length}</span>
      </div>

      <span className={styles.topico}>{questao.topico} ({questao.nivel})</span>
      <h3 className={styles.enunciado}>{questao.enunciado}</h3>

      <div className={styles.lista_opcoes}>
        {opcoes.map((op) => (
          <label
            key={op.letra}
            className={`${styles.item_opcao} ${op.letra === 'E' ? styles.opcao_e : ''} ${opcaoSelecionada === op.letra ? styles.item_selecionado : ''}`}
          >
            <input
              type="radio"
              name="opcao"
              value={op.letra}
              checked={opcaoSelecionada === op.letra}
              onChange={() => setOpcaoSelecionada(op.letra)}
            />
            <strong>{op.letra})</strong>&nbsp;{op.texto}
          </label>
        ))}
      </div>

      <button type="button" onClick={handleProxima} className={styles.botao}>
        {indiceAtual + 1 === questoes.length ? 'Finalizar Prova' : 'Próxima Questão'}
      </button>
    </div>
  );
};

export default Prova;