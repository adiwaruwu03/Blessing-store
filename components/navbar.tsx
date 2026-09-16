'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, MessageCircle, User, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: t('home'), icon: Home },
    { href: '/category/pria', label: t('pria'), icon: User },
    { href: '/category/wanita', label: t('wanita'), icon: ShoppingBag },
    { href: '/contact', label: t('contact'), icon: MessageCircle },
  ];

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/';

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[rgba(255,253,250,0.96)] backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid h-16 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
            <Link href="/" className="flex items-center gap-2 justify-self-start">
              <span className="font-editorial text-[2rem] leading-none text-primary">LIA BALAP PANCING</span>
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

              {/* Mobile Menu Button - Hidden as we now use Bottom Nav */}
              <button
                className="hidden p-2 md:hidden"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={t('mobileMenu')}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation - Modern Floating Pill */}
      <div className="fixed bottom-6 left-1/2 z-[60] w-[92%] max-w-md -translate-x-1/2 md:hidden">
        <div className="flex h-16 items-center justify-around rounded-[2rem] border border-white/20 bg-white/80 px-2 shadow-[0_12px_40px_rgba(47,36,31,0.15)] backdrop-blur-xl">
          {navLinks.map((link) => {
            const active = isActiveLink(link.href);
            const isCustomIcon = link.href.includes('category');
            const customIconSrc = link.href.includes('pria') ? '/icons/iqon-pria.png' : '/icons/iqon-wanita.png';
            
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex flex-col items-center justify-center gap-1 flex-1 h-[80%] transition-all duration-300 ${
                  active ? 'text-primary' : 'text-[#8a7763]'
                }`}
              >
                {/* Active indicator bubble */}
                {active && (
                  <div className="absolute inset-x-1 inset-y-0 -z-10 rounded-2xl bg-primary/10 animate-in fade-in zoom-in duration-300" />
                )}
                
                {isCustomIcon ? (
                  <div className={`relative h-6 w-6 transition-all duration-300 ${active ? '-translate-y-0.5 scale-110' : 'grayscale-[0.5] opacity-70'}`}>
                    <Image 
                      src={customIconSrc} 
                      alt={link.label} 
                      fill 
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <link.icon 
                    size={active ? 22 : 20} 
                    strokeWidth={active ? 2.5 : 2} 
                    className={`transition-all duration-300 ${active ? '-translate-y-0.5' : ''}`}
                  />
                )}
                
                <span className={`text-[10px] font-bold tracking-tight transition-all duration-300 ${active ? 'opacity-100 scale-105' : 'opacity-70'}`}>
                  {link.label}
                </span>
                
                {/* Small dot for active item */}
                {active && (
                  <div className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary shadow-[0_0_8px_rgba(199,165,106,0.6)]" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
