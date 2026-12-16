# FL-004: Entrega

**Data:** 11 de Dezembro de 2026
**Status:** Implementação e retestes registrados. Os 22 critérios de aceite estão aprovados; Ollama 0.40.21 e `qwen3:4b` foram instalados localmente; API, geração de plano e extração com persistência no SQL Server foram validadas localmente. Host externo não foi testado.

## Conteúdo implementado

- Fluxos de diagnóstico e progressão no backend.
- Persistência de provas e cálculo de acertos.
- Atualização persistente do nível e geração de certificado ao avançar.
- Integração React para seleção de prova e indicação de nível.
- DTO público para criação de prova sem `RespostaCorreta` e seleção aleatória de questões.
- Persistência de metadados para histórico: acertos, total, tipo de prova, próximo nível e avanço.
- Destaque âmbar da opção E nas provas diagnóstica e de progressão; guard com `useRef` para evitar provas duplicadas no `StrictMode` de desenvolvimento.
- Atualizações de resultado, histórico, carregamento de certificados e identidade visual no frontend.
- Alinhamento visual das abas ativas com linha inferior marrom, títulos principais em 24px, subtítulo de certificados marrom e remoção do import React não utilizado.
- Autenticação por cookie para recursos de professor, proteção de rotas administrativas e troca obrigatória da senha inicial.
- Renovação do token CSRF após login, troca de senha e logout para manter o token associado à identidade atual.
- Migration de metadados aplicada ao banco de desenvolvimento.
- Artefatos SPEC360 das etapas 7 a 10.
- Ícones de interface representados por componentes SVG, com mensagens em texto sem emojis.
- Integração de IA alterada para Ollama local via `/api/generate`; configurações `GitHubModels` removidas dos arquivos atuais e configuração padrão definida como `qwen3:4b`.
- A integração solicita apenas a saída final, sem emojis; para Qwen3, remove o trecho de pensamento quando ele aparece na resposta.
- Fluxos de plano e extração usam JSON Schema para restringir o formato; o plano valida quatro semanas, atividades e limite de palavras, e a extração valida os campos e a alternativa correta antes de persistir.
- Quando Ollama retorna erro HTTP ou excede o tempo limite, o plano de contingência continua disponível, agora com um aviso explícito de que não foi personalizado pela IA.

## Evidências registradas

- `dotnet build .\FluenciaAPI\Fluencia.Api\Fluencia.Api.csproj --no-restore`: passou, com avisos de suporte ao `net6.0` e compatibilidade de pacotes.
- `dotnet ef database update`: aplicou `20261210155059_FL004PersistResultadoProgression`.
- `npm run build`: passou após os ajustes de interface.
- `npm run lint`: passou sem erros ou avisos após os ajustes.
- Reteste API: duas provas diagnósticas tiveram distribuição correta e conjuntos diferentes; resposta da prova não expôs `RespostaCorreta`.
- Reteste API: respostas E não contaram como acertos, a progressão abaixo de 80% manteve o nível, exatamente 80% avançou A1→A2 e gerou certificado A1 listado; histórico recebeu os metadados persistidos.
- Reteste visual da tela inicial em 320px, 375px e 1280px: sem overflow; logo mediu 40x40px em mobile e 60x60px em desktop; tipografia e cores principais conferidas.
- Reteste visual do painel docente, formulário de cadastro de questão e estado vazio de gerenciamento em 320px, 375px e 1280px: sem overflow da página. A tabela de alunos rola dentro do próprio contêiner em mobile.
- Reteste de finalização com aluno sintético: 75% (15/20) manteve B1 e apresentou a nova tentativa; 80% (16/20) avançou B1→B2, apresentou a mensagem correta e gerou certificado B1.
- Reteste do cenário B2 que antes mostrava nível incorreto: 80% (16/20) avançou B2→C1, mostrou “Você avançou de B2 para C1” e gerou o certificado B2.
- Renderizações SSR de `IndicadorNivel` passaram para A1 sem certificados, B2 com quatro certificados e C2 com quatro certificados, incluindo as mensagens e ações de cada nível.
- Nos primeiros retestes, a API do certificado B2 respondeu HTTP 200, `application/pdf`, com assinatura `%PDF`, mas o harness Playwright não capturou o evento de download. No reteste final pelo Chrome desktop, o clique em “Baixar Certificado” concluiu o salvamento de `Certificado_B2 (1).pdf` (1.391 bytes); a assinatura `%PDF-` foi confirmada.
- Reteste do histórico com três tentativas sintéticas: B1 (75%, 15/20, manteve B1), A2 (80%, 16/20, avançou para B1) e diagnóstico A1 (70%, 42/60) foram exibidos em ordem decrescente com percentuais, acertos e desfechos.
- Reteste do modal de Gestão de Questões: fundo `#FAFAF8`, texto/labels `#333333`, borda dos campos `#EDD9C8`, botão `#7A2F2F` e hover `#5A1F1F`. Em 320px, 375px e 1280px não houve overflow; rolagem ficou interna quando necessária. `npm run lint` e `npm run build` passaram após o ajuste.
- Para o reteste final de download, foi criado um aluno, resultado e certificado sintéticos. Após validar o PDF baixado, o arquivo local, o aluno e os registros relacionados foram removidos; a consulta final confirmou zero aluno, resultados, certificados, provas e respostas para o fixture.
- A checagem não expositiva encontrou uma configuração de credencial preenchida em `appsettings.Development.json`; o valor não foi acessado. A seção foi removida dos arquivos atuais durante a migração. Por decisão do usuário, a revogação não foi tratada nesta entrega; se a credencial for confirmada como real, avaliar a revogação separadamente.
- Ollama 0.40.21 foi instalado e `qwen3:4b` (2,5 GB) foi baixado. `POST /api/ai/completar` retornou HTTP 200 e somente a resposta final, sem marcador de pensamento. Com repositórios reais, os fluxos de plano e extração persistiram no SQL Server: duas execuções completas geraram planos de quatro semanas (116 e 99 palavras) e uma questão sintética cada, com campos A-D, gabarito B e opção E. Após uma tentativa inicial com plano de contingência, duas execuções subsequentes passaram. A limpeza foi verificada; o upload autenticado não foi repetido nesta validação.
- A opção E foi selecionável e destacada em âmbar (`#FFF9E6`, borda `#D4A500`). Um registro de prova por montagem foi confirmado após o guard de `useRef` para `StrictMode`.
- Resultado pós-finalização, Resultado, Histórico e Certificados foram verificados em 320px, 375px e 1280px sem overflow.
- Reteste de autenticação no navegador: login legado, troca obrigatória de senha, acesso ao painel, login com a nova senha e logout passaram; requisições anônimas às rotas de alunos e questões testadas retornaram HTTP 401.
- Reteste da tela inicial após ajuste de identidade: viewports de 320px, 375px e 1280px sem overflow; descritor “SINAIS DE CANTO” e fundo de pautas removidos.
- Reteste de identidade visual nas telas internas: fundo `#F5E6D3`, cartões `#FAFAF8`, corpo/labels/campos `#333333`, contraste acima de WCAG AA, títulos Roboto 24px/700, subtítulos Roboto 16px em marrom, aba ativa com linha `#7A2F2F` e hover `#5A1F1F`.
- O aluno B2 sintético e seus registros de prova, respostas, resultado e certificado foram removidos. A consulta final confirmou zero registros relacionados.
- O aluno sintético usado para retestar o histórico e o aluno sintético usado para o download, seus resultados, certificados e provas transitórias foram removidos; as consultas finais confirmaram zero registros relacionados. O probe temporário do modal também foi removido, e a página foi recarregada sem o componente de teste.
- Builds e testes de navegador foram concluídos; as instâncias locais de Vite e API foram encerradas.

## Validação executada

- Na execução inicial, os 22 critérios foram exercitados em API, SQL Server e interface: 8 passaram, 5 ficaram parciais e 9 falharam. Após os retestes, os 22 estão aprovados, sem parciais ou reprovações.
- A lógica de diagnóstico, limiar de 80%, manutenção abaixo do limiar, opção E, nova tentativa e emissão do certificado funcionou nos cenários executados.
- O reteste parcial confirmou correções na seleção aleatória, no DTO de prova, na persistência do histórico e na emissão/listagem do certificado.
- O reteste com dois professores confirmou que a listagem, consulta, edição e exclusão respeitam o proprietário; a tentativa de listar usando o ID de outro professor retorna HTTP 403.
- Nas telas retestadas, 320px, 375px e 1280px não apresentaram overflow da página. A tabela de alunos usa rolagem interna em mobile.
- Os dados sintéticos dos retestes anteriores e o aluno B2 criado nesta etapa foram removidos; as consultas de verificação retornaram zero registros relacionados.
- A matriz de resultados está em `08-validacao.md`; os achados e correções necessárias estão em `09-review-e-testes.md`.

## Escopo não coberto nesta validação

- Implantação em host externo e configuração de produção não foram exercitadas; repetir o smoke test se houver um destino remoto diferente desta máquina.
- A revogação da credencial antiga foi descartada como escopo desta entrega, conforme decisão do usuário.
