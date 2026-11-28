// Configuración central del frontend.
// Las claves se leen de variables de entorno de Vite (archivo .env, ver .env.example).
export const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.PROD ? '' : 'http://localhost:3000');
export const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';
