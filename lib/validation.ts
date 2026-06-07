import type { KeyboardEvent } from "react";

/** Matches empty or non-negative integer strings without leading zeros. */
export const INTEGER_INPUT_PATTERN = /^(|[1-9]\d*)$/;

export function isIntegerInput(value: string, min = 1): boolean {
  if (value === "") return true;
  if (!INTEGER_INPUT_PATTERN.test(value)) return false;

  return parseInt(value, 10) >= min;
}

/** Removes non-digits and leading zeros. All-zero input becomes empty. */
export function sanitizeIntegerInput(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits === "") return "";

  return digits.replace(/^0+/, "") || "";
}

const INTEGER_INPUT_ALLOWED_KEYS = new Set([
  "Backspace",
  "Delete",
  "Tab",
  "Escape",
  "Enter",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
]);

/** Blocks keyboard input that would produce non-integer or zero-only values. */
export function blockNonIntegerKeyDown(
  event: KeyboardEvent<HTMLInputElement>,
): void {
  if (INTEGER_INPUT_ALLOWED_KEYS.has(event.key)) return;
  if (event.ctrlKey || event.metaKey) return;

  if (/^\d$/.test(event.key)) {
    const input = event.currentTarget;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    const nextValue =
      input.value.slice(0, start) + event.key + input.value.slice(end);

    if (sanitizeIntegerInput(nextValue) === "") {
      event.preventDefault();
    }

    return;
  }

  event.preventDefault();
}

export function meetsIntegerMinimum(
  value: string,
  min: number,
  { allowEmpty = true }: { allowEmpty?: boolean } = {},
): boolean {
  if (value === "") return allowEmpty;

  const parsed = parseInt(value, 10);
  return !Number.isNaN(parsed) && parsed >= min;
}

/** Uppercase alphanumeric OTP input (matches BE OTP_CHARSET). */
export function sanitizeOtpCode(value: string, maxLength = 10): string {
  return value.replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, maxLength);
}
