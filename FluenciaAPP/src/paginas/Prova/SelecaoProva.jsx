import React from 'react';
import { ProvaInicial } from './ProvaInicial';
import { ProvaProgressao } from './ProvaProgressao';

/**
 * ✨ FL-004: Componente inteligente que seleciona qual prova exibir
 * - Se JaFezDiagnostico = false → Prova Diagnóstica (60 Q mistas)
 * - Se JaFezDiagnostico = true → Prova Progressão (20 Q nível atual)
 */
export function SelecaoProva({ aluno, onProvaCompleta }) {
  if (!aluno) {
    return <p>Carregando dados do aluno...</p>;
  }

  // Primeira vez: exibir diagnóstico
  if (!aluno.JaFezDiagnostico) {
    return <ProvaInicial alunoId={aluno.id} onProvaCompleta={onProvaCompleta} />;
  }

  // Depois: exibir progressão
  return <ProvaProgressao alunoId={aluno.id} nivelAtual={aluno.nivelAtual} onProvaCompleta={onProvaCompleta} />;
}
