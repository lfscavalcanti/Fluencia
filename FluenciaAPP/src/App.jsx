import { useState } from 'react';
import './styles/colors.css';
import CadastroAluno from './paginas/CadastroAluno/CadastroAluno.jsx';
import { SelecaoProva } from './paginas/Prova/SelecaoProva.jsx';
import { IndicadorNivel } from './paginas/Prova/IndicadorNivel.jsx';
import { ResultadoProva } from './paginas/Prova/ResultadoProva.jsx';
import Resultado from './paginas/Resultado/Resultado.jsx';
import PainelProfessor from './paginas/PainelProfessor/PainelProfessor.jsx';
import PaginaHistorico from './paginas/Historico/Historico.jsx';
import PaginaMeusCertificados from './paginas/MeusCertificados/MeusCertificados.jsx';
import Logo from './components/Logo/Logo.jsx';
import alunoService from './services/aluno.js';
import { listarCertificados } from './services/certificado.js';

function App() {
  const [perfilAtivo, setPerfilAtivo] = useState('aluno');
  const [aluno, setAluno] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [resultadoNivel, setResultadoNivel] = useState(null);
  const [tipoProvaAtual, setTipoProvaAtual] = useState('Progressao');
  const [telaAtiva, setTelaAtiva] = useState('prova'); // 'prova' | 'historico' | 'certificados'
  const [certificados, setCertificados] = useState([]);
  const [certificadosCarregando, setCertificadosCarregando] = useState(false);
  const [erroCertificados, setErroCertificados] = useState(null);
  const [erroResultado, setErroResultado] = useState(null);

  const carregarCertificados = async (alunoId) => {
    setCertificadosCarregando(true);
    setErroCertificados(null);

    try {
      const dados = await listarCertificados(alunoId);
      setCertificados(dados.map((certificado) => certificado.nivel));
    } catch (error) {
      console.error('Erro ao carregar certificados do aluno:', error);
      setCertificados([]);
      setErroCertificados('Não foi possível carregar os certificados.');
    } finally {
      setCertificadosCarregando(false);
    }
  };

  const handleNovoAluno = (alunoCadastrado) => {
    setAluno(alunoCadastrado);
    setResultado(null);
    setResultadoNivel(null);
    setCertificados([]);
    setCertificadosCarregando(false);
    setErroCertificados(null);
    setErroResultado(null);
  };

  const handleAlunoExistente = (alunoCadastrado) => {
    setAluno(alunoCadastrado);
    setResultado(null);
    setResultadoNivel(null);
    setErroResultado(null);
    setTelaAtiva('prova');

    alunoService.obterResultados(alunoCadastrado.id)
      .then((res) => {
        const dados = res.data;
        if (Array.isArray(dados) && dados.length > 0) {
          setResultado(dados[0]);
        } else if (dados && !Array.isArray(dados)) {
          setResultado(dados);
        } else {
          setResultado(null);
        }
      }).catch((error) => {
        if (error.response?.status === 404) {
          setResultado(null);
          return;
        }

        console.error('Erro ao carregar resultados do aluno:', error);
        setResultado(null);
        setErroResultado('Não foi possível carregar os resultados do aluno.');
      });

    void carregarCertificados(alunoCadastrado.id);
  };

  const handleFinalizarProva = (resultadoFinal) => {
    setResultadoNivel(resultadoFinal);
    setTipoProvaAtual(resultadoFinal.tipoProva);
    setErroResultado(null);
    setAluno((atual) => atual ? {
      ...atual,
      JaFezDiagnostico: resultadoFinal.tipoProva === 'Diagnostica' ? true : atual.JaFezDiagnostico,
      jaFezDiagnostico: resultadoFinal.tipoProva === 'Diagnostica' ? true : atual.jaFezDiagnostico,
      nivelAtual: resultadoFinal.proximoNivel || atual.nivelAtual || atual.NivelAtual,
      NivelAtual: resultadoFinal.proximoNivel || atual.NivelAtual || atual.nivelAtual
    } : atual);

    if (resultadoFinal.avancouNivel && aluno?.id) {
      void carregarCertificados(aluno.id);
    }
  };

  const handleFazerNovoTeste = () => {
    setResultado(null);
    setResultadoNivel(null);
    setTelaAtiva('prova');
  };

  const handleSair = () => {
    setAluno(null);
    setResultado(null);
    setResultadoNivel(null);
    setCertificados([]);
    setCertificadosCarregando(false);
    setErroCertificados(null);
    setErroResultado(null);
  };

  return (
    <div className="app-shell">
      <div className="app-content">
      <header className="app-header">
        <Logo />

        {!aluno && (
          <div className="profile-switch">
            <button
              type="button"
              onClick={() => setPerfilAtivo('aluno')}
              className={`profile-switch-button ${perfilAtivo === 'aluno' ? 'is-active' : ''}`}
            >
              Aluno
            </button>
            <button
              type="button"
              onClick={() => setPerfilAtivo('professor')}
              className={`profile-switch-button ${perfilAtivo === 'professor' ? 'is-active' : ''}`}
            >
              Professor
            </button>
          </div>
        )}
      </header>

      {perfilAtivo === 'professor' && (
        <PainelProfessor onVoltar={() => setPerfilAtivo('aluno')} />
      )}

      {perfilAtivo === 'aluno' && (
        <main className="app-main">
          {!aluno && (
            <CadastroAluno 
              onAlunoCadastrado={handleNovoAluno} 
              onAlunoExistente={handleAlunoExistente}
            />
          )}

          {aluno && !resultado && (
            <>
              {erroResultado ? (
                <p className="app-message app-message-error" role="alert">{erroResultado}</p>
              ) : (
                <>
              <IndicadorNivel
                nivel={aluno.nivelAtual || aluno.NivelAtual || 'A1'}
                jaFezDiagnostico={Boolean(aluno.JaFezDiagnostico ?? aluno.jaFezDiagnostico)}
                certificados={certificados}
                carregandoCertificados={certificadosCarregando}
                erroCertificados={erroCertificados}
                onIniciarProva={() => document.getElementById('prova-atual')?.scrollIntoView({ behavior: 'smooth' })}
              />
              {resultadoNivel ? (
                <ResultadoProva
                  resultado={resultadoNivel}
                  tipoProva={tipoProvaAtual}
                  nivelAtual={aluno.nivelAtual || aluno.NivelAtual || 'A1'}
                  alunoId={aluno.id}
                  onContinuar={() => setResultadoNivel(null)}
                />
              ) : (
                <div id="prova-atual">
                  <SelecaoProva aluno={aluno} onProvaCompleta={handleFinalizarProva} />
                </div>
              )}
                </>
              )}
            </>
          )}

          {aluno && resultado && (
            <div>
              <div className="student-navigation">
                <button
                  type="button"
                  onClick={() => setTelaAtiva('prova')}
                  className={`student-navigation-button ${telaAtiva === 'prova' ? 'is-active' : ''}`}
                  aria-pressed={telaAtiva === 'prova'}
                >
                  Resultado
                </button>

                <button
                  type="button"
                  onClick={() => setTelaAtiva('historico')}
                  className={`student-navigation-button ${telaAtiva === 'historico' ? 'is-active' : ''}`}
                  aria-pressed={telaAtiva === 'historico'}
                >
                  Histórico
                </button>

                <button
                  type="button"
                  onClick={() => setTelaAtiva('certificados')}
                  className={`student-navigation-button ${telaAtiva === 'certificados' ? 'is-active' : ''}`}
                  aria-pressed={telaAtiva === 'certificados'}
                >
                  Meus Certificados
                </button>

                <button
                  type="button"
                  onClick={handleSair}
                  className="student-navigation-button"
                >
                  Sair da Conta
                </button>
              </div>

              {telaAtiva === 'prova' && (
                <Resultado 
                  resultado={resultado} 
                  onReiniciar={handleFazerNovoTeste} 
                />
              )}

              {telaAtiva === 'historico' && (
                <PaginaHistorico aluno={aluno} />
              )}

              {telaAtiva === 'certificados' && (
                <PaginaMeusCertificados aluno={aluno} />
              )}
            </div>
          )}
        </main>
      )}
      </div>
    </div>
  );
}

export default App;