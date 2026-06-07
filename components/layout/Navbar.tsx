'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';
import { COPY } from '@/config/copy';
import { NAV_LINKS } from '@/config/navigation';
import { ROUTES } from '@/config/routes';
import { SITE } from '@/config/site';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 w-full z-50 transition-[background-color,backdrop-filter] duration-300',
        isScrolled ? 'bg-black/95 backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-12 flex items-center justify-between py-6">
        <Link href={ROUTES.home} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-6 h-6 bg-zinc-100 flex items-center justify-center">
            <div className="w-3 h-3 bg-black"></div>
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase text-zinc-100 italic">{SITE.brandName}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={clsx(
                  'text-xs font-semibold tracking-widest uppercase transition-colors',
                  pathname === link.href ? 'text-zinc-100' : 'text-zinc-400 hover:text-zinc-100'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Link
            href={ROUTES.apply}
            className="text-[10px] font-bold uppercase tracking-widest text-zinc-100 border border-zinc-700 px-6 py-3 hover:bg-zinc-900 transition-all duration-300"
          >
            {COPY.applyForAccess}
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-zinc-300 hover:text-zinc-50 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 right-0 bg-black p-6 flex flex-col gap-6"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={clsx(
                  'text-sm uppercase tracking-[0.1em] font-medium',
                  pathname === link.href ? 'text-zinc-50' : 'text-zinc-400'
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href={ROUTES.apply}
              className="mt-4 text-center text-sm uppercase tracking-[0.1em] font-bold text-black bg-zinc-100 px-5 py-3 w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              {COPY.applyForAccess}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
