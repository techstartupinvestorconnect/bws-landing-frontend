import Link from 'next/link';
import { COPY, FOOTER_LINKS } from '@/config/copy';
import { ROUTES } from '@/config/routes';
import { getCopyrightNotice, SITE } from '@/config/site';

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-900 pt-16 pb-8 bg-black">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-16">
          <div className="max-w-xs">
            <Link href={ROUTES.home} className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-zinc-100 flex items-center justify-center">
                <div className="w-3 h-3 bg-black"></div>
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase text-zinc-100 italic">
                {SITE.brandName}
              </span>
            </Link>
            <p className="text-zinc-500 text-xs leading-relaxed">{SITE.footerTagline}</p>
          </div>

          <div className="flex flex-col md:flex-row gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] text-zinc-600 uppercase tracking-[0.15em] font-bold mb-1">
                {COPY.company}
              </span>
              {FOOTER_LINKS.company.map((link) => (
                <Link
                  key={link.hrefKey}
                  href={ROUTES[link.hrefKey]}
                  className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors uppercase tracking-widest"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-[10px] text-zinc-600 uppercase tracking-[0.15em] font-bold mb-1">
                {COPY.legal}
              </span>
              {FOOTER_LINKS.legal.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors uppercase tracking-widest"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-zinc-600 text-[10px] uppercase tracking-wider">
            {getCopyrightNotice()}
          </p>
          <p className="text-zinc-600 text-[10px] max-w-xl text-center md:text-right uppercase tracking-[0.05em] leading-relaxed">
            {SITE.legalDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
