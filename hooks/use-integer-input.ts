"use client";

import { useCallback, useMemo, useState } from "react";
import { getIntegerMinMessage } from "@/config/form";
import {
  blockNonIntegerKeyDown,
  meetsIntegerMinimum,
  sanitizeIntegerInput,
} from "@/lib/validation";

type UseIntegerInputOptions = {
  min?: number;
  initialValue?: string;
  minMessage?: string;
};

export function useIntegerInput({
  min = 1,
  initialValue = "",
  minMessage = getIntegerMinMessage(min),
}: UseIntegerInputOptions = {}) {
  const [value, setValue] = useState(initialValue);

  const onChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(sanitizeIntegerInput(event.target.value));
  }, []);

  const onPaste = useCallback((event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    setValue(sanitizeIntegerInput(event.clipboardData.getData("text")));
  }, []);

  const isValid = useMemo(() => meetsIntegerMinimum(value, min), [value, min]);

  const validate = useCallback(() => {
    if (meetsIntegerMinimum(value, min, { allowEmpty: false })) return null;
    return minMessage;
  }, [value, min, minMessage]);

  const inputProps = {
    type: "text" as const,
    inputMode: "numeric" as const,
    pattern: "[1-9][0-9]*",
    min,
    value,
    onChange,
    onKeyDown: blockNonIntegerKeyDown,
    onPaste,
  };

  return { value, setValue, isValid, validate, inputProps };
}
