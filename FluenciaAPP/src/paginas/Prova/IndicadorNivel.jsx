import { Music, Award } from 'lucide-react';
import styles from './Prova.module.css';

/**
 * FL-004: Badge/Indicador do nível atual do aluno
 * - Exibe nível atual
 * - Mostra certificados conquistados
 * - CTA para próxima ação
 */
const PROXIMO_NIVEL = {
  A1: 'A2',
  A2: 'B1',
  B1: 'B2',
  B2: 'C1',
  C1: 'C2'
};

export function IndicadorNivel({
  nivel,
  jaFezDiagnostico = false,
  certificados = [],
  carregandoCertificados = false,
  erroCertificados = null,
  onIniciarProva
}) {
  const proximoNivel = PROXIMO_NIVEL[nivel];

  return (
    <div className={styles.indicadorContainer}>
      <div className={styles.indicador}>
        <div className={styles.nivelPrincipal}>
          <h3><Music size={18} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />NÍVEL ATUAL</h3>
          <p className={styles.nivelBadge}>{nivel}</p>
        </div>

        {certificados.length > 0 && (
          <div className={styles.certificados}>
            <h4><Award size={18} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 6 }} />Certificados Conquistados</h4>
            <div className={styles.listaCertificados}>
              {certificados.map((cert, index) => (
                <span key={index} className={styles.certificadoBadge}>
                  {cert}
                </span>
              ))}
            </div>
          </div>
        )}

        {carregandoCertificados && <p className={styles.mensagem}>Carregando certificados...</p>}
        {!carregandoCertificados && erroCertificados && (
          <p className={styles.erroCertificados} role="alert">{erroCertificados}</p>
        )}
        {!carregandoCertificados && !erroCertificados && certificados.length === 0 && (
          <p className={styles.mensagem}>Você ainda não possui certificados.</p>
        )}

        <div className={styles.proximoPasso}>
          <p>
            {!jaFezDiagnostico
              ? 'Conclua o diagnóstico para identificar seu nível.'
              : proximoNivel
                ? `Faça a prova ${nivel} para avançar para ${proximoNivel}.`
                : 'Você alcançou o nível máximo.'}
          </p>
          <button type="button" className={styles.btnPrimario} onClick={onIniciarProva}>
            {!jaFezDiagnostico ? 'Começar diagnóstico' : `Ir para prova ${nivel}`}
          </button>
        </div>
      </div>
    </div>
  );
}
