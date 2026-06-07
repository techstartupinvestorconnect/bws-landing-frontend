import {
  FORM_SUBMIT_OTP,
  OTP_CODE_LENGTH,
  OTP_CODE_MAX_LENGTH,
} from '@/config/api/constants/otp';
import { API_ENDPOINTS } from '@/config/api';
import { apiRequest } from '@/lib/api';
import type {
  SendOtpData,
  SendOtpRequest,
  SendOtpResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from '@/types/api';

export function buildFormSubmitOtpSendRequest(
  userId: number,
  email: string,
): SendOtpRequest {
  return {
    user_id: userId,
    otp_type_key: FORM_SUBMIT_OTP.otpTypeKey,
    verification_method_key: FORM_SUBMIT_OTP.verificationMethodKey,
    email,
  };
}

export function buildFormSubmitOtpVerifyRequest(
  userId: number,
  otpCode: string,
): VerifyOtpRequest {
  return {
    user_id: userId,
    otp_type_key: FORM_SUBMIT_OTP.otpTypeKey,
    otp_code: otpCode,
  };
}

export async function sendOtp(payload: SendOtpRequest): Promise<SendOtpResponse> {
  return apiRequest<SendOtpData>(API_ENDPOINTS.otp.send, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
}

export async function resendFormSubmitOtp(
  userId: number,
  email: string,
): Promise<SendOtpResponse> {
  return sendOtp(buildFormSubmitOtpSendRequest(userId, email));
}

export async function verifyOtp(payload: VerifyOtpRequest): Promise<VerifyOtpResponse> {
  return apiRequest<null>(API_ENDPOINTS.otp.verify, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
}

export async function verifyFormSubmitOtp(
  userId: number,
  otpCode: string,
): Promise<VerifyOtpResponse> {
  return verifyOtp(buildFormSubmitOtpVerifyRequest(userId, otpCode));
}

export { OTP_CODE_LENGTH, OTP_CODE_MAX_LENGTH };
