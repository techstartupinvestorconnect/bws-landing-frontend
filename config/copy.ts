import { brandLabel, SITE } from '@/config/site';
import { USER_TYPE } from '@/config/users';

export const COPY = {
  apply: 'Apply',
  applyForAccess: 'Apply for Access',
  applyForPrefix: 'Apply for',
  requestEarlyAccess: 'Request Early Access',
  submitApplication: 'Submit Application',
  howItWorks: 'How It Works',
  company: 'Company',
  legal: 'Legal',
  privacyPolicy: 'Privacy Policy',
  termsOfService: 'Terms of Service',
  raise: 'Raise',
  exit: 'Exit',
  invest: 'Invest',
  confidentialNote: 'Your information is kept strictly confidential.',
  applicationReviewNote:
    'Every application reviewed personally by our team. No algorithm decides your access.',
  applicationReviewShort:
    'Every application reviewed by a real person. No algorithm decides your access.',
  investorNetworkNote:
    'Network access is gated. Institutional and accredited investors only.',
  investorTypeLabel: 'Investor Type *',
  exploreRepresentation: 'Explore Representation',
  requestRepresentation: 'Request Representation',
  brandApproach: brandLabel('Approach'),
  brandExitModel: brandLabel('Exit Model'),
  brandEarnsOnClose: `No upfront cost. No listing fee. ${SITE.name} earns only when you close.`,
  brandEarnsOnSuccess: `No listing fees. No monthly retainers. No upfront cost of any kind.\n\n${SITE.name} earns only when you do — a success fee, executed at the time of a successful closing. If we don't deliver a result, you pay nothing. This is the only fee structure that creates genuine alignment between our team and yours.`,
  heroIntro: `Whether you're raising your first round, engineering an exit, or deploying capital into the next great company — ${SITE.name} removes the noise and makes the right introduction.`,
  foundersAndInvestorsApply:
    'Founders and investors go through a straightforward application. Tell us who you are, what you\'re building or investing in.',
  raiseExitNetworkDescription: `${SITE.name} is the only platform that serves founders at every stage of their journey — from raising a seed round to engineering a full acquisition exit. You never need to start over with a new advisor.`,
  raisePageIntro: `Not a cold inbox. Not a bulk email blast. Not a platform where your pitch sits alongside 4,000 others. ${SITE.name} introduces you — personally — to investors whose thesis, check size, and sector focus match exactly what you're building.`,
  raiseExitTimeline: `If your fundraising evolves into an acquisition conversation, ${SITE.name} handles both. You never need to start over with a new advisor.`,
  exitPageIntro: `A generalist broker will discount your life's work with a cash-flow multiple that ignores everything that makes your company defensible. ${SITE.name} positions your asset correctly — to the right buyers — and manages the entire process so you can keep running your company while we engineer your exit.`,
  investPageIntro: `${SITE.name} delivers pre-vetted, personally reviewed investment opportunities — matched specifically to your mandate. You define the thesis. We do the sourcing, screening, and contextual introduction. You only hear from us when there's a genuine fit.`,
  whoBrandWorksWith: `Who ${SITE.name}`,
} as const;

export const FOOTER_LINKS = {
  company: [
    { label: USER_TYPE.FOUNDER.plural, hrefKey: 'raise' as const },
    { label: USER_TYPE.INVESTOR.plural, hrefKey: 'invest' as const },
    { label: COPY.howItWorks, hrefKey: 'howItWorks' as const },
    { label: COPY.apply, hrefKey: 'apply' as const },
  ],
  legal: [
    { label: COPY.privacyPolicy, href: '#' },
    { label: COPY.termsOfService, href: '#' },
  ],
} as const;
