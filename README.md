# Fluência — Sistema Inteligente de Nivelamento de Inglês com IA

## Breve Descrição
Aplicação full stack (.NET e React) para diagnóstico de proficiência em língua inglesa alinhado ao quadro CEFR (A1 a C2), com eliminação de chutes via opção **"Não sei responder"** e geração automática de cronogramas de estudo semanais via IA generativa local.

## Motivação
Superar os diagnósticos enviesados por chutes aleatórios em testes convencionais e automatizar a prescrição pedagógica individualizada que hoje demanda tempo excessivo dos professores de idiomas.

## Tecnologias Utilizadas
- **Backend:** C#, .NET Web API, Entity Framework Core, Dapper e SQL Server (com Stored Procedures, Views e Functions).
- **IA Generativa:** Ollama local, configurado por padrão para o modelo `qwen3:4b`.
- **Frontend:** React, TypeScript, Vite, Tailwind CSS.
- **Versionamento:** Git e GitHub.

## Configuração da IA

Instale o Ollama no host que executa a API e baixe o modelo configurado:

```powershell
ollama pull qwen3:4b
```

A API usa `Ollama:BaseUrl` (padrão `http://localhost:11434`) e `Ollama:Model` (padrão `qwen3:4b`) em `appsettings.json`. Ajuste esses valores para o ambiente; se a API estiver em um contêiner, `localhost` deve apontar para o serviço Ollama acessível a partir desse contêiner. O Ollama precisa estar em execução e acessível pela API. A integração não requer token de GitHub Models.
