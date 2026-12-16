# FL-004: Review e Testes QA

**Data:** 11 de Dezembro de 2026
**Status:** Após os retestes, a matriz registra 22 critérios aprovados, sem parciais ou reprovações. A validação local de Ollama e persistência também foi concluída; implantação em host externo não foi testada.

## Resultado da validação

- Na execução inicial dos 22 critérios registrados em `08-validacao.md`, 8 passaram, 5 ficaram parciais e 9 falharam.
- A API retornou 60 questões diagnósticas, 10 por nível, sem repetição dentro da prova. Também retornou 20 questões de progressão do nível atual.
- Diagnóstico 0% identificou A1; progressão de 75% manteve A1; 80% avançou A1 para A2; 85% avançou A2 para B1. A opção E não contou como acerto.
- Certificados foram persistidos e listados; o download testado retornou HTTP 200, `application/pdf` e assinatura `%PDF-`.
- Schema de `Alunos`, campos de `Provas` e FK `Provas→Alunos` foram verificados no SQL Server.
- Interface examinada em 320px, 375px e 1280px, sem rolagem horizontal. Os detalhes de identidade visual que falharam estão registrados na matriz da etapa 8.
- Reteste parcial nesta sessão: builds de backend e frontend passaram; a migration de metadados foi aplicada; duas chamadas diagnósticas produziram conjuntos diferentes e o DTO da prova não incluiu `RespostaCorreta`.
- O reteste API confirmou persistência de metadados no histórico, manutenção abaixo do limiar e avanço com exatamente 80%, incluindo certificado A1 listado.
- Reteste visual confirmou tela inicial, painel docente, formulário de questão, estado vazio de gerenciamento, Resultado, Histórico, Certificados e Prova de progressão em 320px, 375px e 1280px, sem overflow horizontal. A tabela de alunos rola dentro de seu contêiner em mobile.
- Com fixture sintética no SQL Server local, a progressão B1 foi finalizada em 75% (15/20) e 80% (16/20). A primeira manteve B1 e apresentou nova tentativa; a segunda avançou para B2 e gerou certificado B1. Naquele reteste, o download respondeu HTTP 200, `application/pdf`, 1394 bytes e assinatura `%PDF-`; o harness não capturou o evento. O reteste final em Chrome desktop salvou e verificou o PDF B2 sintético.
- O reteste do caso B2 que anteriormente mostrava nível incorreto finalizou em 80% (16/20), avançou B2→C1, exibiu a mensagem correta e gerou certificado B2. O resultado pós-finalização não teve overflow em 320px, 375px ou 1280px.
- As medições internas confirmaram fundo `#F5E6D3`, cartões `#FAFAF8`, fonte Roboto, títulos principais 24px/700, subtítulos 16px em marrom, campos e labels `#333333`, contraste acima de WCAG AA e abas ativas com linha inferior `#7A2F2F`.
- Renderizações SSR do `IndicadorNivel` passaram com A1 sem certificados, B2 com quatro certificados e C2 com quatro certificados, confirmando badges, nível, ação e mensagem de nível máximo.
- O histórico foi retestado com três tentativas sintéticas e mostrou B1 (75%, manteve B1), A2 (80%, avançou para B1) e diagnóstico A1 (70%), incluindo percentuais e acertos/total. Os dados foram removidos e a verificação retornou zero registros vinculados.
- O modal de Gestão de Questões foi aberto e medido: fundo `#FAFAF8`, texto/labels `#333333`, borda de campos `#EDD9C8`, botão `#7A2F2F` e hover `#5A1F1F`. Sem overflow em 320px, 375px e 1280px; rolagem interna quando necessário.
- O clique real em “Baixar Certificado” no Chrome desktop concluiu o salvamento de `Certificado_B2 (1).pdf` (1.391 bytes). A assinatura `%PDF-` foi verificada; o arquivo sintético foi removido após o teste.
- A aba ativa agora mantém fundo neutro e linha marrom; hover foi medido em `#5A1F1F`. A tela de certificados e o resultado persistido não apresentaram overflow nas três larguras.
- `npm run lint` e `npm run build` passaram após os ajustes de identidade visual.

## Achados

| Severidade | Evidência | Impacto e correção esperada |
|---|---|---|
| Alta | O DTO de criação de prova omite `RespostaCorreta`. As rotas `/api/Questao/listar`, `/api/Questao/obter/1` e `/api/Questao/professor/1` retornaram HTTP 401 sem sessão. Com duas sessões de professor, o proprietário acessou a própria questão; o segundo professor não a viu na listagem e recebeu 403 na listagem pelo ID alheio e 404 em consulta, edição e exclusão. | Acesso anônimo e isolamento entre professores passaram nos testes executados. O controller agora retorna 403 quando um professor solicita explicitamente a listagem de outro ID. |
| Alta | A seleção diagnóstica foi alterada e retestada: duas chamadas consecutivas retornaram conjuntos diferentes, cada uma com 60 IDs únicos e 10 questões por nível. | Achado de aleatoriedade corrigido no fluxo testado. Manter teste de regressão para chamadas sucessivas. |
| Média | A implementação ajusta nível concluído, total de questões, mensagem e download do PDF; o histórico inclui percentual e desfecho. Os testes iniciais do download validaram a resposta PDF, mas não capturaram o evento no harness. | O caso B2→C1 e a responsividade do resultado passaram. No reteste final em Chrome desktop, o clique em “Baixar Certificado” concluiu o salvamento de um PDF B2 sintético de 1.391 bytes; a assinatura `%PDF-` foi verificada. CA-04-006 aprovado; não foi necessária alteração no código de download. |
| Média | A paleta e a tipografia tinham diferenças entre telas, e a aba ativa não seguia o critério de linha marrom. | Paleta, tipografia, contraste e responsividade foram medidos nas telas principais do aluno; abas ativas agora exibem a linha marrom. A decisão de manter títulos pretos foi registrada em CA-04-010 e CA-04-015. |
| Baixa | A opção E ("Não sei responder") tinha o mesmo fundo bege e a mesma borda das demais alternativas. | Foi aplicado destaque âmbar (`#FFF9E6`, borda `#D4A500`) às opções E nas provas diagnóstica e de progressão; o estado foi conferido no navegador na prova B1. |
| Baixa | O `StrictMode` de desenvolvimento executava novamente o efeito de criação e persistia provas incompletas duplicadas. | Foi adicionado um guard por `alunoId` com `useRef` nas provas inicial e de progressão; o reteste confirmou um único registro por montagem. Os registros temporários duplicados foram removidos. |
| Baixa | O título “Aluno” no resultado persistido media 22px; o subtítulo da tela de certificados estava cinza, embora os critérios peçam 24px para títulos e marrom para subtítulos. | Corrigidos: título passou a 24px; subtítulo passou a `#7A2F2F`. Reteste confirmou Roboto, 24px/700, e subtítulo Roboto 16px. |
| Baixa | Na execução inicial, os botões do cadastro ficaram lado a lado e o logo mediu 300x48px em 320px. | Corrigido: no mobile os modos de cadastro ficam em coluna e ocupam a largura disponível; a marca usa ícone de 40×40px. O reteste em 320px, 375px e 1280px não apresentou overflow. |

## Limitações e decisão de qualidade

- O projeto ainda não possui autenticação real para obter `alunoId` por claim; o controller recebe esse identificador por query string no fluxo atual.
- Os casos de API e banco usaram um aluno e questões sintéticos temporários no banco de desenvolvimento. Todos foram removidos; a limpeza verificou que nenhum outro aluno referenciava as questões temporárias.
- `npm run lint` global e `npm run build` passaram após a remoção do import `React` não utilizado em `src/components/Logo.jsx`.
- O usuário decidiu não tratar a revogação da credencial antiga nesta entrega; não foi feita revogação remota.
- Ollama 0.40.21 e `qwen3:4b` foram instalados no ambiente local. `POST /api/ai/completar` retornou HTTP 200. Os fluxos reais de `PlanoService` e `ExtracaoService` foram exercitados com JSON Schema e repositórios reais no SQL Server: após uma execução inicial com fallback, duas execuções completas passaram, persistindo planos de quatro semanas (116 e 99 palavras) e uma questão sintética por execução. Os registros foram removidos e a ausência foi verificada.
- Reteste de autenticação no navegador passou pelo login legado, troca obrigatória de senha, acesso ao painel, novo login com a senha atualizada e logout. A renovação do token CSRF após cada mudança de identidade corrigiu a resposta HTTP 400 na troca de senha.
- Reteste visual após ajuste da marca: em 320px, 375px e 1280px, as telas examinadas não apresentaram overflow; o header usa ícone musical e mostra “ART MANHA” e “Escola de Música e Idiomas”, sem “SINAIS DE CANTO” ou linhas decorativas.
- Os endpoints anônimos de listagem de alunos e de questões responderam HTTP 401. As rotas públicas de histórico de aluno ainda dependem do identificador informado pelo cliente; esse fluxo não foi alterado nesta correção.
- A validação local está concluída. A implantação em host externo e sua configuração não foram exercitadas; se houver um destino remoto, repetir o smoke test nele antes de liberar o deploy.

## Próximas verificações

1. Se a aplicação for implantada em um host diferente desta máquina, provisionar Ollama/modelo e repetir a validação de conectividade, persistência e autenticação nesse ambiente.
