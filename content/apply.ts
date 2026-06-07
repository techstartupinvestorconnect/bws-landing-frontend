import { COPY } from '@/config/copy';
import { SITE } from '@/config/site';
import type { IntroHeroContent } from '@/types/content';

export interface ApplyPageContent {
  hero: IntroHeroContent;
}

export const applyContent = {
  hero: {
    headline: {
      beforeEmphasis: COPY.applyForPrefix,
      emphasis: `${SITE.name}.`,
      afterEmphasis: '',
    },
    description:
      "Whether you're raising capital, exploring an exit, or looking to deploy — start here. Every application is reviewed personally by our team.",
  },
} as const satisfies ApplyPageContent;
