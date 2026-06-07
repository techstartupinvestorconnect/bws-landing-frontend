'use client';

import { useEffect } from 'react';
import { pingHealth } from '@/lib/services/health';

export function HealthCheckOnMount() {
  useEffect(() => {
    pingHealth();
  }, []);

  return null;
}
