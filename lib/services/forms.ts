import { API_ENDPOINTS } from '@/config/api';
import { apiRequest } from '@/lib/api';
import type { FormSubmitData, FormSubmitRequest, FormSubmitResponse } from '@/types/api';

export async function submitApplication(
  payload: FormSubmitRequest,
): Promise<FormSubmitResponse> {
  return apiRequest<FormSubmitData>(API_ENDPOINTS.forms.submit, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
}
