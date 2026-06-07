import { COPY } from '@/config/copy';
import { ROUTES } from '@/config/routes';

export const NAV_LINKS = [
  { name: COPY.raise, href: ROUTES.raise },
  { name: COPY.exit, href: ROUTES.exit },
  { name: COPY.invest, href: ROUTES.invest },
  { name: COPY.howItWorks, href: ROUTES.howItWorks },
] as const;
