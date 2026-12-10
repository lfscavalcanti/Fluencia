import { useState } from 'react';
import './styles/colors.css';
import CadastroAluno from './paginas/CadastroAluno/CadastroAluno.jsx';
import Prova from './paginas/Prova/Prova.jsx';
import Resultado from './paginas/Resultado/Resultado.jsx';
import PainelProfessor from './paginas/PainelProfessor/PainelProfessor.jsx';
import PaginaHistorico from './paginas/Historico/Historico.jsx';
import PaginaMeusCertificados from './paginas/MeusCertificados/MeusCertificados.jsx';
import Logo from './components/Logo/Logo.jsx';
import alunoService from './services/aluno.js';

function App() {
  const [perfilAtivo, setPerfilAtivo] = useState('aluno');
  const [aluno, setAluno] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [telaAtiva, setTelaAtiva] = useState('prova'); // 'prova' | 'historico' | 'certificados'

  const handleNovoAluno = (alunoCadastrado) => {
    setAluno(alunoCadastrado);
    setResultado(null);
  };

  const handleAlunoExistente = (alunoCadastrado) => {
    setAluno(alunoCadastrado);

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
      })
      .catch(() => {
        setResultado(null);
      });
  };

  const handleFinalizarProva = (resultadoFinal) => {
    setResultado(resultadoFinal);
  };

  const handleFazerNovoTeste = () => {
    setResultado(null);
  };

  const handleSair = () => {
    setAluno(null);
    setResultado(null);
  };

  return (
    <div>
      <header style={{ textAlign: 'center', padding: '25px 10px 10px 10px' }}>
        <Logo />
        <h1 style={{ fontFamily: 'Georgia, serif', color: '#4a1525', letterSpacing: '2px', margin: '0 0 4px 0' }}>
          ART MANHA
        </h1>
        <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '3px', color: '#7a6060', margin: '0 0 15px 0' }}>
          Escola de Música e Idiomas
        </p>

        {!aluno && (
          <div style={{ display: 'inline-flex', backgroundColor: '#ede3d8', borderRadius: '20px', padding: '4px' }}>
            <button
              type="button"
              onClick={() => setPerfilAtivo('aluno')}
              style={{
                padding: '6px 18px',
                borderRadius: '16px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '13px',
                backgroundColor: perfilAtivo === 'aluno' ? '#ffffff' : 'transparent',
                color: perfilAtivo === 'aluno' ? '#4a1525' : '#6b4d4d'
              }}
            >
              Aluno
            </button>
            <button
              type="button"
              onClick={() => setPerfilAtivo('professor')}
              style={{
                padding: '6px 18px',
                borderRadius: '16px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '13px',
                backgroundColor: perfilAtivo === 'professor' ? '#ffffff' : 'transparent',
                color: perfilAtivo === 'professor' ? '#4a1525' : '#6b4d4d'
              }}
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
        <main>
          {!aluno && (
            <CadastroAluno 
              onAlunoCadastrado={handleNovoAluno} 
              onAlunoExistente={handleAlunoExistente}
            />
          )}

          {aluno && !resultado && (
            <Prova aluno={aluno} onFinalizarProva={handleFinalizarProva} />
          )}

          {aluno && resultado && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '15px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setTelaAtiva('prova')}
                  style={{
                    padding: '6px 16px',
                    backgroundColor: telaAtiva === 'prova' ? '#581c2b' : '#f7eff1',
                    color: telaAtiva === 'prova' ? '#ffffff' : '#581c2b',
                    border: '1px solid #e5d9ce',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                >
                  Resultado
                </button>

                <button
                  type="button"
                  onClick={() => setTelaAtiva('historico')}
                  style={{
                    padding: '6px 16px',
                    backgroundColor: telaAtiva === 'historico' ? '#581c2b' : '#f7eff1',
                    color: telaAtiva === 'historico' ? '#ffffff' : '#581c2b',
                    border: '1px solid #e5d9ce',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                >
                  Histórico
                </button>

                <button
                  type="button"
                  onClick={() => setTelaAtiva('certificados')}
                  style={{
                    padding: '6px 16px',
                    backgroundColor: telaAtiva === 'certificados' ? '#581c2b' : '#f7eff1',
                    color: telaAtiva === 'certificados' ? '#ffffff' : '#581c2b',
                    border: '1px solid #e5d9ce',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                >
                  Meus Certificados
                </button>

                <button
                  type="button"
                  onClick={handleSair}
                  style={{
                    padding: '6px 16px',
                    backgroundColor: '#f7eff1',
                    color: '#581c2b',
                    border: '1px solid #e5d9ce',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                >
                  ← Sair da Conta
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
  );
}

export default App;