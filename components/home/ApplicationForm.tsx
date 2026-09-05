"use client";

import { useState, useLayoutEffect, useMemo, Suspense } from "react";
import { motion, AnimatePresence } from "motion/react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useIntegerInput } from "@/hooks/use-integer-input";
// import { ApiClientError } from "@/lib/api";
// import { submitApplication } from "@/lib/services/forms";
import { pingHealth } from "@/lib/services/health";
import {
  // FILE_TYPE_IDS,
  FOUNDER_INSTITUTION_TYPE_ID,
  getInstitutionTypeIdBySlug,
  getLookingForIdBySlug,
  INVESTOR_TYPE_OPTIONS,
  isOtherInvestorTypeSlug,
  LOOKING_FOR_OPTIONS,
  // ROLE_IDS,
} from "@/config/api";
import { INVESTOR_FORM_FIELDS } from "@/config/form";
import { COPY } from "@/config/copy";
import { normalizeIntentSlug } from "@/config/intents";
// import { OtpVerificationModal } from "@/components/ui/OtpVerificationModal";
import { ApplicationSuccessNotice } from "@/components/ui/ApplicationSuccessNotice";
import {
  getUserTypeByTabKey,
  parseUserTabFromSlug,
  USER_TYPE,
  type UserTab,
} from "@/config/users";

// type OtpSession = {
//   userId: number;
//   email: string;
// };

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function parseFormParams(typeParam: string | null, intentParam: string | null) {
  return {
    activeTab: parseUserTabFromSlug(typeParam),
    intent: normalizeIntentSlug(intentParam) ?? "",
  };
}

function FormFieldSkeleton({
  labelWidth = "w-24",
  fieldClassName = "h-[52px]",
}: {
  labelWidth?: string;
  fieldClassName?: string;
}) {
  return (
    <div className="animate-pulse">
      <div className={`h-3 ${labelWidth} bg-zinc-800 rounded mb-3`} />
      <div className={`w-full border border-zinc-800 bg-zinc-900/40 ${fieldClassName}`} />
    </div>
  );
}

function ApplicationFormSkeleton() {
  return (
    <div
      className="bg-black border border-zinc-900 p-8 md:p-12"
      aria-busy="true"
      aria-label="Loading application form"
    >
      <div className="mb-10">
        <h3 className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-6">
          {COPY.requestEarlyAccess}
        </h3>

        <div className="flex bg-black border border-zinc-800 p-1 animate-pulse">
          <div className="flex-1 py-4 bg-zinc-900" />
          <div className="flex-1 py-4 bg-black" />
        </div>
      </div>

      <div className="min-h-[400px] space-y-5 animate-pulse">
        <div className="space-y-4">
          <FormFieldSkeleton labelWidth="w-32" />
          <FormFieldSkeleton labelWidth="w-20" />
          <FormFieldSkeleton labelWidth="w-28" />
          <div>
            <div className="h-3 w-20 bg-zinc-800 rounded mb-3" />
            <div className="w-full border border-dashed border-zinc-800 bg-zinc-900/20 h-[88px]" />
          </div>
          <FormFieldSkeleton labelWidth="w-40" />
          <FormFieldSkeleton labelWidth="w-20" fieldClassName="h-[88px]" />
        </div>

        <div className="w-full mt-6 bg-zinc-900 h-[52px] border border-zinc-800" />
        <div className="flex justify-center">
          <div className="h-3 w-56 bg-zinc-900 rounded" />
        </div>
      </div>
    </div>
  );
}

function HeroApplicationFormInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const intentParam = searchParams.get("intent");
  const parsedParams = useMemo(
    () => parseFormParams(typeParam, intentParam),
    [typeParam, intentParam],
  );
  const [isReady, setIsReady] = useState(false);
  const [activeTab, setActiveTab] = useState<UserTab>(USER_TYPE.FOUNDER.tabKey);
  const [intent, setIntent] = useState<string>("");
  const [pitchDeckFile, setPitchDeckFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState("");
  const checkSizeInput = useIntegerInput({
    min: INVESTOR_FORM_FIELDS.typicalCheckSize.min,
  });
  const experienceInput = useIntegerInput({
    min: INVESTOR_FORM_FIELDS.experience.min,
  });
  const [investorFieldErrors, setInvestorFieldErrors] = useState<{
    checkSize?: string;
    experience?: string;
    fullName?: string;
    email?: string;
    investorType?: string;
    investorTypeOther?: string;
    investmentMandate?: string;
  }>({});
  const [founderFieldErrors, setFounderFieldErrors] = useState<{
    intent?: string;
    fullName?: string;
    email?: string;
    companyName?: string;
    briefNote?: string;
  }>({});
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [briefNote, setBriefNote] = useState("");
  const [investorType, setInvestorType] = useState("");
  const [investorTypeOther, setInvestorTypeOther] = useState("");
  const [investmentMandate, setInvestmentMandate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  // const [otpSession, setOtpSession] = useState<OtpSession | null>(null);

  const resetFormState = () => {
    setFullName("");
    setEmail("");
    setCompanyName("");
    setBriefNote("");
    setIntent("");
    setInvestorType("");
    setInvestorTypeOther("");
    setInvestmentMandate("");
    setPitchDeckFile(null);
    setUploadError("");
    checkSizeInput.setValue("");
    experienceInput.setValue("");
    setFounderFieldErrors({});
    setInvestorFieldErrors({});
  };

  // const openOtpVerification = (userId: number, submittedEmail: string) => {
  //   resetFormState();
  //   setOtpSession({ userId, email: submittedEmail });
  // };

  // const handleOtpVerified = (message: string) => {
  //   setOtpSession(null);
  //   setSubmitSuccess(message);
  // };

  const handleHealthCheckBlur = () => {
    pingHealth();
  };

  useLayoutEffect(() => {
    setActiveTab(parsedParams.activeTab);
    setIntent(parsedParams.intent);
    setIsReady(true);
  }, [parsedParams.activeTab, parsedParams.intent]);

  const handleTabChange = (tabKey: UserTab) => {
    setSubmitError("");
    setSubmitSuccess("");
    // setOtpSession(null);
    const userType = getUserTypeByTabKey(tabKey);
    const params = new URLSearchParams(searchParams.toString());

    params.set("type", userType.slug);

    if (userType === USER_TYPE.INVESTOR) {
      params.delete("intent");
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const handleFounderSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");

    const errors: typeof founderFieldErrors = {};
    const lookingFor = getLookingForIdBySlug(intent);

    if (!lookingFor) errors.intent = "Please select an option";
    if (!fullName.trim()) errors.fullName = "Required";
    if (!isValidEmail(email)) errors.email = "Enter a valid email address";
    if (!companyName.trim()) errors.companyName = "Required";
    if (!briefNote.trim()) errors.briefNote = "Required";

    if (Object.keys(errors).length > 0) {
      setFounderFieldErrors(errors);
      return;
    }

    setFounderFieldErrors({});
    setIsSubmitting(true);

    try {
      // Read pitch deck as base64 if available
      let pitch_deck_base64: string | undefined;
      let pitch_deck_filename: string | undefined;
      if (pitchDeckFile) {
        pitch_deck_filename = pitchDeckFile.name;
        pitch_deck_base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            // strip the data URL prefix ("data:...;base64,")
            resolve(result.split(',')[1]);
          };
          reader.onerror = reject;
          reader.readAsDataURL(pitchDeckFile);
        });
      }

      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role_type: 'founder',
          full_name: fullName.trim(),
          email: email.trim(),
          institution_type_id: FOUNDER_INSTITUTION_TYPE_ID,
          looking_for: lookingFor,
          company_name: companyName.trim(),
          brief_note: briefNote.trim(),
          pitch_deck_base64,
          pitch_deck_filename,
        }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Failed to submit application');

      resetFormState();
      setSubmitSuccess('Application submitted successfully. We will be in touch soon.');
    } catch (error) {
      console.error(error);
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInvestorSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");

    const checkSizeError = checkSizeInput.validate();
    const experienceError = experienceInput.validate();
    const errors: typeof investorFieldErrors = {};

    if (!fullName.trim()) errors.fullName = "Required";
    if (!isValidEmail(email)) errors.email = "Enter a valid email address";
    if (!investorType) errors.investorType = "Please select a type";
    if (isOtherInvestorTypeSlug(investorType) && !investorTypeOther.trim()) {
      errors.investorTypeOther = "Required when type is Other";
    }
    if (!investmentMandate.trim()) errors.investmentMandate = "Required";
    if (checkSizeError) errors.checkSize = checkSizeError;
    if (experienceError) errors.experience = experienceError;

    if (Object.keys(errors).length > 0) {
      setInvestorFieldErrors(errors);
      return;
    }

    const institutionTypeId = getInstitutionTypeIdBySlug(investorType);
    if (!institutionTypeId) {
      setInvestorFieldErrors({ investorType: "Please select a valid type" });
      return;
    }

    setInvestorFieldErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role_type: 'investor',
          full_name: fullName.trim(),
          email: email.trim(),
          institution_type_id: institutionTypeId,
          investment_mandate: investmentMandate.trim(),
          capital: checkSizeInput.value ? Number(checkSizeInput.value) : undefined,
          experience_years: experienceInput.value ? Number(experienceInput.value) : undefined,
          investor_type_other: isOtherInvestorTypeSlug(investorType)
            ? investorTypeOther.trim()
            : undefined,
        }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Failed to submit application');

      resetFormState();
      setSubmitSuccess('Application submitted successfully. We will be in touch soon.');
    } catch (error) {
      console.error(error);
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePitchDeckChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploadError("");
    setPitchDeckFile(file);
  };


  return (
    <AnimatePresence mode="wait">
      {!isReady ? (
        <motion.div
          key="form-skeleton"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ApplicationFormSkeleton />
        </motion.div>
      ) : (
        <motion.div
          key="form-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="bg-black border border-zinc-900 p-8 md:p-12"
        >
          <div className="mb-10">
            <h3 className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-6 flex items-center gap-2">
              {COPY.requestEarlyAccess}
            </h3>

            {/* Toggle */}
            <div className="flex bg-black border border-zinc-800 p-1">
              <button
                type="button"
                onClick={() => handleTabChange(USER_TYPE.FOUNDER.tabKey)}
                className={clsx(
                  "flex-1 py-4 text-[10px] font-bold tracking-widest uppercase transition-all",
                  activeTab === USER_TYPE.FOUNDER.tabKey
                    ? "bg-zinc-900 text-zinc-100"
                    : "text-zinc-600 hover:text-zinc-400",
                )}
              >
                {USER_TYPE.FOUNDER.label}
              </button>
              <button
                type="button"
                onClick={() => handleTabChange(USER_TYPE.INVESTOR.tabKey)}
                className={clsx(
                  "flex-1 py-4 text-[10px] font-bold tracking-widest uppercase transition-all",
                  activeTab === USER_TYPE.INVESTOR.tabKey
                    ? "bg-zinc-900 text-zinc-100"
                    : "text-zinc-600 hover:text-zinc-400",
                )}
              >
                {USER_TYPE.INVESTOR.label}
              </button>
            </div>
          </div>

          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === USER_TYPE.FOUNDER.tabKey ? (
                <motion.form
                  key="founder-form"
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                  onSubmit={handleFounderSubmit}
                >
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        I am looking to... *
                      </label>
                      <select
                        value={intent}
                        onChange={(e) => {
                          setIntent(e.target.value);
                          setFounderFieldErrors((current) => ({
                            ...current,
                            intent: undefined,
                          }));
                        }}
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors appearance-none outline-none",
                          founderFieldErrors.intent ? "border-red-500/60" : "border-zinc-800",
                        )}
                      >
                        <option value="">Select an option</option>
                        {LOOKING_FOR_OPTIONS.map((option) => (
                          <option key={option.slug} value={option.slug}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {founderFieldErrors.intent && (
                        <p className="mt-2 text-xs text-zinc-400">{founderFieldErrors.intent}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setFounderFieldErrors((current) => ({
                            ...current,
                            fullName: undefined,
                          }));
                        }}
                        placeholder="Your name"
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none",
                          founderFieldErrors.fullName ? "border-red-500/60" : "border-zinc-800",
                        )}
                      />
                      {founderFieldErrors.fullName && (
                        <p className="mt-2 text-xs text-zinc-400">{founderFieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setFounderFieldErrors((current) => ({
                            ...current,
                            email: undefined,
                          }));
                        }}
                        onBlur={handleHealthCheckBlur}
                        placeholder="you@company.com"
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none",
                          founderFieldErrors.email ? "border-red-500/60" : "border-zinc-800",
                        )}
                      />
                      {founderFieldErrors.email && (
                        <p className="mt-2 text-xs text-zinc-400">{founderFieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        Pitch Deck
                      </label>
                      <label className="block">
                        <input
                          type="file"
                          className="hidden"
                          accept=".pdf,.ppt,.pptx"
                          onChange={handlePitchDeckChange}
                        />

                        <div className="w-full border border-dashed border-zinc-700 p-8 flex items-center justify-center cursor-pointer hover:border-zinc-500 transition-colors bg-zinc-900/20">
                          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                            {pitchDeckFile ? pitchDeckFile.name : "Upload Pitch Deck"}
                          </span>
                        </div>
                      </label>

                      {pitchDeckFile && (
                        <p className="mt-2 text-xs text-gray-500">
                          Selected — will be sent with your application
                        </p>
                      )}

                      {uploadError && (
                        <p className="mt-2 text-xs text-red-500">{uploadError}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        Company / Startup Name *
                      </label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => {
                          setCompanyName(e.target.value);
                          setFounderFieldErrors((current) => ({
                            ...current,
                            companyName: undefined,
                          }));
                        }}
                        placeholder="What are you building?"
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none",
                          founderFieldErrors.companyName ? "border-red-500/60" : "border-zinc-800",
                        )}
                      />
                      {founderFieldErrors.companyName && (
                        <p className="mt-2 text-xs text-zinc-400">{founderFieldErrors.companyName}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        Brief Note *
                      </label>
                      <textarea
                        value={briefNote}
                        onChange={(e) => {
                          setBriefNote(e.target.value);
                          setFounderFieldErrors((current) => ({
                            ...current,
                            briefNote: undefined,
                          }));
                        }}
                        onBlur={handleHealthCheckBlur}
                        placeholder="Tell us about your startup — where are you, and what are you looking for?"
                        rows={3}
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none resize-none",
                          founderFieldErrors.briefNote ? "border-red-500/60" : "border-zinc-800",
                        )}
                      />
                      {founderFieldErrors.briefNote && (
                        <p className="mt-2 text-xs text-zinc-400">{founderFieldErrors.briefNote}</p>
                      )}
                    </div>


                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-6 bg-zinc-100 text-black px-8 py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Submitting..." : COPY.submitApplication}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  {submitError && activeTab === USER_TYPE.FOUNDER.tabKey && (
                    <p className="text-center text-xs text-red-500 mt-4">{submitError}</p>
                  )}
                  <p className="text-center text-[10px] text-zinc-600 mt-4 uppercase tracking-widest">
                    {COPY.confidentialNote}
                  </p>
                </motion.form>
              ) : (
                <motion.form
                  key="investor-form"
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                  onSubmit={handleInvestorSubmit}
                >
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setInvestorFieldErrors((current) => ({
                            ...current,
                            fullName: undefined,
                          }));
                        }}
                        placeholder="Your name"
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none",
                          investorFieldErrors.fullName ? "border-red-500/60" : "border-zinc-800",
                        )}
                      />
                      {investorFieldErrors.fullName && (
                        <p className="mt-2 text-xs text-zinc-400">{investorFieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setInvestorFieldErrors((current) => ({
                            ...current,
                            email: undefined,
                          }));
                        }}
                        onBlur={handleHealthCheckBlur}
                        placeholder="you@company.com"
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none",
                          investorFieldErrors.email ? "border-red-500/60" : "border-zinc-800",
                        )}
                      />
                      {investorFieldErrors.email && (
                        <p className="mt-2 text-xs text-zinc-400">{investorFieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        {COPY.investorTypeLabel}
                      </label>
                      <select
                        value={investorType}
                        onChange={(e) => {
                          setInvestorType(e.target.value);
                          setInvestorFieldErrors((current) => ({
                            ...current,
                            investorType: undefined,
                            investorTypeOther: undefined,
                          }));
                        }}
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors appearance-none outline-none",
                          investorFieldErrors.investorType ? "border-red-500/60" : "border-zinc-800",
                        )}
                      >
                        <option value="">Select type</option>
                        {INVESTOR_TYPE_OPTIONS.map((option) => (
                          <option key={option.slug} value={option.slug}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {investorFieldErrors.investorType && (
                        <p className="mt-2 text-xs text-zinc-400">{investorFieldErrors.investorType}</p>
                      )}
                    </div>

                    {isOtherInvestorTypeSlug(investorType) && (
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                          Specify Investor Type *
                        </label>
                        <input
                          type="text"
                          value={investorTypeOther}
                          onChange={(e) => {
                            setInvestorTypeOther(e.target.value);
                            setInvestorFieldErrors((current) => ({
                              ...current,
                              investorTypeOther: undefined,
                            }));
                          }}
                          placeholder="Describe your investor type"
                          className={clsx(
                            "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none",
                            investorFieldErrors.investorTypeOther
                              ? "border-red-500/60"
                              : "border-zinc-800",
                          )}
                        />
                        {investorFieldErrors.investorTypeOther && (
                          <p className="mt-2 text-xs text-zinc-400">
                            {investorFieldErrors.investorTypeOther}
                          </p>
                        )}
                      </div>
                    )}

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                        Investment Mandate *
                      </label>
                      <textarea
                        value={investmentMandate}
                        onChange={(e) => {
                          setInvestmentMandate(e.target.value);
                          setInvestorFieldErrors((current) => ({
                            ...current,
                            investmentMandate: undefined,
                          }));
                        }}
                        placeholder="Briefly describe your focus — sector, stage, and check size"
                        rows={3}
                        className={clsx(
                          "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none resize-none",
                          investorFieldErrors.investmentMandate
                            ? "border-red-500/60"
                            : "border-zinc-800",
                        )}
                      />
                      {investorFieldErrors.investmentMandate && (
                        <p className="mt-2 text-xs text-zinc-400">
                          {investorFieldErrors.investmentMandate}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                          Typical Check Size
                        </label>
                        <input
                          {...checkSizeInput.inputProps}
                          onChange={(event) => {
                            checkSizeInput.inputProps.onChange(event);
                            setInvestorFieldErrors((current) => ({
                              ...current,
                              checkSize: undefined,
                            }));
                          }}
                          placeholder={INVESTOR_FORM_FIELDS.typicalCheckSize.placeholder}
                          className={clsx(
                            "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none",
                            investorFieldErrors.checkSize
                              ? "border-red-500/60"
                              : "border-zinc-800",
                          )}
                        />
                        {investorFieldErrors.checkSize && (
                          <p className="mt-2 text-xs text-zinc-400">
                            {investorFieldErrors.checkSize}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                          Experience
                        </label>
                        <input
                          {...experienceInput.inputProps}
                          onChange={(event) => {
                            experienceInput.inputProps.onChange(event);
                            setInvestorFieldErrors((current) => ({
                              ...current,
                              experience: undefined,
                            }));
                          }}
                          placeholder={INVESTOR_FORM_FIELDS.experience.placeholder}
                          className={clsx(
                            "w-full bg-black border px-5 py-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-700 outline-none",
                            investorFieldErrors.experience
                              ? "border-red-500/60"
                              : "border-zinc-800",
                          )}
                        />
                        {investorFieldErrors.experience && (
                          <p className="mt-2 text-xs text-zinc-400">
                            {investorFieldErrors.experience}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-6 bg-zinc-100 text-black px-8 py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Submitting..." : COPY.submitApplication}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  {submitError && activeTab === USER_TYPE.INVESTOR.tabKey && (
                    <p className="text-center text-xs text-red-500 mt-4">{submitError}</p>
                  )}
                  <p className="text-center text-[10px] text-zinc-600 mt-4 uppercase tracking-widest leading-relaxed">
                    {COPY.investorNetworkNote}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>

            {submitSuccess && (
              <ApplicationSuccessNotice message={submitSuccess} />
            )}
          </div>
        </motion.div>
      )}
      {/* OTP verification temporarily disabled
      {otpSession && (
        <OtpVerificationModal
          key={`${otpSession.userId}-${otpSession.email}`}
          isOpen
          userId={otpSession.userId}
          email={otpSession.email}
          onClose={() => setOtpSession(null)}
          onVerified={handleOtpVerified}
        />
      )}
      */}
    </AnimatePresence>
  );
}

export default function HeroApplicationForm() {
  return (
    <Suspense fallback={<ApplicationFormSkeleton />}>
      <HeroApplicationFormInner />
    </Suspense>
  );
}
