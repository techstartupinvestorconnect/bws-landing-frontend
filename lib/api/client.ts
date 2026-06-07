import { buildApiUrl } from '@/config/api';
import type {
  ApiFailureResponse,
  ApiResponse,
  ApiSuccessResponse,
} from '@/types/api';

export class ApiClientError extends Error {
  readonly status: number;
  readonly body?: ApiFailureResponse;

  constructor(message: string, status: number, body?: ApiFailureResponse) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.body = body;
  }

  static fromFailure(
    status: number,
    body?: ApiFailureResponse,
  ): ApiClientError {
    return new ApiClientError(
      body?.message ?? `Request failed (${status})`,
      status,
      body,
    );
  }
}

async function parseResponseBody(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function isFailureEnvelope(body: unknown): body is ApiFailureResponse {
  return (
    typeof body === 'object' &&
    body !== null &&
    'success' in body &&
    body.success === false
  );
}

export async function apiRequest<TData>(
  path: string,
  init?: RequestInit,
): Promise<ApiSuccessResponse<TData>> {
  const response = await fetch(buildApiUrl(path), init);
  const body = await parseResponseBody(response);

  if (!response.ok) {
    throw ApiClientError.fromFailure(
      response.status,
      isFailureEnvelope(body) ? body : undefined,
    );
  }

  if (isFailureEnvelope(body)) {
    throw ApiClientError.fromFailure(response.status, body);
  }

  return body as ApiSuccessResponse<TData>;
}

export async function apiRequestRaw<TBody>(
  path: string,
  init?: RequestInit,
): Promise<TBody> {
  const response = await fetch(buildApiUrl(path), init);
  const body = await parseResponseBody(response);

  if (!response.ok) {
    throw ApiClientError.fromFailure(
      response.status,
      isFailureEnvelope(body) ? body : undefined,
    );
  }

  return body as TBody;
}

export type { ApiResponse, ApiSuccessResponse };
