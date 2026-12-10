import React from 'react';
import styles from './Prova.module.css';

/**
 * ✨ FL-004: Exibir resultado da prova (diagnóstico ou progressão)
 */
export function ResultadoProva({ resultado, tipoProva, nivelAtual, onContinuar }) {
  const passou = resultado.percentual >= 80;
  const ehDiagnostico = tipoProva === 'Diagnostica';
  const proximoNivel = resultado.proximoNivel;

  return (
    <div className={styles.resultadoContainer}>
      <div className={styles.resultadoBox}>
        {passou ? (
          <>
            <h2 className={styles.sucesso}>🎉 Parabéns!</h2>
            <p className={styles.mensagemSucesso}>Você foi aprovado!</p>
          </>
        ) : (
          <>
            <h2 className={styles.alerta}>⚠️ Quase lá!</h2>
            <p className={styles.mensagemAlerta}>Você não atingiu o mínimo de 80%</p>
          </>
        )}

        <div className={styles.percentualBox}>
          <p className={styles.percentual}>{resultado.percentual}%</p>
          <p className={styles.acertos}>{resultado.acertos} acertos de {resultado.total} questões</p>
        </div>

        {ehDiagnostico ? (
          <>
            <div className={styles.nivelBox}>
              <h3>🎵 Seu Nível: {resultado.nivelIdentificado}</h3>
              <p>Você começará estudando em nível <strong>{resultado.nivelIdentificado}</strong></p>
            </div>
          </>
        ) : (
          <>
            {passou && proximoNivel && (
              <div className={styles.avancoBox}>
                <h3>🌟 Próximo Nível Liberado!</h3>
                <p>Você avançou de <strong>{nivelAtual}</strong> para <strong>{proximoNivel}</strong></p>
                <p className={styles.certificado}>🏆 Certificado {nivelAtual} conquistado!</p>
              </div>
            )}
            
            {!passou && (
              <div className={styles.continuarBox}>
                <p>Continue praticando nível <strong>{nivelAtual}</strong></p>
                <p className={styles.encorajamento}>Você está perto de conseguir! Tente novamente.</p>
              </div>
            )}
          </>
        )}

        <div className={styles.acoes}>
          <button onClick={onContinuar} className={styles.btnPrimario}>
            {ehDiagnostico ? '🎵 Começar Nível' : (passou ? '🌟 Avançar' : '🔄 Tentar Novamente')}
          </button>
          
          {!ehDiagnostico && passou && (
            <button onClick={() => window.print()} className={styles.btnSecundario}>
              📥 Download Certificado
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
