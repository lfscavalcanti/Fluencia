import React from 'react';
import styles from './Prova.module.css';

/**
 * ✨ FL-004: Badge/Indicador do nível atual do aluno
 * - Exibe nível atual
 * - Mostra certificados conquistados
 * - CTA para próxima ação
 */
export function IndicadorNivel({ nivel, certificados = [] }) {
  return (
    <div className={styles.indicadorContainer}>
      <div className={styles.indicador}>
        <div className={styles.nivelPrincipal}>
          <h3>🎵 NÍVEL ATUAL</h3>
          <p className={styles.nivelBadge}>{nivel}</p>
        </div>

        {certificados && certificados.length > 0 && (
          <div className={styles.certificados}>
            <h4>🏆 Certificados Conquistados</h4>
            <div className={styles.listaCertificados}>
              {certificados.map((cert, index) => (
                <span key={index} className={styles.certificadoBadge}>
                  {cert}
                </span>
              ))}
            </div>
          </div>
        )}

        {!certificados || certificados.length === 0 && (
          <p className={styles.mensagem}>
            Complete um nível para ganhar seu primeiro certificado!
          </p>
        )}
      </div>
    </div>
  );
}
