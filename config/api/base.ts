export const API_BASE_URL =
  process.env.NEXT_PUBLIC_BE_API_URL ?? 'http://localhost:8000';

export const API_PREFIX = '/api';

export function buildApiUrl(path: string): string {
  const normalizedBase = API_BASE_URL.replace(/\/$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
}
