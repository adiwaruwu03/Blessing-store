'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';

export function Hero() {
  const { t } = useLanguage();
  const heroHighlights = [
    { value: 'Premium', label: t('premiumQuality') },
    { value: 'Personal', label: t('personalService') },
    { value: 'Timeless', label: t('elegantDesigns') },
  ];

  return (
    <section className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-[#f7efe3]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,122,0.22),transparent_28%),radial-gradient(circle_at_85%_18%,rgba(255,255,255,0.38),transparent_22%),linear-gradient(180deg,rgba(255,249,240,0.1),rgba(29,22,17,0.28))]" />
      <div className="absolute inset-0">
        <Image
          src="/utama.jpeg"
          alt="Premium Fashion"
          fill
          className="object-cover object-top"
          sizes="100vw"
          priority
        />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,12,9,0.92)_0%,rgba(17,12,9,0.72)_28%,rgba(17,12,9,0.34)_56%,rgba(17,12,9,0.12)_82%,rgba(17,12,9,0.04)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,8,6,0.32)_0%,rgba(10,8,6,0.08)_24%,rgba(10,8,6,0.14)_56%,rgba(10,8,6,0.42)_100%)]" />
      <div className="absolute left-0 top-0 h-full w-full max-w-[62rem] bg-[radial-gradient(circle_at_16%_34%,rgba(0,0,0,0.54),transparent_54%)]" />
      <div className="absolute left-0 top-0 h-full w-full max-w-[46rem] bg-[linear-gradient(90deg,rgba(36,24,17,0.38),rgba(36,24,17,0.06)_72%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_20%,rgba(215,171,104,0.12),transparent_22%),radial-gradient(circle_at_85%_82%,rgba(255,244,224,0.08),transparent_18%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(180deg,transparent_0%,rgba(12,10,8,0.52)_100%)]" />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-start px-4 pt-4 pb-8 sm:px-6 sm:pt-5 sm:pb-10 lg:px-8 lg:pt-6 lg:pb-12">
        <div className="w-full">
          <div className="max-w-3xl space-y-7 pt-2 text-white sm:pt-3 lg:pt-4">
            <div className="space-y-5">
              <h1 className="text-shadow-hero font-editorial max-w-3xl text-5xl font-medium leading-[0.9] text-balance md:text-7xl xl:text-[5.6rem]">
                {t('heroTitle')}
              </h1>
              <p className="text-shadow-soft max-w-2xl text-lg leading-8 text-white/92 md:text-xl">
                {t('heroSubtitle')}
              </p>
            </div>

            <div className="grid max-w-[16.5rem] gap-2.5 pt-4 sm:max-w-xl md:max-w-2xl md:gap-4 md:pt-5 md:grid-cols-3">
              {heroHighlights.map((item) => (
                <div
                  key={item.label}
                  className="w-fit min-w-[13.25rem] rounded-[1.45rem] border border-white/10 bg-[linear-gradient(135deg,rgba(52,38,28,0.5),rgba(89,68,50,0.28))] px-3.5 py-2.5 shadow-[0_20px_40px_rgba(0,0,0,0.2)] backdrop-blur-md md:w-auto md:min-w-0 md:rounded-3xl md:px-5 md:py-4"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#e6ceb0] md:text-[11px] md:tracking-[0.22em]">
                    {item.value}
                  </p>
                  <p className="text-shadow-soft mt-1 text-[14px] font-medium text-white/96 md:mt-2 md:text-base">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
