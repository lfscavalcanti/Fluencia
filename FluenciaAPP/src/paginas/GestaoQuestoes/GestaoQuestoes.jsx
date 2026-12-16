import { Pencil, Trash2, X } from 'lucide-react';

import { useState, useEffect, useCallback } from 'react';
import { listarPorProfessor, criar, editar, deletar } from '../../services/questao';
import styles from './GestaoQuestoes.module.css';

const NIVEIS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const TOPICOS = ['Present Simple', 'Present Perfect', 'Past Simple', 'Passive Voice', 'Conditionals', 'Modal Verbs'];

export default function PaginaGestaoQuestoes({ professor }) {
  const [questoes, setQuestoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [exibirModal, setExibirModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [salvando, setSalvando] = useState(false);

  const [form, setForm] = useState({
    enunciado: '',
    opcaoA: '',
    opcaoB: '',
    opcaoC: '',
    opcaoD: '',
    respostaCorreta: 'A',
    nivel: 'B1',
    topico: 'Present Simple'
  });

  const carregar = useCallback(
    () => listarPorProfessor(professor.id),
    [professor]
  );

  useEffect(() => {
    if (!professor?.id) return;
    let ativo = true;

    carregar()
      .then((dados) => {
        if (ativo) {
          setQuestoes(dados || []);
          setErro(null);
        }
      })
      .catch((err) => {
        if (ativo) setErro(err.message || 'Erro ao carregar questões');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [professor, carregar]);

  const abrirModal = (questao = null) => {
    if (questao) {
      setEditando(questao.id);
      setForm({
        enunciado: questao.enunciado,
        opcaoA: questao.opcaoA,
        opcaoB: questao.opcaoB,
        opcaoC: questao.opcaoC,
        opcaoD: questao.opcaoD,
        respostaCorreta: questao.respostaCorreta,
        nivel: questao.nivel,
        topico: questao.topico
      });
    } else {
      setEditando(null);
      setForm({
        enunciado: '',
        opcaoA: '',
        opcaoB: '',
        opcaoC: '',
        opcaoD: '',
        respostaCorreta: 'A',
        nivel: 'B1',
        topico: 'Present Simple'
      });
    }
    setExibirModal(true);
  };

  const fecharModal = () => {
    setExibirModal(false);
    setEditando(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validarForm = () => {
    if (!form.enunciado.trim()) {
      setErro('Enunciado é obrigatório');
      return false;
    }
    if (form.enunciado.length > 1000) {
      setErro('Enunciado não pode exceder 1000 caracteres');
      return false;
    }
    if (!form.opcaoA.trim() || !form.opcaoB.trim() || !form.opcaoC.trim() || !form.opcaoD.trim()) {
      setErro('Todas as 4 opções são obrigatórias');
      return false;
    }
    if (new Set([form.opcaoA, form.opcaoB, form.opcaoC, form.opcaoD]).size !== 4) {
      setErro('Opções não podem ser duplicadas');
      return false;
    }
    return true;
  };

  const salvarQuestao = async () => {
    if (!validarForm()) return;

    try {
      setSalvando(true);
      setErro(null);

      const dados = {
        professorId: professor.id,
        enunciado: form.enunciado,
        opcaoA: form.opcaoA,
        opcaoB: form.opcaoB,
        opcaoC: form.opcaoC,
        opcaoD: form.opcaoD,
        respostaCorreta: form.respostaCorreta.charCodeAt(0),
        nivel: form.nivel,
        topico: form.topico
      };

      if (editando) {
        await editar(editando, dados);
        setErro(null);
      } else {
        await criar(dados);
        setErro(null);
      }

      setExibirModal(false);
      const questoesAtualizadas = await carregar();
      setQuestoes(questoesAtualizadas || []);
    } catch (err) {
      setErro(err.message || 'Erro ao salvar questão');
    } finally {
      setSalvando(false);
    }
  };

  const apagarQuestao = async (id) => {
    if (!window.confirm('Tem certeza que deseja deletar esta questão?')) return;

    try {
      setErro(null);
      await deletar(id);
      await carregar();
    } catch (err) {
      setErro(err.message || 'Erro ao deletar questão');
    }
  };

  if (!professor?.id) {
    return (
      <div className={styles.container}>
        <h1>Minha Gestão de Questões</h1>
        <div className={styles.erro}>
          <p>Professor não autenticado</p>
        </div>
      </div>
    );
  }

  if (carregando) {
    return (
      <div className={styles.container}>
        <h1>Minha Gestão de Questões</h1>
        <p className={styles.mensagem}>Carregando questões...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Minha Gestão de Questões</h1>
        <button onClick={() => abrirModal()} className={styles.botao_criar}>
          + Criar Nova Questão
        </button>
      </div>

      {erro && <div className={styles.erro}>{erro}</div>}

      {questoes.length === 0 ? (
        <div className={styles.vazio}>
          <p>Você ainda não criou nenhuma questão.</p>
          <button onClick={() => abrirModal()} className={styles.botao_criar_alt}>
            Criar primeira questão
          </button>
        </div>
      ) : (
        <div className={styles.lista}>
          {questoes.map((q) => (
            <div key={q.id} className={styles.card}>
              <div className={styles.card_header}>
                <h3>{q.enunciado.substring(0, 60)}...</h3>
                <span className={styles.badge_nivel}>{q.nivel}</span>
              </div>
              <div className={styles.card_body}>
                <p><strong>Tópico:</strong> {q.topico}</p>
                <p><strong>Resposta:</strong> {q.respostaCorreta}</p>
              </div>
              <div className={styles.card_footer}>
                <button onClick={() => abrirModal(q)} className={styles.botao_editar}>
                  <Pencil size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Editar
                </button>
                <button onClick={() => apagarQuestao(q.id)} className={styles.botao_deletar}>
                  <Trash2 size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Deletar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {exibirModal && (
        <div className={styles.modal_overlay} onClick={fecharModal}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modal_header}>
              <h2>{editando ? 'Editar Questão' : 'Criar Nova Questão'}</h2>
              <button onClick={fecharModal} className={styles.modal_close}><X size={16} /></button>
            </div>

            <div className={styles.modal_body}>
              <label>Enunciado *</label>
              <textarea
                name="enunciado"
                value={form.enunciado}
                onChange={handleChange}
                maxLength="1000"
                rows="3"
                placeholder="Digite a questão..."
              />
              <p className={styles.contador}>{form.enunciado.length}/1000</p>

              <label>Opção A *</label>
              <input type="text" name="opcaoA" value={form.opcaoA} onChange={handleChange} maxLength="500" />

              <label>Opção B *</label>
              <input type="text" name="opcaoB" value={form.opcaoB} onChange={handleChange} maxLength="500" />

              <label>Opção C *</label>
              <input type="text" name="opcaoC" value={form.opcaoC} onChange={handleChange} maxLength="500" />

              <label>Opção D *</label>
              <input type="text" name="opcaoD" value={form.opcaoD} onChange={handleChange} maxLength="500" />

              <label>Resposta Correta *</label>
              <select name="respostaCorreta" value={form.respostaCorreta} onChange={handleChange}>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>

              <label>Nível *</label>
              <select name="nivel" value={form.nivel} onChange={handleChange}>
                {NIVEIS.map(n => <option key={n} value={n}>{n}</option>)}
              </select>

              <label>Tópico *</label>
              <select name="topico" value={form.topico} onChange={handleChange}>
                {TOPICOS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className={styles.modal_footer}>
              <button onClick={fecharModal} className={styles.botao_cancelar}>Cancelar</button>
              <button onClick={salvarQuestao} disabled={salvando} className={styles.botao_salvar}>
                {salvando ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
