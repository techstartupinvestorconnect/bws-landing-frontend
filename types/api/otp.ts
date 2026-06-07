import type { ApiSuccessResponse } from '@/types/api/common';

export type SendOtpRequest = {
  user_id: number;
  otp_type_key: string;
  verification_method_key: string;
  email?: string | null;
};

export type VerifyOtpRequest = {
  user_id: number;
  otp_type_key: string;
  otp_code: string;
};

export type SendOtpData = {
  expires_at: string;
};

export type SendOtpResponse = ApiSuccessResponse<SendOtpData>;
export type VerifyOtpResponse = ApiSuccessResponse<null>;
