/** Shared field-level validation error shape from the backend. */
export type ApiFieldError = {
  loc?: Array<string | number>;
  msg?: string;
  type?: string;
  [key: string]: unknown;
};

/** Standard success envelope returned by backend services. */
export type ApiSuccessResponse<TData = unknown> = {
  success: true;
  message: string;
  data: TData;
};

/** Standard error envelope without field-level details. */
export type ApiErrorResponse = {
  success: false;
  message: string;
};

/** Standard validation error envelope with field-level details. */
export type ApiValidationErrorResponse = {
  success: false;
  message: string;
  errors: ApiFieldError[];
};

export type ApiFailureResponse = ApiErrorResponse | ApiValidationErrorResponse;

/** Union of all known backend JSON response envelopes. */
export type ApiResponse<TData = unknown> =
  | ApiSuccessResponse<TData>
  | ApiFailureResponse;

export type ApiData<TResponse extends ApiSuccessResponse<unknown>> =
  TResponse['data'];

export function isApiSuccessResponse<TData>(
  response: ApiResponse<TData>,
): response is ApiSuccessResponse<TData> {
  return response.success === true;
}

export function isApiValidationErrorResponse(
  response: ApiFailureResponse,
): response is ApiValidationErrorResponse {
  return 'errors' in response && Array.isArray(response.errors);
}
