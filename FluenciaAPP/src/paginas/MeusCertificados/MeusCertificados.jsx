import { Download } from 'lucide-react';

import { useState, useEffect } from 'react';
import { listarCertificados, downloadPDF } from '../../services/certificado';
import styles from './MeusCertificados.module.css';

export default function PaginaMeusCertificados({ aluno }) {
  const [certificados, setCertificados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [baixando, setBaixando] = useState(null);

  useEffect(() => {
    if (!aluno?.id) {
      return;
    }

    const carregar = async () => {
      try {
        setCarregando(true);
        setErro(null);
        const dados = await listarCertificados(aluno.id);
        setCertificados(dados || []);
      } catch (err) {
        console.error('Erro ao carregar certificados:', err);
        setErro(err.message || 'Erro ao carregar certificados');
      } finally {
        setCarregando(false);
      }
    };

    carregar();
  }, [aluno?.id]);

  const handleDownload = async (nivel) => {
    try {
      setBaixando(nivel);
      await downloadPDF(aluno.id, nivel);
    } catch (err) {
      setErro(`Erro ao baixar certificado ${nivel}: ${err.message}`);
    } finally {
      setBaixando(null);
    }
  };

  const formatarData = (dataString) => {
    return new Date(dataString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!aluno?.id) {
    return (
      <div className={styles.container}>
        <h1>Meus Certificados</h1>
        <div className={styles.erro}>
          <p>Aluno não autenticado</p>
        </div>
      </div>
    );
  }

  if (carregando) {
    return (
      <div className={styles.container}>
        <h1>Meus Certificados</h1>
        <p className={styles.mensagem}>Carregando certificados...</p>
      </div>
    );
  }

  if (erro && certificados.length === 0) {
    return (
      <div className={styles.container}>
        <h1>Meus Certificados</h1>
        <div className={styles.erro}>
          <p>Erro: {erro}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Meus Certificados</h1>
        <p className={styles.subtitulo}>
          Seus certificados de conclusão de nível estão disponíveis para download
        </p>
      </div>

      {certificados.length === 0 ? (
        <div className={styles.vazio}>
          <p>Você ainda não possui certificados.</p>
          <p className={styles.dica}>Complete um nível de avaliação para obter seu certificado!</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {certificados.map((cert) => (
            <div key={cert.id} className={styles.card}>
              <div className={styles.card_header}>
                <h2 className={styles.nivel}>{cert.nivel}</h2>
                <span className={styles.badge}>Concluído</span>
              </div>

              <div className={styles.info}>
                <div className={styles.info_item}>
                  <strong>Emitido em:</strong>
                  <p>{formatarData(cert.dataEmissao)}</p>
                </div>
                <div className={styles.info_item}>
                  <strong>Válido até:</strong>
                  <p>{formatarData(cert.dataValidade)}</p>
                </div>
              </div>

              <button
                onClick={() => handleDownload(cert.nivel)}
                disabled={baixando === cert.nivel}
                className={styles.botao_download}
              >
                {baixando === cert.nivel ? 'Baixando...' : <><Download size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Baixar Certificado</>}
              </button>
            </div>
          ))}
        </div>
      )}

      {erro && (
        <div className={styles.erro_message}>
          <p>{erro}</p>
        </div>
      )}
    </div>
  );
}
