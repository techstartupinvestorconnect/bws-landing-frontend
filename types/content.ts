import type { RoutePath } from '@/config/routes';

export interface EmphasisHeadline {
  beforeEmphasis: string;
  emphasis: string;
  afterEmphasis: string;
  lineBreakBeforeEmphasis?: boolean;
  lineBreakAfterEmphasis?: boolean;
}

export interface SectionIntro {
  label: string;
  headline: EmphasisHeadline | string;
  description?: string;
  centered?: boolean;
}

export interface ActionItem {
  label: string;
  href: RoutePath | string;
}

export interface BulletCard {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  bullets: readonly string[];
  featured?: boolean;
}

export interface ProcessStep {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface EdgeItem {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export interface AudienceCard {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  bullets: readonly string[];
  cta: ActionItem;
  variant: 'primary' | 'secondary';
}

export interface StatItem {
  id: string;
  value: string;
  valueSuffix?: string;
  valueSuffixClassName?: string;
  label: string;
}

export interface CtaButton {
  label: string;
  href: RoutePath | string;
  variant: 'primary' | 'outline';
}

export interface PageHeroContent {
  eyebrow: string;
  headline: EmphasisHeadline;
  description: string;
  cta: ActionItem;
  footnote: string;
}

export interface NumberedInsight {
  id: string;
  num: string;
  title: string;
  text: string;
}

export interface SideFeature {
  id: string;
  title: string;
  text: string;
}

export interface CriteriaTier {
  id: string;
  title: string;
  bullets: readonly string[];
}

export interface PageCtaContent {
  headline: EmphasisHeadline;
  description: string;
  cta: ActionItem;
  footnote: string;
}

export interface DualParagraph {
  primary: string;
  secondary: string;
}

export interface IntroHeroContent {
  eyebrow?: string;
  headline: EmphasisHeadline;
  description: string;
}

export interface JourneyStep {
  id: string;
  stage: string;
  duration: string;
  title: string;
  text: string;
}

export interface JourneyTrack {
  id: string;
  label: string;
  title: string;
  steps: readonly JourneyStep[];
}
