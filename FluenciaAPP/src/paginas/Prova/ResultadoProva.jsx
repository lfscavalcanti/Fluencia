import { PartyPopper, AlertTriangle, Music, Sparkles, Award, RotateCcw, Download } from 'lucide-react';
import { useState } from 'react';
import { downloadPDF } from '../../services/certificado';
import styles from './Prova.module.css';

/**
 * FL-004: Exibir resultado da prova (diagnóstico ou progressão)
 */
export function ResultadoProva({ resultado, tipoProva, nivelAtual, alunoId, onContinuar }) {
  const ehDiagnostico = tipoProva === 'Diagnostica';
  const nivelConcluido = resultado.nivelIdentificado || nivelAtual;
  const proximoNivel = resultado.proximoNivel;
  const avancou = resultado.avancouNivel === true;
  const noNivelMaximo = !ehDiagnostico && nivelConcluido === 'C2' && resultado.percentual >= 80;
  const totalQuestoes = resultado.totalQuestoes ?? resultado.total;
  const [baixando, setBaixando] = useState(false);
  const [erroDownload, setErroDownload] = useState(null);

  const handleDownload = async () => {
    if (!alunoId || !nivelConcluido) {
      setErroDownload('Não foi possível identificar o certificado para download.');
      return;
    }

    try {
      setBaixando(true);
      setErroDownload(null);
      await downloadPDF(alunoId, nivelConcluido);
    } catch (error) {
      console.error('Erro ao baixar certificado:', error);
      setErroDownload('Não foi possível baixar o certificado. Tente novamente.');
    } finally {
      setBaixando(false);
    }
  };

  return (
    <div className={styles.resultadoContainer}>
      <div className={styles.resultadoBox}>
        {ehDiagnostico ? (
          <>
            <h2 className={styles.sucesso}><Music size={22} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 8 }} />Diagnóstico concluído</h2>
            <p className={styles.mensagemSucesso}>Seu nível foi identificado.</p>
          </>
        ) : avancou ? (
          <>
            <h2 className={styles.sucesso}><PartyPopper size={22} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 8 }} />Parabéns!</h2>
            <p className={styles.mensagemSucesso}>Você foi aprovado!</p>
          </>
        ) : noNivelMaximo ? (
          <>
            <h2 className={styles.sucesso}><Award size={22} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 8 }} />Nível máximo concluído</h2>
            <p className={styles.mensagemSucesso}>Você atingiu o aproveitamento necessário no nível C2.</p>
          </>
        ) : (
          <>
            <h2 className={styles.alerta}><AlertTriangle size={22} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 8 }} />Quase lá!</h2>
            <p className={styles.mensagemAlerta}>Você não atingiu o mínimo de 80%</p>
          </>
        )}

        <div className={styles.percentualBox}>
          <p className={styles.percentual}>{resultado.percentual}%</p>
          <p className={styles.acertos}>
            {totalQuestoes
              ? `${resultado.acertos} acertos de ${totalQuestoes} questões`
              : `${resultado.acertos} acertos`}
          </p>
        </div>

        {ehDiagnostico ? (
          <>
            <div className={styles.nivelBox}>
              <h3><Music size={18} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />Seu Nível: {nivelConcluido}</h3>
              <p>Você começará estudando em nível <strong>{nivelConcluido}</strong></p>
            </div>
          </>
        ) : (
          <>
            {avancou && proximoNivel && (
              <div className={styles.avancoBox}>
                <h3><Sparkles size={18} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />Próximo Nível Liberado!</h3>
                <p>Você avançou de <strong>{nivelConcluido}</strong> para <strong>{proximoNivel}</strong></p>
                <p className={styles.certificado}><Award size={16} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />Certificado {nivelConcluido} conquistado!</p>
              </div>
            )}
            
            {!avancou && !noNivelMaximo && (
              <div className={styles.continuarBox}>
                <p>Continue praticando nível <strong>{nivelConcluido}</strong></p>
                <p className={styles.encorajamento}>Você está perto de conseguir! Tente novamente.</p>
              </div>
            )}
          </>
        )}

        <div className={styles.acoes}>
          <button onClick={onContinuar} className={styles.btnPrimario}>
            {ehDiagnostico
              ? <><Music size={16} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />Começar nível {nivelConcluido}</>
              : (avancou
                ? <><Sparkles size={16} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />Avançar para {proximoNivel}</>
                : noNivelMaximo
                  ? 'Voltar ao painel'
                  : <><RotateCcw size={16} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />Tentar novamente em {nivelConcluido}</>)}
          </button>
          
          {!ehDiagnostico && avancou && (
            <button onClick={handleDownload} disabled={baixando} className={styles.btnSecundario}>
              <Download size={16} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />
              {baixando ? 'Baixando certificado...' : `Baixar certificado ${nivelConcluido}`}
            </button>
          )}
        </div>
        {erroDownload && <p className={styles.error} role="alert">{erroDownload}</p>}
      </div>
    </div>
  );
}
