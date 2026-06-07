/** Mirrors BE src/config/otp_constants.py opaque API keys. */
export const OTP_TYPE_KEYS = {
  signup: '8f3a2c1e-4b5d-6a7e-8f9a-0b1c2d3e4f5a',
  login: '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
  emailVerification: '2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e',
  phoneVerification: '3c4d5e6f-7a8b-9c0d-1e2f-3a4b5c6d7e8f',
  forgotPassword: '4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a',
} as const;

export const VERIFICATION_METHOD_KEYS = {
  email: '9e8f7d6c-5b4a-3f2e-1d0c-9b8a7f6e5d4c',
  phone: '0f1e2d3c-4b3a-2f1e-0d9c-8b7a6f5e4d3c',
} as const;

/** Mirrors BE OTP_FORM_SUBMIT_TYPE_KEY + OTP_FORM_SUBMIT_METHOD_KEY. */
export const FORM_SUBMIT_OTP = {
  otpTypeKey: OTP_TYPE_KEYS.signup,
  verificationMethodKey: VERIFICATION_METHOD_KEYS.email,
} as const;

/** Mirrors BE OTP_CODE_LENGTH. */
export const OTP_CODE_LENGTH = 6;

export const OTP_CODE_MAX_LENGTH = 10;
