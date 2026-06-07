import type { ApiSuccessResponse } from '@/types/api/common';

export type FormFileAttachment = {
  file_id: number;
  file_type_id: number;
};

export type FormSubmitRequest = {
  role_type: number;
  full_name: string;
  email: string;
  institution_type_id: number;
  looking_for?: number | null;
  company_name?: string | null;
  brief_note?: string | null;
  investor_type_other?: string | null;
  investment_mandate?: string | null;
  capital?: number | null;
  experience_years?: number | null;
  files?: FormFileAttachment[] | null;
};

export type FormSubmitData = {
  user_id: number;
  profile_id: number;
  institution_id: number;
  role_id: number;
};

export type FormSubmitResponse = ApiSuccessResponse<FormSubmitData>;
