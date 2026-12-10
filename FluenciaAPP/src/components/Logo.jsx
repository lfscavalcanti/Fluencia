import React from 'react';
import styles from './Logo.module.css';

export function Logo() {
  return (
    <div className={styles.logoContainer}>
      <img 
        src="/src/assets/images/art-manha-logo.png" 
        alt="ART MANHA - Escola de Música e Idiomas" 
        className={styles.logoImage}
        title="ART MANHA - Sinais de Canto"
      />
    </div>
  );
}
