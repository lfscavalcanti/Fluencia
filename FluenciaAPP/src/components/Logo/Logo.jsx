import { Music } from 'lucide-react';
import styles from './Logo.module.css';

export default function Logo() {
  return (
    <a className={styles.logoLink} href="/" aria-label="ART MANHA — voltar ao início">
      <span className={styles.logoMark}>
        <Music size={28} aria-hidden="true" />
      </span>
      <span className={styles.logoText}>
        <span className={styles.brandName}>ART MANHA</span>
        <span className={styles.brandTagline}>Escola de Música e Idiomas</span>
      </span>
    </a>
  );
}
