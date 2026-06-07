import { FILE_ENDPOINTS } from './files';
import { FORM_ENDPOINTS } from './forms';
import { HEALTH_ENDPOINTS } from './health';
import { OTP_ENDPOINTS } from './otp';

export const API_ENDPOINTS = {
  files: FILE_ENDPOINTS,
  forms: FORM_ENDPOINTS,
  otp: OTP_ENDPOINTS,
  health: HEALTH_ENDPOINTS,
} as const;

export { FILE_ENDPOINTS, FORM_ENDPOINTS, HEALTH_ENDPOINTS, OTP_ENDPOINTS };
