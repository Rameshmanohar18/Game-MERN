import type { ApiErrorResponse, ApiSuccessResponse } from '@battle-simulator/game-contracts';

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api/v1';

let accessToken: string | null = null;
let onTokenRefreshed: ((token: string | null) => void) | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export function setApiAccessToken(token: string | null): void {
  accessToken = token;
}

export function registerTokenRefreshHandler(handler: (token: string | null) => void): void {
  onTokenRefreshed = handler;
}

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: Array<{ field?: string; message: string }>;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: Array<{ field?: string; message: string }>,
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function tryRefreshAccessToken(): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    try {
      const response = await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      });
      if (!response.ok) {
        setApiAccessToken(null);
        onTokenRefreshed?.(null);
        return null;
      }
      const json = (await response.json()) as ApiSuccessResponse<{ accessToken: string }>;
      const nextToken = json.data.accessToken;
      setApiAccessToken(nextToken);
      onTokenRefreshed?.(nextToken);
      return nextToken;
    } catch {
      return null;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { skipAuthRefresh?: boolean } = {},
): Promise<T> {
  const { skipAuthRefresh, headers, ...rest } = options;

  const makeFetch = (token: string | null) =>
    fetch(`${BASE_URL}${path}`, {
      credentials: 'include',
      ...rest,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(headers ?? {}),
      },
    });

  let response = await makeFetch(accessToken);

  if (response.status === 401 && !skipAuthRefresh && !path.startsWith('/auth/')) {
    const newToken = await tryRefreshAccessToken();
    if (newToken) {
      response = await makeFetch(newToken);
    }
  }

  const payload = (await response.json()) as ApiSuccessResponse<T> | ApiErrorResponse;
  if (!response.ok || !payload.success) {
    const errPayload = payload as ApiErrorResponse;
    throw new ApiClientError(
      response.status,
      errPayload.error?.code ?? 'REQUEST_FAILED',
      errPayload.error?.message ?? 'Request failed',
      errPayload.error?.details,
    );
  }

  return payload.data;
}
