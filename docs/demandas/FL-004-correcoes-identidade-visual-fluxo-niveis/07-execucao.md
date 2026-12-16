# FL-004: Execução

**Data:** 10 de Dezembro de 2026
**Status:** COMPLETO

## Implementação concluída

### Backend
- Campos de nível já existentes em `Aluno` foram preservados.
- Criada a persistência de `Prova` com `IProvaRepositorio` e `ProvaRepositorio`.
- `ProvaService` substituiu os placeholders por criação, finalização, cálculo de acertos, atualização de nível e geração de certificado.
- `ProvaController` passou a receber respostas por questão e `alunoId` por query string.
- Registrado `IProvaRepositorio` no `Program.cs`.
- Criadas migrations para tabela `Provas` e normalização de `NivelAtual`.

### Frontend
- `App.jsx` integra seleção diagnóstica/progressão e indicador de nível.
- `ProvaInicial` e `ProvaProgressao` enviam respostas reais A-E ao backend.
- A opção E recebe destaque âmbar nas duas provas; um `useRef` impede que o `StrictMode` de desenvolvimento crie provas duplicadas ao montar os componentes.
- O envio fica bloqueado até todas as questões serem respondidas.
- `prova.js` usa `HttpClient` e os endpoints reais da API.

## Evidências
- `dotnet build .\FluenciaAPI\Fluencia.sln --no-logo`: sucesso.
- `npm run build` em `FluenciaAPP`: sucesso.
- `dotnet ef database update`: migrations aplicadas no banco de desenvolvimento.
- Reteste de progressão com aluno sintético: 75% (15/20) manteve B1 e exibiu a ação de nova tentativa; 80% (16/20) avançou B1→B2 e gerou certificado B1.
- Download do certificado respondeu HTTP 200, `application/pdf`, 1394 bytes e assinatura `%PDF-`.
- Após a proteção contra o efeito duplicado, um único registro de prova foi criado em cada montagem verificada, tanto no diagnóstico quanto na progressão.
