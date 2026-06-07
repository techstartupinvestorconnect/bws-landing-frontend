import clsx from "clsx";
import { Check } from "lucide-react";
import { APPLICATION_SUCCESS_COPY } from "@/config/otp";

type ApplicationSuccessNoticeProps = {
  message: string;
  className?: string;
};

export function ApplicationSuccessNotice({
  message,
  className,
}: ApplicationSuccessNoticeProps) {
  return (
    <div
      className={clsx(
        "mt-6 border border-green-500/20 bg-green-500/5 px-5 py-5 sm:px-6 sm:py-6 text-center",
        className,
      )}
      role="status"
    >
      <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10">
        <Check className="h-4 w-4 text-green-500" strokeWidth={2.5} />
      </div>
      <p className="text-[10px] uppercase tracking-widest font-bold text-green-500 mb-2">
        {APPLICATION_SUCCESS_COPY.title}
      </p>
      <p className="text-sm text-zinc-400 leading-relaxed">{message}</p>
    </div>
  );
}
