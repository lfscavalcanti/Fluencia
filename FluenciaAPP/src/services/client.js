import axios from 'axios';

export const HttpClient = axios.create({
  baseURL: 'https://localhost:7001',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
  }
});

let csrfToken = null;
let csrfTokenRequest = null;

const obterTokenAntifalsificacao = async () => {
  if (csrfToken) return csrfToken;

  if (!csrfTokenRequest) {
    csrfTokenRequest = HttpClient.get('/api/Professor/csrf-token')
      .then((response) => {
        csrfToken = response.data.requestToken;
        if (!csrfToken) {
          throw new Error('A API não retornou o token antifalsificação.');
        }
      })
      .finally(() => {
        csrfTokenRequest = null;
      });
  }

  await csrfTokenRequest;
  return csrfToken;
};

export const refreshCsrfToken = async () => {
  csrfToken = null;
  await obterTokenAntifalsificacao();
};

HttpClient.interceptors.request.use(async (config) => {
  const method = (config.method || 'get').toLowerCase();
  if (['post', 'put', 'patch', 'delete'].includes(method)) {
    const token = await obterTokenAntifalsificacao();
    config.headers = config.headers || {};
    config.headers['X-XSRF-TOKEN'] = token;
  }
  return config;
});