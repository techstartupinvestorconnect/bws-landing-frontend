import { OTP_CODE_LENGTH } from '@/config/api/constants/otp';

export const OTP_COPY = {
  modalTitle: 'Enter verification code',
  modalDescription: (email: string) =>
    `We sent a ${OTP_CODE_LENGTH}-character code to ${email}.`,
  codeLabel: 'Verification code',
  codePlaceholder: 'Enter code',
  verify: 'Verify code',
  verifying: 'Verifying...',
  resend: 'Resend code',
  resending: 'Sending...',
  close: 'Close',
  done: 'Done',
  successTitle: 'Application submitted successfully',
  codeRequired: `Enter a ${OTP_CODE_LENGTH}-character code`,
  verifyFailed: 'Failed to verify code',
  resendFailed: 'Failed to resend code',
} as const;

export const APPLICATION_SUCCESS_COPY = {
  title: 'Application submitted successfully',
} as const;
