import { useState } from 'react';
import styles from './CadastroAluno.module.css';
import alunoService from '../../services/aluno';

const CadastroAluno = ({ onAlunoCadastrado, onAlunoExistente }) => {
  const [modo, setModo] = useState('novo'); // 'novo' ou 'existente'
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState(null);

  const handleSubmitNovo = (e) => {
    e.preventDefault();
    setErro(null);

    alunoService.cadastrarAluno(nome, email)
      .then((response) => {
        onAlunoCadastrado(response.data);
      })
      .catch((err) => {
        if (err.response && err.response.data) {
          setErro(err.response.data);
        } else {
          setErro('Não foi possível conectar com o servidor.');
        }
      });
  };

  const handleSubmitExistente = (e) => {
    e.preventDefault();
    setErro(null);

    alunoService.buscarPorEmail(email)
      .then((response) => {
        if (onAlunoExistente) {
          onAlunoExistente(response.data);
        } else {
          onAlunoCadastrado(response.data);
        }
      })
      .catch((err) => {
        if (err.response?.status === 404) {
          setErro('Nenhum aluno encontrado com este e-mail.');
        } else {
          setErro('Erro ao consultar o servidor.');
        }
      });
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.titulo}>Nivelamento de Inglês</h2>
      <p className={styles.subtitulo}>Art Manha — Escola de Música e Idiomas</p>

      <div className={styles.modos}>
        <button
          type="button"
          onClick={() => { setModo('novo'); setErro(null); }}
          className={`${styles.modoButton} ${modo === 'novo' ? styles.modoAtivo : ''}`}
          aria-pressed={modo === 'novo'}
        >
          Novo Aluno
        </button>

        <button
          type="button"
          onClick={() => { setModo('existente'); setErro(null); }}
          className={`${styles.modoButton} ${modo === 'existente' ? styles.modoAtivo : ''}`}
          aria-pressed={modo === 'existente'}
        >
          Já sou Aluno
        </button>
      </div>

      {erro && <p className={styles.erro}>{erro}</p>}

      {/* FORMULÁRIO 1: NOVO ALUNO */}
      {modo === 'novo' && (
        <form onSubmit={handleSubmitNovo}>
          <div className={styles.campo}>
            <label>Nome Completo:</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Digite seu nome"
              required
            />
          </div>

          <div className={styles.campo}>
            <label>E-mail:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu e-mail"
              required
            />
          </div>

          <button type="submit" className={styles.botao}>
            Iniciar Teste
          </button>
        </form>
      )}

      {/* FORMULÁRIO 2: ALUNO JÁ CADASTRADO */}
      {modo === 'existente' && (
        <form onSubmit={handleSubmitExistente}>
          <div className={styles.campo}>
            <label>Seu E-mail Cadastrado:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite o e-mail que você cadastrou"
              required
            />
          </div>

          <button type="submit" className={styles.botao}>
            Acessar Meus Testes
          </button>
        </form>
      )}
    </div>
  );
};

export default CadastroAluno;