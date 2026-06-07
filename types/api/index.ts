export type {
  ApiData,
  ApiErrorResponse,
  ApiFailureResponse,
  ApiFieldError,
  ApiResponse,
  ApiSuccessResponse,
  ApiValidationErrorResponse,
  isApiSuccessResponse,
  isApiValidationErrorResponse,
} from '@/types/api/common';

export type { FileUploadData, FileUploadResponse } from '@/types/api/files';
export type {
  FormFileAttachment,
  FormSubmitData,
  FormSubmitRequest,
  FormSubmitResponse,
} from '@/types/api/forms';
export type { HealthCheckResponse } from '@/types/api/health';
export type {
  SendOtpData,
  SendOtpRequest,
  SendOtpResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from '@/types/api/otp';
