import axios from 'axios';

export const HttpClient = axios.create({
  baseURL: 'https://localhost:7001',
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
  }
});