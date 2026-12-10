import styles from './Logo.module.css';

export default function Logo() {
  return (
    <div className={styles.logoContainer}>
      {/* ✨ FL-004: TODO - Importar logo PNG de ART MANHA (marrom #7A2F2F + piano/music notes) */}
      <div className={styles.logoPlaceholder}>
        🎼 ART MANHA 🎼
      </div>
    </div>
  );
}
