// Configuración de la API
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// Endpoints
export const API_ENDPOINTS = {
  characters: '/characters',
} as const;

