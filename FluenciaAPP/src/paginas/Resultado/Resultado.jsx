import styles from './Resultado.module.css';

const Resultado = ({ resultado, onReiniciar }) => {
  let dominados = [];
  let pendentes = [];

  try {
    dominados = Array.isArray(resultado.topicosDominados)
      ? resultado.topicosDominados
      : JSON.parse(resultado.topicosDominados || '[]');
  } catch {
    dominados = [];
  }

  try {
    pendentes = Array.isArray(resultado.topicosPendentes)
      ? resultado.topicosPendentes
      : JSON.parse(resultado.topicosPendentes || '[]');
  } catch {
    pendentes = [];
  }

  const imprimirPDF = () => {
    window.print();
  };

  return (
    <div className={styles.card}>
      <div className={styles.cabecalho}>
        <div>
          <h2 className={styles.nome_aluno}>{resultado.nomeAluno || 'Aluno'}</h2>
          <p className={styles.data}>
            {new Date(resultado.dataAvaliacao).toLocaleDateString()} — Avaliação Art Manha
          </p>
        </div>
        <div className={styles.badge_nivel}>
          <h3>{resultado.nivelIdentificado}</h3>
        </div>
      </div>

      <div className={styles.grid_topicos}>
        <div className={styles.painel}>
          <h4>Tópicos Dominados</h4>
          {dominados.length > 0 ? (
            dominados.map((topico, idx) => (
              <div key={idx} className={styles.item_verde}>
                ✓ {topico}
              </div>
            ))
          ) : (
            <p style={{ fontSize: '12px', color: '#888' }}>Nenhum tópico dominado.</p>
          )}
        </div>

        <div className={styles.painel}>
          <h4>Tópicos a Reforçar</h4>
          {pendentes.length > 0 ? (
            pendentes.map((topico, idx) => (
              <div key={idx} className={styles.item_laranja}>
                • {topico}
              </div>
            ))
          ) : (
            <p style={{ fontSize: '12px', color: '#137333' }}>Nenhuma pendência encontrada.</p>
          )}
        </div>
      </div>

      <div className={styles.caixa_plano}>
        <h4>Plano de Estudos Personalizado (IA)</h4>
        <div className={styles.texto_plano}>
          {resultado.planoEstudos}
        </div>
      </div>

      <div className={styles.botoes}>
        <button type="button" onClick={imprimirPDF} className={styles.botao_pdf}>
          Salvar como PDF / Imprimir
        </button>
        <button type="button" onClick={onReiniciar} className={styles.botao_reiniciar}>
          Fazer Novo Teste
        </button>
      </div>
    </div>
  );
};

export default Resultado;