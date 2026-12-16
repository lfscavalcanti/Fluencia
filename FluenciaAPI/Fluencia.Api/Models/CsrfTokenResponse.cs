namespace Fluencia.Api.Models;

/// <summary>Token antifalsificação usado nas solicitações de escrita da API.</summary>
public sealed record CsrfTokenResponse(string RequestToken);
