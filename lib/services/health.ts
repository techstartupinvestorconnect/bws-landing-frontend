import { API_ENDPOINTS } from '@/config/api';
import { apiRequestRaw } from '@/lib/api';
import type { HealthCheckResponse } from '@/types/api';

export async function checkHealth(): Promise<HealthCheckResponse> {
  return apiRequestRaw<HealthCheckResponse>(API_ENDPOINTS.health.check, {
    method: 'GET',
  });
}

/** Fire-and-forget health ping for lifecycle hooks and field blur handlers. */
export function pingHealth(): void {
  void checkHealth().catch((error) => {
    console.error('Health check failed:', error);
  });
}
