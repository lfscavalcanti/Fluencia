# FL-004: Validação

**Data:** 11 de Dezembro de 2026
**Status:** Execução inicial: 8 critérios passaram, 5 ficaram parciais e 9 falharam. Após os retestes, os 22 critérios estão aprovados, sem parciais ou reprovações. A validação local da integração Ollama e da persistência no SQL Server também passou após uma tentativa com fallback; implantação em host externo não foi testada.

## Evidências técnicas registradas anteriormente

Os resultados abaixo já constavam no documento antes desta revisão. Não foram reexecutados nesta atualização.

| Item | Evidência registrada | Resultado registrado |
|---|---|---|
| Backend | `dotnet build .\FluenciaAPI\Fluencia.sln --no-logo` | Passou |
| Frontend | `npm run build` | Passou |
| Migration | `dotnet ef database update` | Aplicada |
| Persistência de prova | Tabela `Provas` criada | Passou |
| Nível padrão | Migração normalizou `NivelAtual` para `A1` | Passou |

## Resultado de execução dos critérios de aceite

Os casos abaixo foram executados em API, banco e interface; cada linha registra a evidência observada.

| CA | Verificação planejada | Resultado esperado | Execução |
|---|---|---|---|
| CA-04-001 | Cadastrar aluno novo e iniciar diagnóstico; conferir quantidade por nível e aleatoriedade | 60 questões, 10 de cada nível A1-C2, com seleção aleatória | **Execução inicial: FALHOU (parcial):** duas chamadas retornaram o mesmo conjunto. **Reteste API: PASSOU:** duas chamadas tiveram 60 questões, 10 por nível, 60 IDs únicos e conjuntos diferentes. |
| CA-04-002 | Finalizar diagnóstico e consultar dados do aluno | Resultado com um nível; `NivelDiagnostico`, `NivelAtual` e `JaFezDiagnostico` persistidos corretamente | **PASSOU:** 0% identificou A1; estado do aluno persistiu como A1 com diagnóstico concluído. |
| CA-04-003 | Iniciar prova após diagnóstico A1 e inspecionar as questões | 20 questões, todas A1; nenhuma questão de outro nível | **PASSOU:** duas provas A1 tinham 20 questões cada; as respostas registradas para elas apontaram para questões A1. |
| CA-04-004 | Finalizar prova de progressão com exatamente 80% e repetir com percentual superior | Avança um nível e mostra mensagem de aprovação e próximo passo | **PASSOU:** 80% (16/20) na interface avançou B1→B2 e, no reteste do caso que antes mostrava nível incorreto, B2→C1; a mensagem e o certificado B2 foram exibidos corretamente. A API também avançou em 85%. |
| CA-04-005 | Finalizar prova de progressão com 75% (15/20) | Mantém o nível atual, oferece nova tentativa, destaca a opção E e não gera certificado | **PASSOU no cenário retestado:** 75% (15/20) manteve B1, não gerou certificado e exibiu “Continue praticando nível B1” e “Tentar novamente em B1”. As respostas E não contaram como acerto; a opção foi selecionável e estava destacada em `#FFF9E6` com borda `#D4A500`. |
| CA-04-006 | Concluir progressão com aproveitamento mínimo e baixar o certificado | Certificado associado ao aluno e nível concluído, com data e PDF válido | **PASSOU:** o cenário de 80% (16/20) avançou B2→C1 e gerou o certificado B2. No reteste final, um certificado B2 sintético gerado pelo serviço foi carregado em Meus Certificados; o clique em “Baixar Certificado” abriu o diálogo do Chrome e salvou `Certificado_B2 (1).pdf` (1.391 bytes), com assinatura `%PDF-` confirmada. Aluno, resultado, certificado e arquivo de teste foram removidos. |
| CA-04-007 | Abrir painel de aluno com nível atual e certificados | Exibe nível atual, certificados e ações correspondentes | **PASSOU:** após o avanço, o indicador exibiu C1, certificado B2 e a ação para iniciar a prova C1; renderizações adicionais confirmaram os estados sem certificado e com vários certificados. |
| CA-04-008 | Consultar histórico com tentativas de A1, A2 e B1 | Lista níveis, percentuais e resultado de progressão de cada tentativa | **PASSOU:** com aluno sintético, a interface exibiu três tentativas em ordem decrescente: B1 (75%, 15/20, manteve B1), A2 (80%, 16/20, avançou para B1) e diagnóstico A1 (70%, 42/60). O aluno e os registros associados foram removidos; a verificação final retornou zero. |
| CA-04-009 | Abrir páginas principais e testar o logo no header | Logo visível, dimensões responsivas e navegação para a página inicial | **PASSOU:** o header manteve o link `/` e o rótulo acessível “ART MANHA — voltar ao início”; o ícone mede 40×40px em mobile e 60×60px em desktop. A marca mostra “ART MANHA” e “Escola de Música e Idiomas”, sem “SINAIS DE CANTO”. |
| CA-04-010 | Inspecionar botões, títulos, aba ativa e estado hover | Botões e linha da aba ativa em `#7A2F2F`, títulos em `#333333`, hover em `#5A1F1F` | **PASSOU após decisão registrada em 03-criterios-de-aceite.md:** botão primário e linha da aba ativa medidos em `#7A2F2F`, hover em `#5A1F1F`, título principal em `#333333`. |
| CA-04-011 | Inspecionar fundo, cards e modais das páginas principais | Fundo `#F5E6D3`, componentes consistentes e texto legível | **PASSOU:** fundo `#F5E6D3` medido em Cadastro, Resultado, Histórico e Certificados; cards e modal usam fundo neutro (`#FAFAF8`). No modal de Gestão de Questões, texto/labels ficaram em `#333333`, campos com borda `#EDD9C8`, botão primário `#7A2F2F` e hover `#5A1F1F`. Modal sem overflow em 320px, 375px e 1280px, com rolagem interna quando necessário. |
| CA-04-012 | Conferir cores de parágrafos, campos e labels e medir contraste | Texto `#333333` e contraste mínimo WCAG AA | **PASSOU nas telas medidas:** corpo, labels e campos em `#333333`; contraste do corpo sobre bege 10,31:1, texto branco sobre primário 9,23:1 e texto da opção E sobre âmbar 12:1, todos acima de WCAG AA. |
| CA-04-013 | Inspecionar ícones de nível, ações e certificado em desktop e mobile | Componentes SVG de `lucide-react`, rótulos textuais acessíveis e nenhum emoji em texto | **PASSOU:** ícones observados são SVG com rótulos textuais; no fluxo testado havia no máximo cinco SVGs por tela e nenhum emoji no texto. |
| CA-04-014 | Inspecionar elementos decorativos de fundo | Fundo sem pautas ou linhas decorativas cruzando o conteúdo | **PASSOU após revisão do critério:** pautas e linhas decorativas foram removidas conforme a decisão de identidade visual; não aparecem nas telas retestadas. |
| CA-04-015 | Inspecionar títulos, subtítulos e corpo do texto | Tamanhos, pesos e família tipográfica conforme os critérios | **PASSOU nas telas medidas:** títulos principais em Roboto, 24px, peso 700 e `#333333`; subtítulos de Cadastro e Certificados em 16px e `#7A2F2F`; corpo e campos em 14px e `#333333`. |
| CA-04-016 | Testar páginas em 320px, 375px e desktop | Logo responsivo, botões utilizáveis e sem quebra ou rolagem horizontal indevida | **PASSOU nas telas retestadas:** o resultado logo após finalizar, Resultado, Histórico e Certificados não tiveram overflow em 320px, 375px e 1280px. As telas principais e do painel docente também foram exercitadas nessas larguras; a tabela de alunos mantém rolagem interna em mobile. |
| CA-04-017 | Conferir entidade, migration e schema persistido do aluno | Quatro campos de nível com tipos e nulabilidade esperados | **PASSOU:** `NivelAtual` e `JaFezDiagnostico` não nulos; `NivelDiagnostico` e `DataDiagnostico` aceitam nulo; tipos SQL correspondem à entidade. |
| CA-04-018 | Conferir entidade, migration e relacionamento de prova | Tipo, nível, FK do aluno e filtro de questões coerentes | **PASSOU:** `TipoProva`, `NivelProva` e `AlunoId` existem; FK `Provas→Alunos` foi confirmada e o serviço filtra progressão pelo nível atual. |
| CA-04-019 | Exercitar criação diagnóstica e de progressão via serviço/API | Seleção aleatória, sem repetição na prova, 60 questões mistas ou 20 do nível atual | **Execução inicial: FALHOU (parcial):** conjuntos diagnósticos repetidos entre chamadas. **Reteste API: PASSOU:** 60 questões, distribuição por nível correta, sem repetição e conjuntos distintos em chamadas consecutivas. |
| CA-04-020 | Finalizar provas com respostas corretas, incorretas e opção E | Percentual e nível corretos; avanço a partir de 80%, manutenção abaixo de 80%, certificado quando aplicável e resultado persistido | **PASSOU nos cenários retestados:** 75% (15/20) manteve B1 e ofereceu nova tentativa; 80% (16/20) avançou B1→B2 e B2→C1 e gerou os certificados correspondentes. As respostas E não contaram como acerto. |
| CA-04-021 | Renderizar `SelecaoProva` com diagnóstico feito e não feito | Sem diagnóstico exibe `ProvaInicial`; após diagnóstico exibe `ProvaProgressao` | **PASSOU:** interface exibiu prova diagnóstica para aluno novo e prova de progressão após o diagnóstico. |
| CA-04-022 | Renderizar `IndicadorNivel` com níveis e listas de certificados diferentes | Nível, certificados e próximo passo corretos; mensagens sem emojis | **PASSOU:** renderizações SSR verificaram A1 sem certificados, B2 com quatro certificados (A1–B2) e C2 com quatro certificados; nível, badges, próxima ação e mensagem de nível máximo foram conferidos. |

## Validação adicional da integração Ollama

Esta validação complementar não altera a contagem dos 22 critérios de aceite FL-004.

- A API compilou após o uso de JSON Schema do Ollama para as respostas estruturadas.
- Com `ASPNETCORE_ENVIRONMENT=Development`, a API iniciou usando a configuração local e `POST /api/ai/completar` retornou HTTP 200, sem marcador de pensamento.
- Os fluxos de `PlanoService` e `ExtracaoService` foram executados com os repositórios reais e o Ollama local `qwen3:4b`. Após uma primeira tentativa em que o serviço usou o plano de contingência, duas execuções completas subsequentes passaram: planos persistidos com quatro semanas e 116/99 palavras; uma questão sintética por execução persistida com opções A-D, gabarito B e opção E “Não sei responder”.
- Os registros sintéticos foram removidos; consultas independentes confirmaram zero alunos, resultados e questões do smoke test. O harness temporário também foi removido.
- Esta validação cobriu a persistência real dos serviços no SQL Server; não repetiu o fluxo autenticado de upload HTTP. Os testes de autenticação anteriores permanecem registrados na matriz.
- O usuário decidiu não tratar a revogação da credencial antiga nesta entrega; não foi feita revogação remota.
- O harness temporário foi removido após os testes.

## Condições e evidências a registrar

- Os casos de API e banco foram executados em ambiente de desenvolvimento com dados sintéticos temporários.
- Os casos visuais foram executados em navegador, nos viewports registrados abaixo.
- Não marcar um CA como aprovado apenas com base em build ou inspeção estática.
- Bloqueios, comportamento observado e resultado real estão registrados individualmente na matriz acima.

## Registro da execução

- Execução realizada em 10/12/2026, com API local, interface React e `FluenciaDB`.
- Foram criadas 90 questões e um aluno sintético temporários. O fluxo gerou 12 provas, 160 respostas, 6 resultados e 4 certificados.
- Antes da limpeza foi confirmado que nenhum outro aluno tinha respostas vinculadas às questões temporárias. Foram removidos o aluno, as 90 questões e todos os registros associados; os servidores locais foram encerrados.
- Viewports examinados: 320px, 375px e 1280px. Não houve rolagem horizontal.
- Resultado da execução inicial: 8 passaram, 5 parciais e 9 falharam. Após os retestes, a contagem consolidada é 22 aprovados, 0 parciais e 0 reprovados; os detalhes estão na matriz.
- A resposta de criação da prova incluiu `RespostaCorreta` na execução inicial. O campo foi removido do DTO público e o reteste confirmou que não aparece na resposta.
- **Reteste de autorização:** sem sessão, `/api/Aluno/listar`, `/api/Questao/listar`, `/api/Questao/obter/1` e `/api/Questao/professor/1` retornaram HTTP 401. Com dois professores temporários, o proprietário conseguiu criar/listar/consultar/excluir uma questão; o outro professor não a viu na lista, recebeu 403 ao tentar listar pelo ID do proprietário e 404 ao tentar consultar, editar ou excluir a questão. Os registros temporários foram removidos e a limpeza foi verificada.
- Reteste visual do painel docente com conta sintética: a lista de alunos, o formulário de cadastro de questão e o estado vazio de gerenciamento foram examinados em 320px, 375px e 1280px. Foi corrigido o overflow causado pela tabela: em mobile a rolagem ficou restrita ao contêiner da tabela; a página não ultrapassa a largura da viewport.
- Reteste de progressão B2: 16 respostas corretas e quatro opções E resultaram em 80%, aprovação, nível C1, mensagem “Você avançou de B2 para C1” e certificado B2. A tela de resultado pós-finalização não apresentou overflow em 320px, 375px ou 1280px.
- Reteste de identidade visual: abas ativas com linha inferior `#7A2F2F`, hover em `#5A1F1F`, títulos principais em Roboto 24px/700, subtítulos em Roboto 16px e marrom, campos/labels em `#333333`; contraste medido foi superior a WCAG AA. Cadastro, Resultado, Histórico e Certificados não tiveram overflow nas três larguras.
- Renderizações SSR de `IndicadorNivel` via Vite passaram para A1 sem certificados, B2 com A1–B2 e C2 com quatro certificados; foram conferidos os badges, a ação para avançar e a mensagem de nível máximo. Nenhuma dependência de teste foi adicionada.
- Decisão de negócio: manter títulos principais em preto `#333333`, conforme CA-04-015, e ajustar CA-04-010 para eliminar a divergência.
- No reteste inicial, o download acionado na tela do resultado B2 retornou HTTP 200, `application/pdf`, 1395 bytes e assinatura `%PDF`, mas o harness não capturou o evento nem em uma prova isolada com Blob e revogação adiada. O reteste final pelo Chrome desktop, registrado abaixo, confirmou o salvamento; não foi necessário alterar o código de download.
- Reteste do histórico com fixture sintética: a interface apresentou as tentativas B1 (75%, manteve B1), A2 (80%, avançou para B1) e A1 diagnóstica (70%), com percentuais, acertos/total e desfechos. O fixture foi removido; a consulta final confirmou zero aluno, resultados, provas, respostas e certificados vinculados. Durante a navegação, a renderização transitória da seleção de prova criou uma prova; ela também foi removida e verificada.
- Reteste do modal de Gestão de Questões: fundo `#FAFAF8`, texto e labels `#333333`, campos com fundo neutro e borda `#EDD9C8`, botão primário `#7A2F2F` e hover `#5A1F1F`. Em 320px, 375px e 1280px, o modal permaneceu dentro da viewport e sem overflow; quando necessário, a rolagem ficou interna.
- `npm run lint` e `npm run build` passaram após o ajuste visual do modal. O probe temporário usado para montá-lo foi removido, e a página foi recarregada para confirmar que não permanecia montado.
- Reteste final do download no Chrome desktop: a tela Meus Certificados exibiu o certificado B2 sintético; ao clicar em “Baixar Certificado”, o Chrome concluiu o salvamento do PDF. O arquivo tinha 1.391 bytes e assinatura `%PDF-`. O arquivo e todos os registros sintéticos associados foram removidos e verificados como ausentes.
- Uma verificação não expositiva confirmou uma configuração de credencial preenchida em `appsettings.Development.json`; o valor não foi lido nem exibido. Por decisão do usuário, a revogação não foi tratada nesta entrega; se a credencial for confirmada como real, deve ser avaliada separadamente.
- `npm run lint` e `npm run build` passaram após os ajustes visuais. O lint global deixou de apresentar o erro de import `React` não utilizado em `src/components/Logo.jsx`.
- O aluno sintético B2 e todos os seus registros de prova, respostas, resultado e certificado foram removidos; a consulta final confirmou zero registros relacionados.

## Reteste anterior às verificações finais

- `dotnet ef database update`: migration `20261210155059_FL004PersistResultadoProgression` aplicada ao banco de desenvolvimento.
- `dotnet build .\Fluencia.Api\Fluencia.Api.csproj --no-restore`: passou, com avisos existentes de suporte ao `net6.0` e compatibilidade de pacotes.
- `npm run build`: passou após as correções de frontend.
- Naquele reteste, ESLint direcionado passou e `npm run lint` global ainda apontava problemas. Após a correção do import não utilizado em `src/components/Logo.jsx`, a execução final de `npm run lint` passou sem erros ou avisos.
- Reteste de autenticação no navegador: login de professor legado, bloqueio no primeiro acesso, troca obrigatória de senha, acesso ao painel, novo login com a senha atualizada e logout passaram. A troca inicialmente retornava HTTP 400 porque o token CSRF permanecia vinculado à identidade anterior; a aplicação agora renova o token após login, troca de senha e logout.
- Após a correção de CSRF, `npm run build` e ESLint direcionado a `client.js`, `professor.js` e `PainelProfessor.jsx` passaram. O professor sintético de teste foi removido e sua ausência foi verificada no banco.
- Teste API com aluno temporário: respostas de diagnóstico sem `RespostaCorreta`, 60 questões, 10 por nível e conjuntos diferentes em duas chamadas; diagnóstico e progressão não avançaram com respostas E; metadados apareceram no histórico; exatamente 80% avançou de A1 para A2 e gerou certificado A1 listado.
- Os dados temporários criados para estes retestes (aluno, provas, respostas, resultados e certificado) foram removidos do banco de desenvolvimento.
- Reteste visual e funcional com aluno sintético: 75% (15/20) manteve B1, exibiu a ação para tentar novamente e não gerou certificado; 80% (16/20) avançou B1→B2 e exibiu a mensagem de aprovação e o certificado B1.
- No reteste anterior, os downloads acionados na tela de resultado e em Meus Certificados responderam HTTP 200 com `application/pdf`, 1394 bytes e assinatura `%PDF-`, mas o harness não capturou o evento. O reteste final pelo Chrome desktop confirmou o arquivo salvo, conforme registrado acima.
- A opção E foi selecionável nas provas diagnóstica e de progressão e recebeu destaque `#FFF9E6` com borda `#D4A500`.
- Naquele reteste, a tela Meus Certificados mostrou o certificado B1 e Resultado, Histórico, Certificados e Prova de progressão não apresentaram overflow em 320px, 375px e 1280px; a tela de resultado pós-finalização foi examinada apenas em desktop. A rodada final abaixo ampliou a responsividade do resultado pós-finalização às três larguras.
- Resultado, Histórico, Certificados e Prova de progressão não apresentaram overflow horizontal em 320px, 375px e 1280px. O logo e o link para `/` ficaram visíveis no header.
- Após o ajuste solicitado na marca, a tela inicial foi revalidada em 320px, 375px e 1280px: sem overflow horizontal; “SINAIS DE CANTO” não aparece mais; o fundo de pautas decorativas foi removido.
- O teste completo criou dois alunos sintéticos, dois resultados, um certificado, 40 respostas e oito registros de prova (incluindo provas incompletas duplicadas antes da correção do efeito em `StrictMode`). Todos os registros dos dois alunos foram removidos e a verificação confirmou zero linhas relacionadas.
- Foi adicionado um guard com `useRef` à criação de provas diagnósticas e de progressão. Após a alteração, uma montagem de cada componente gerou exatamente um registro de prova.
