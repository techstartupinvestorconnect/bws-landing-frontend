"use client";

import { useCallback, useState } from "react";
import clsx from "clsx";
import { Check } from "lucide-react";
import { OTP_COPY } from "@/config/otp";
import { ApiClientError } from "@/lib/api";
import {
  OTP_CODE_LENGTH,
  OTP_CODE_MAX_LENGTH,
  resendFormSubmitOtp,
  verifyFormSubmitOtp,
} from "@/lib/services/otp";
import { sanitizeOtpCode } from "@/lib/validation";

type OtpVerificationModalProps = {
  isOpen: boolean;
  userId: number;
  email: string;
  onClose: () => void;
  onVerified: (message: string) => void;
};

type OtpModalPhase = "verify" | "success";

export function OtpVerificationModal({
  isOpen,
  userId,
  email,
  onClose,
  onVerified,
}: OtpVerificationModalProps) {
  const [phase, setPhase] = useState<OtpModalPhase>("verify");
  const [otpCode, setOtpCode] = useState("");
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const resetFeedback = useCallback(() => {
    setError("");
    setInfoMessage("");
  }, []);

  const handleOtpChange = (value: string) => {
    setOtpCode(sanitizeOtpCode(value, OTP_CODE_MAX_LENGTH));
    resetFeedback();
  };

  const handleVerify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetFeedback();

    if (otpCode.length < OTP_CODE_LENGTH) {
      setError(OTP_COPY.codeRequired);
      return;
    }

    setIsVerifying(true);

    try {
      const response = await verifyFormSubmitOtp(userId, otpCode);
      setOtpCode("");
      setSuccessMessage(response.message);
      setPhase("success");
    } catch (verifyError) {
      console.error(verifyError);
      setError(
        verifyError instanceof ApiClientError
          ? verifyError.message
          : OTP_COPY.verifyFailed,
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    resetFeedback();
    setIsResending(true);

    try {
      const response = await resendFormSubmitOtp(userId, email);
      setInfoMessage(response.message);
    } catch (resendError) {
      console.error(resendError);
      setError(
        resendError instanceof ApiClientError
          ? resendError.message
          : OTP_COPY.resendFailed,
      );
    } finally {
      setIsResending(false);
    }
  };

  const handleComplete = () => {
    onVerified(successMessage);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="otp-modal-title"
    >
      <div className="w-full max-w-[420px] max-h-[90dvh] overflow-y-auto bg-black border border-zinc-800 shadow-2xl">
        <div className="p-6 sm:p-8">
          {phase === "success" ? (
            <div className="flex flex-col items-center text-center py-2 sm:py-4">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10">
                <Check className="h-6 w-6 text-green-500" strokeWidth={2.5} />
              </div>
              <h4
                id="otp-modal-title"
                className="text-[10px] uppercase tracking-widest font-bold text-zinc-100 mb-3"
              >
                {OTP_COPY.successTitle}
              </h4>
              <p className="text-sm text-zinc-400 leading-relaxed mb-8 max-w-[280px]">
                {successMessage}
              </p>
              <button
                type="button"
                onClick={handleComplete}
                className="w-full bg-zinc-100 text-black px-6 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                {OTP_COPY.done}
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 sm:mb-8">
                <h4
                  id="otp-modal-title"
                  className="text-[10px] uppercase tracking-widest font-bold text-zinc-100 mb-3"
                >
                  {OTP_COPY.modalTitle}
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed break-words">
                  {OTP_COPY.modalDescription(email)}
                </p>
              </div>

              <form onSubmit={handleVerify} className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                    {OTP_COPY.codeLabel}
                  </label>
                  <input
                    type="text"
                    inputMode="text"
                    autoComplete="one-time-code"
                    value={otpCode}
                    onChange={(event) => handleOtpChange(event.target.value)}
                    placeholder={OTP_COPY.codePlaceholder}
                    className={clsx(
                      "w-full bg-black border px-4 sm:px-5 py-3.5 sm:py-4 text-sm text-zinc-200 text-center tracking-[0.25em] uppercase focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 placeholder:tracking-normal placeholder:normal-case outline-none",
                      error ? "border-red-500/60" : "border-zinc-800",
                    )}
                  />
                </div>

                {(error || infoMessage) && (
                  <div className="min-h-[20px]">
                    {error && <p className="text-xs text-red-500">{error}</p>}
                    {infoMessage && (
                      <p className="text-xs text-green-500">{infoMessage}</p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isVerifying || isResending}
                  className="w-full bg-zinc-100 text-black px-6 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isVerifying ? OTP_COPY.verifying : OTP_COPY.verify}
                </button>
              </form>

              <div className="mt-5 flex items-center justify-center gap-6 border-t border-zinc-900 pt-5">
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={isVerifying || isResending}
                  className="text-[10px] uppercase tracking-widest text-zinc-400 hover:text-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isResending ? OTP_COPY.resending : OTP_COPY.resend}
                </button>
                <span className="h-3 w-px bg-zinc-800" aria-hidden="true" />
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[10px] uppercase tracking-widest text-zinc-600 hover:text-zinc-400 transition-colors"
                >
                  {OTP_COPY.close}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
