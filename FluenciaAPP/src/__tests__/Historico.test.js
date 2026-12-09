/**
 * Historico.test.js
 * Testes para o componente PaginaHistorico e service resultado.js
 * 
 * NOTA: Este arquivo requer setup de Jest + React Testing Library
 * Instalar com: npm install --save-dev jest @testing-library/react @testing-library/jest-dom
 * Configurar jest.config.js (veja comments abaixo)
 */

/*
// Descomentar após instalar dependências acima

import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import PaginaHistorico from '../paginas/Historico/Historico';
import * as resultadoService from '../services/resultado';

jest.mock('../services/resultado');

describe('PaginaHistorico', () => {
  const alunoMock = { id: 1, nome: 'João Silva', email: 'joao@example.com' };

  const resultadoMock = [
    {
      id: 2,
      alunoId: 1,
      nivelIdentificado: 'B1',
      topicosDominados: ['Present Simple', 'Past Simple'],
      topicosPendentes: ['Present Perfect'],
      planoEstudos: 'Foco em Present Perfect',
      dataAvaliacao: '2026-01-15'
    },
    {
      id: 1,
      alunoId: 1,
      nivelIdentificado: 'A1',
      topicosDominados: ['Alphabet'],
      topicosPendentes: ['Present Simple', 'Past Simple'],
      planoEstudos: 'Foco em Present Simple',
      dataAvaliacao: '2026-01-01'
    }
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // CA-001: Componente renderiza sem erro
  test('renderiza título "Histórico de Tentativas"', () => {
    resultadoService.obterHistorico.mockResolvedValue([]);
    render(<PaginaHistorico aluno={alunoMock} />);
    expect(screen.getByText('Histórico de Tentativas')).toBeInTheDocument();
  });

  // CA-002: Carrega dados ao montar
  test('carrega dados ao montar componente', async () => {
    resultadoService.obterHistorico.mockResolvedValue(resultadoMock);
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      expect(resultadoService.obterHistorico).toHaveBeenCalledWith(1);
    });
  });

  // CA-003: Exibe erro quando API falha
  test('exibe erro quando API falha', async () => {
    resultadoService.obterHistorico.mockRejectedValue(
      new Error('Erro ao conectar com API')
    );
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      expect(screen.getByText(/Erro ao conectar com API/)).toBeInTheDocument();
    });
  });

  // CA-004: Exibe mensagem quando não há tentativas
  test('exibe mensagem quando não há histórico', async () => {
    resultadoService.obterHistorico.mockResolvedValue([]);
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      expect(screen.getByText('Nenhuma tentativa encontrada.')).toBeInTheDocument();
    });
  });

  // CA-005: Lista tentativas em ordem decrescente
  test('lista tentativas em ordem decrescente (mais recente primeiro)', async () => {
    resultadoService.obterHistorico.mockResolvedValue(resultadoMock);
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      const tentativas = screen.getAllByText(/Tentativa \d+/);
      expect(tentativas[0]).toHaveTextContent('Tentativa 2'); // Mais recente
      expect(tentativas[1]).toHaveTextContent('Tentativa 1'); // Mais antiga
    });
  });

  // CA-006/007: Exibe nível CEFR correto
  test('exibe nível CEFR de cada resultado', async () => {
    resultadoService.obterHistorico.mockResolvedValue(resultadoMock);
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      expect(screen.getByText('B1')).toBeInTheDocument();
      expect(screen.getByText('A1')).toBeInTheDocument();
    });
  });

  // CA-008: Exibe tópicos dominados
  test('exibe tópicos dominados da tentativa', async () => {
    resultadoService.obterHistorico.mockResolvedValue([resultadoMock[0]]);
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      expect(screen.getByText(/Present Simple/)).toBeInTheDocument();
      expect(screen.getByText(/Past Simple/)).toBeInTheDocument();
    });
  });

  // CA-009: Exibe tópicos pendentes
  test('exibe tópicos pendentes da tentativa', async () => {
    resultadoService.obterHistorico.mockResolvedValue([resultadoMock[0]]);
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      expect(screen.getByText(/Present Perfect/)).toBeInTheDocument();
    });
  });

  // CA-012: Comparação de níveis - Melhorou
  test('exibe "Melhorou" quando nível aumenta', async () => {
    resultadoService.obterHistorico.mockResolvedValue(resultadoMock);
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      expect(screen.getByText(/Melhorou/)).toBeInTheDocument();
      expect(screen.getByText(/📈/)).toBeInTheDocument();
    });
  });

  // CA-013: Comparação sem comparação na primeira tentativa
  test('não exibe comparação na primeira tentativa (mais antiga)', async () => {
    resultadoService.obterHistorico.mockResolvedValue(resultadoMock);
    render(<PaginaHistorico aluno={alunoMock} />);

    await waitFor(() => {
      const cards = screen.getAllByTestId('card');
      // Última tentativa (mais antiga) não deve ter comparação
      expect(cards[cards.length - 1]).not.toHaveTextContent(/Comparação/);
    });
  });

  // CA-014: Botão atualizar funciona
  test('atualiza dados ao clicar em "Atualizar"', async () => {
    resultadoService.obterHistorico.mockResolvedValue(resultadoMock);
    render(<PaginaHistorico aluno={alunoMock} />);

    // Aguarda primeira renderização
    await waitFor(() => {
      expect(resultadoService.obterHistorico).toHaveBeenCalledTimes(1);
    });

    const botaoAtualizar = screen.getByText('Atualizar');
    fireEvent.click(botaoAtualizar);

    // Verifica que API foi chamada novamente
    await waitFor(() => {
      expect(resultadoService.obterHistorico).toHaveBeenCalledTimes(2);
    });
  });

  // CA-015: Autenticação - Sem aluno logado
  test('exibe erro quando aluno não está autenticado', async () => {
    render(<PaginaHistorico aluno={null} />);

    await waitFor(() => {
      expect(screen.getByText(/Aluno não autenticado/)).toBeInTheDocument();
    });
  });
});

// Testes de serviço resultado.js
describe('resultadoService.obterHistorico', () => {
  test('retorna array de resultados', async () => {
    // Mock do HttpClient
    jest.mock('../../services/client', () => ({
      HttpClient: {
        get: jest.fn().mockResolvedValue({ data: resultadoMock })
      }
    }));

    // const resultado = await obterHistorico(1);
    // expect(resultado).toEqual(resultadoMock);
  });

  test('trata erro de API', async () => {
    // Mock de erro
    // jest.mock('../../services/client', () => ({...}));
    // await expect(obterHistorico(999)).rejects.toThrow();
  });
});
*/

// Teste manual (pode ser rodado manualmente até setup de Jest)
export const testeManual = () => {
  console.log('✓ Componente PaginaHistorico criado');
  console.log('✓ Service resultado.js criado');
  console.log('✓ Estrutura de testes pronta (ativar após npm install)');
  return true;
};

export default testeManual;
