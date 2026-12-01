const directApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const isBrowser = typeof window !== 'undefined';
const useSameOriginApi =
  isBrowser &&
  (process.env.NEXT_PUBLIC_API_PROXY === 'true' || process.env.NODE_ENV === 'production');

export const API_CONFIG = {
  // Production uses the Next.js same-origin proxy so auth cookies belong to
  // era.com.vn instead of being third-party cookies on the Cloud Run domain.
  BASE_URL: useSameOriginApi ? '/api/backend' : directApiUrl,
  TIMEOUT: 30000,
  HEADERS: {
    'Content-Type': 'application/json',
  },
  WITH_CREDENTIALS: true,
} as const;
