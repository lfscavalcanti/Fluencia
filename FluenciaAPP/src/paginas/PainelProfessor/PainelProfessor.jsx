import { useState, useEffect, useCallback } from 'react';
import styles from './PainelProfessor.module.css';
import professorService from '../../services/professor';
import PaginaGestaoQuestoes from '../GestaoQuestoes/GestaoQuestoes';

const PainelProfessor = ({ onVoltar }) => {
  const [professor, setProfessor] = useState(null);
  const [codigo, setCodigo] = useState('');
  const [senha, setSenha] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [telaTrocarSenha, setTelaTrocarSenha] = useState(false);

  const [abaAtiva, setAbaAtiva] = useState('alunos');
  const [alunos, setAlunos] = useState([]);
  const [alunoSelecionado, setAlunoSelecionado] = useState(null);
  const [resultadosAluno, setResultadosAluno] = useState([]);

  const [novaQuestao, setNovaQuestao] = useState({
    nivel: 'A1',
    topico: '',
    enunciado: '',
    opcaoA: '',
    opcaoB: '',
    opcaoC: '',
    opcaoD: '',
    opcaoE: 'Não sei responder',
    respostaCorreta: 'B'
  });

  const [erro, setErro] = useState(null);
  const [sucesso, setSucesso] = useState(null);

  const carregarAlunos = useCallback(() => {
    professorService.listarAlunos()
      .then((res) => setAlunos(res.data))
      .catch(() => setErro('Não foi possível carregar os alunos.'));
  }, []);

  useEffect(() => {
    if (professor && !professor.primeiroAcesso) {
      carregarAlunos();
    }
  }, [professor, carregarAlunos]);

  const handleLogin = (e) => {
    e.preventDefault();
    setErro(null);
    setSucesso(null);

    professorService.login(codigo, senha)
      .then((res) => {
        setProfessor(res.data);
        if (res.data.primeiroAcesso) {
          setTelaTrocarSenha(true);
        }
      })
      .catch(() => setErro('Código ou senha incorretos.'));
  };

  const handleTrocarSenha = (e) => {
    e.preventDefault();
    setErro(null);

    if (novaSenha.length !== 4) {
      setErro('A nova senha deve ter 4 dígitos.');
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setErro('As senhas não coincidem.');
      return;
    }

    professorService.alterarSenha(novaSenha)
      .then(() => {
        setSucesso('Senha alterada com sucesso!');
        setTelaTrocarSenha(false);
        setProfessor({ ...professor, primeiroAcesso: false });
      })
      .catch(() => setErro('Erro ao alterar senha.'));
  };

  const handleVerResultados = (aluno) => {
    setAlunoSelecionado(aluno);
    setResultadosAluno([]);
    setErro(null);

    professorService.obterResultadosAluno(aluno.id)
      .then((res) => {
        const dados = res.data;
        if (dados && !Array.isArray(dados)) {
          setResultadosAluno([dados]);
        } else if (Array.isArray(dados)) {
          setResultadosAluno(dados);
        }
      })
      .catch(() => setErro('Nenhum teste encontrado para este aluno.'));
  };

  const handleLogout = async () => {
    setErro(null);
    try {
      await professorService.logout();
      setProfessor(null);
    } catch (error) {
      if (error.response?.status === 401) {
        setProfessor(null);
      } else {
        setErro('Não foi possível encerrar a sessão. Tente novamente.');
      }
    }
  };

  const handleSalvarQuestao = (e) => {
    e.preventDefault();
    setErro(null);
    setSucesso(null);

    professorService.cadastrarQuestao(novaQuestao)
      .then(() => {
        setSucesso('Questão cadastrada com sucesso!');
        setNovaQuestao({
          nivel: 'A1',
          topico: '',
          enunciado: '',
          opcaoA: '',
          opcaoB: '',
          opcaoC: '',
          opcaoD: '',
          opcaoE: 'Não sei responder',
          respostaCorreta: 'B'
        });
      })
      .catch(() => setErro('Erro ao cadastrar questão.'));
  };

  // 1. Tela de Trocar Senha no 1º Acesso
  if (telaTrocarSenha) {
    return (
      <div className={styles.box_login}>
        <h3 style={{ textAlign: 'center', color: '#4a1525', marginBottom: '8px' }}>Primeiro Acesso</h3>
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#666', marginBottom: '15px' }}>
          Defina sua nova senha de 4 dígitos.
        </p>

        {erro && <p className={styles.erro}>{erro}</p>}

        <form onSubmit={handleTrocarSenha}>
          <div className={styles.campo}>
            <label>Nova Senha (4 dígitos):</label>
            <input
              type="password"
              maxLength="4"
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              placeholder="Ex: 2468"
              required
            />
          </div>

          <div className={styles.campo}>
            <label>Confirmar Senha:</label>
            <input
              type="password"
              maxLength="4"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              placeholder="Repita a senha"
              required
            />
          </div>

          <button type="submit" className={styles.btn_salvar}>
            Salvar e Entrar
          </button>
        </form>
      </div>
    );
  }

  // 2. Tela de Login do Professor
  if (!professor) {
    return (
      <div className={styles.box_login}>
        <h3 style={{ textAlign: 'center', color: '#4a1525', marginBottom: '8px' }}>Área do Professor</h3>
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#666', marginBottom: '15px' }}>
          Acesso exclusivo para docentes da Art Manha
        </p>

        {erro && <p className={styles.erro}>{erro}</p>}

        <form onSubmit={handleLogin}>
          <div className={styles.campo}>
            <label>Código de Acesso (4 dígitos):</label>
            <input
              type="text"
              maxLength="4"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              placeholder="Ex: 0001"
              required
            />
          </div>

          <div className={styles.campo}>
            <label>Senha:</label>
            <input
              type="password"
              maxLength="10"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha"
              required
            />
          </div>

          <button type="submit" className={styles.btn_salvar}>
            Entrar
          </button>

          <button
            type="button"
            onClick={onVoltar}
            className={styles.btn_sair}
            style={{ width: '100%', marginTop: '10px' }}
          >
            Voltar para o Aluno
          </button>
        </form>
      </div>
    );
  }

  // 3. Painel Principal do Professor (Logado)
  return (
    <div className={styles.card}>
      <div className={styles.cabecalho}>
        <div>
          <h2 className={styles.titulo}>Painel do Docente</h2>
          <p className={styles.subtitulo}>Professor: {professor.nome} (Código: {professor.codigo})</p>
        </div>
        <button type="button" onClick={handleLogout} className={styles.btn_sair}>
          Sair
        </button>
      </div>

      <div className={styles.nav_abas}>
        <button
          type="button"
          className={`${styles.aba} ${abaAtiva === 'alunos' ? styles.aba_ativa : ''}`}
          onClick={() => { setAbaAtiva('alunos'); setAlunoSelecionado(null); }}
        >
          Alunos e Resultados
        </button>
        <button
          type="button"
          className={`${styles.aba} ${abaAtiva === 'questoes' ? styles.aba_ativa : ''}`}
          onClick={() => setAbaAtiva('questoes')}
        >
          Cadastrar Questão
        </button>
        <button
          type="button"
          className={`${styles.aba} ${abaAtiva === 'gerenciar' ? styles.aba_ativa : ''}`}
          onClick={() => setAbaAtiva('gerenciar')}
        >
          Gerenciar Questões
        </button>
      </div>

      {erro && <p className={styles.erro}>{erro}</p>}
      {sucesso && <p className={styles.sucesso}>{sucesso}</p>}

      {/* ABA 1: LISTA DE ALUNOS */}
      {abaAtiva === 'alunos' && (
        <div>
          <div
            className={styles.tabelaContainer}
            role="region"
            aria-label="Lista de alunos e resultados"
            tabIndex={0}
          >
            <table className={styles.tabela}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Cadastro</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {alunos.map((a) => (
                  <tr key={a.id}>
                    <td>#{a.id}</td>
                    <td><strong>{a.nome}</strong></td>
                    <td>{a.email}</td>
                    <td>{new Date(a.dataCadastro).toLocaleDateString()}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleVerResultados(a)}
                        className={styles.btn_pequeno}
                      >
                        Ver Resultados
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {alunoSelecionado && (
            <div className={styles.card_detalhes}>
              <h4>Histórico: {alunoSelecionado.nome}</h4>
              {resultadosAluno.length === 0 ? (
                <p style={{ fontSize: '12px', color: '#666' }}>Nenhum teste concluído por este aluno.</p>
              ) : (
                resultadosAluno.map((res) => (
                  <div key={res.id} className={styles.item_historico}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <strong>Nível: {res.nivelIdentificado}</strong>
                      <span style={{ fontSize: '11px', color: '#777' }}>
                        {new Date(res.dataAvaliacao).toLocaleString()}
                      </span>
                    </div>
                    <div style={{ fontSize: '12px', marginBottom: '4px' }}>
                      <strong>Dominados:</strong> {res.topicosDominados || 'Nenhum'}
                    </div>
                    <div style={{ fontSize: '12px', marginBottom: '4px' }}>
                      <strong>A Melhorar:</strong> {res.topicosPendentes || 'Nenhum'}
                    </div>
                    <div className={styles.plano_box}>
                      <strong>Plano de Estudos (IA):</strong>
                      <p style={{ margin: '4px 0 0 0' }}>{res.planoEstudos}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* ABA 2: CADASTRAR QUESTÃO */}
      {abaAtiva === 'questoes' && (
        <form onSubmit={handleSalvarQuestao}>
          <div className={styles.linha_dupla}>
            <div className={styles.campo}>
              <label>Nível (CEFR):</label>
              <select
                value={novaQuestao.nivel}
                onChange={(e) => setNovaQuestao({ ...novaQuestao, nivel: e.target.value })}
              >
                <option value="A1">A1 - Iniciante</option>
                <option value="A2">A2 - Básico</option>
                <option value="B1">B1 - Intermediário</option>
                <option value="B2">B2 - Intermediário Superior</option>
                <option value="C1">C1 - Avançado</option>
                <option value="C2">C2 - Proficiente</option>
              </select>
            </div>

            <div className={styles.campo}>
              <label>Tópico Gramatical:</label>
              <input
                type="text"
                placeholder="Ex: Verb To Be, Simple Past..."
                value={novaQuestao.topico}
                onChange={(e) => setNovaQuestao({ ...novaQuestao, topico: e.target.value })}
                required
              />
            </div>
          </div>

          <div className={styles.campo}>
            <label>Enunciado da Pergunta:</label>
            <textarea
              rows="3"
              placeholder="Digite a pergunta da prova..."
              value={novaQuestao.enunciado}
              onChange={(e) => setNovaQuestao({ ...novaQuestao, enunciado: e.target.value })}
              required
            />
          </div>

          <div className={styles.linha_dupla}>
            <div className={styles.campo}>
              <label>Opção A:</label>
              <input
                type="text"
                value={novaQuestao.opcaoA}
                onChange={(e) => setNovaQuestao({ ...novaQuestao, opcaoA: e.target.value })}
                required
              />
            </div>
            <div className={styles.campo}>
              <label>Opção B:</label>
              <input
                type="text"
                value={novaQuestao.opcaoB}
                onChange={(e) => setNovaQuestao({ ...novaQuestao, opcaoB: e.target.value })}
                required
              />
            </div>
          </div>

          <div className={styles.linha_dupla}>
            <div className={styles.campo}>
              <label>Opção C:</label>
              <input
                type="text"
                value={novaQuestao.opcaoC}
                onChange={(e) => setNovaQuestao({ ...novaQuestao, opcaoC: e.target.value })}
                required
              />
            </div>
            <div className={styles.campo}>
              <label>Opção D:</label>
              <input
                type="text"
                value={novaQuestao.opcaoD}
                onChange={(e) => setNovaQuestao({ ...novaQuestao, opcaoD: e.target.value })}
                required
              />
            </div>
          </div>

          <div className={styles.linha_dupla}>
            <div className={styles.campo}>
              <label>Opção E (Elimina o Chute):</label>
              <input
                type="text"
                value={novaQuestao.opcaoE}
                onChange={(e) => setNovaQuestao({ ...novaQuestao, opcaoE: e.target.value })}
                required
              />
            </div>

            <div className={styles.campo}>
              <label>Gabarito Correto:</label>
              <select
                value={novaQuestao.respostaCorreta}
                onChange={(e) => setNovaQuestao({ ...novaQuestao, respostaCorreta: e.target.value })}
              >
                <option value="A">Opção A</option>
                <option value="B">Opção B</option>
                <option value="C">Opção C</option>
                <option value="D">Opção D</option>
              </select>
            </div>
          </div>

          <button type="submit" className={styles.btn_salvar}>
            Salvar Questão
          </button>
        </form>
      )}
      {/* ABA 3: GERENCIAR QUESTÕES */}
      {abaAtiva === 'gerenciar' && (
        <PaginaGestaoQuestoes professor={professor} />
      )}
    </div>
  );
};

export default PainelProfessor;