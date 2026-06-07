import type { IntroHeroContent, JourneyTrack } from '@/types/content';

export interface HowItWorksPageContent {
  hero: IntroHeroContent;
  tracks: readonly JourneyTrack[];
}

export const howItWorksContent = {
  hero: {
    eyebrow: 'The Process',
    headline: {
      beforeEmphasis: 'Built on',
      emphasis: 'rigor,',
      afterEmphasis: 'not volume.',
    },
    description:
      'We are selective on both sides — every founder gets a fair assessment, every investor gets curated deal flow. No noise. No bulk emails. No wasted time. Here is exactly how it works.',
  },
  tracks: [
    {
      id: 'raise',
      label: 'Raise Track',
      title: 'The Founder Journey',
      steps: [
        {
          id: 'application',
          stage: 'Stage 1',
          duration: '~5 business days',
          title: 'Application & Review',
          text: 'Submit your application. Our team reviews your traction, team, market, and thesis. If accepted, you receive a confirmation and next steps. If not, we tell you why — clearly and constructively.',
        },
        {
          id: 'profile',
          stage: 'Stage 2',
          duration: '~3–5 days',
          title: 'Profile Build',
          text: 'We work with you to understand your story at depth. We help you articulate what makes your company defensible, why now, and what you need from an investor beyond just capital.',
        },
        {
          id: 'matching',
          stage: 'Stage 3',
          duration: 'Ongoing',
          title: 'Active Matching',
          text: "Your profile enters our investor matching layer. When a genuine fit is identified, we brief the investor first — then make the introduction. You don't pitch cold. You walk in warm.",
        },
        {
          id: 'introduction',
          stage: 'Stage 4',
          duration: 'Process',
          title: 'Introduction & Process',
          text: 'Both parties connect with full context. We stay available throughout the process — to answer investor questions, provide supporting materials, and help you reach a term sheet.',
        },
      ],
    },
    {
      id: 'exit',
      label: 'Exit Track',
      title: 'The Secondary Journey',
      steps: [
        {
          id: 'inquiry',
          stage: 'Stage 1',
          duration: 'No obligation',
          title: 'Confidential Inquiry',
          text: 'Submit an exit inquiry. Everything at this stage is under NDA. We assess your financials, growth profile, and technical assets to determine fit for sell-side representation.',
        },
        {
          id: 'review',
          stage: 'Stage 2',
          duration: '2–4 weeks',
          title: 'Financial & Technical Review',
          text: 'If we move forward, we conduct a structured review of your financials and technology. We identify add-backs, normalize your EBITDA, and assess your IP. We find what adds value before buyers do.',
        },
        {
          id: 'teaser',
          stage: 'Stage 3',
          duration: '1–2 weeks',
          title: 'Narrative & Blind Teaser',
          text: 'We build your anonymized market profile. Your company enters the buyer network without revealing your identity. Acquirer interest is validated before your name is ever disclosed.',
        },
        {
          id: 'process',
          stage: 'Stage 4',
          duration: '4–12 weeks',
          title: 'Controlled Buyer Process',
          text: 'We manage a targeted, competitive process. Multiple qualified buyers. A structured timeline. Leverage maintained throughout. We negotiate on your behalf and manage the process to close.',
        },
      ],
    },
  ],
} as const satisfies HowItWorksPageContent;
