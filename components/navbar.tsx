'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/category/pria', label: t('pria') },
    { href: '/category/wanita', label: t('wanita') },
    { href: '/contact', label: t('contact') },
  ];

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/';

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[rgba(255,253,250,0.96)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid h-16 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className="flex items-center gap-2 justify-self-start">
            <span className="font-editorial text-[2rem] leading-none text-primary">BlesshingMore</span>
          </Link>

          <div className="hidden md:flex items-center justify-self-center gap-2 rounded-full border border-[#efe6d8] bg-[rgba(255,253,250,0.9)] p-1 shadow-[0_10px_30px_rgba(123,96,67,0.06)]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  isActiveLink(link.href)
                    ? 'bg-[#2f241f] text-white shadow-[0_10px_24px_rgba(47,36,31,0.18)]'
                    : 'text-foreground/80 hover:bg-[#f5ede0] hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-self-end gap-4">
            <div className="flex items-center gap-2 rounded-full border border-[#efe6d8] bg-[rgba(255,253,250,0.92)] px-3 py-1.5 text-sm shadow-[0_8px_24px_rgba(123,96,67,0.05)]">
              <button
                onClick={() => setLanguage('id')}
                className={`transition-colors ${
                  language === 'id'
                    ? 'font-bold text-foreground'
                    : 'text-gray-400 hover:text-foreground'
                }`}
              >
                ID
              </button>
              <span className="text-gray-300">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`transition-colors ${
                  language === 'en'
                    ? 'font-bold text-foreground'
                    : 'text-gray-400 hover:text-foreground'
                }`}
              >
                EN
              </button>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={t('mobileMenu')}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  isActiveLink(link.href)
                    ? 'bg-[#2f241f] text-white'
                    : 'text-foreground hover:bg-secondary'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
