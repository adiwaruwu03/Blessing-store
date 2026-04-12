'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';

const heroImages = [
  '/hero/blazer-1-jukebox-bg-removed (1).png',
  '/hero/blazer-1-jukebox-bg-removed.png',
  '/hero/blazer-dress-1-jukebox-bg-removed.png',
  '/hero/blouse-1-jukebox-bg-removed.png',
  '/hero/dress-1-jukebox-bg-removed.png',
  '/hero/pants-1-jukebox-bg-removed.png',
  '/hero/shirt-1-jukebox-bg-removed.png',
  '/hero/trousers-1-jukebox-bg-removed.png',
];

export function Hero() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#fffdfa]">
      <div className="hero-stage-glow absolute inset-0" />
      <div className="hero-stage-grid absolute inset-0 opacity-50" />
      <div className="hero-stage-orb hero-stage-orb-left absolute" />
      <div className="hero-stage-orb hero-stage-orb-right absolute" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
        <div className="relative flex w-full items-center justify-center">
          <div className="relative w-full max-w-[860px] [perspective:1220px]">
            <div className="hero-stage-floor pointer-events-none absolute left-1/2 top-1/2 h-[9vw] w-[46vw] max-h-[62px] max-w-[380px] -translate-x-1/2 translate-y-[4.9rem] rounded-full" />

            <div className="relative mx-auto aspect-square w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[380px]">
              {heroImages.map((src, index) => {
                const offset = (index - currentIndex + heroImages.length) % heroImages.length;
                const mirroredOffset = offset > heroImages.length / 2 ? offset - heroImages.length : offset;
                const distance = Math.abs(mirroredOffset);
                const isActive = distance === 0;
                const isVisible = distance <= 1;

                const translateX = isMobile ? mirroredOffset * 54 : mirroredOffset * 172;
                const rotateY = isMobile ? mirroredOffset * -14 : mirroredOffset * -18;
                const scale = isActive ? 1 : 0.84;
                const opacity = isActive ? 1 : isVisible ? 0.22 : 0;
                const zIndex = heroImages.length - distance;

                return (
                  <div
                    key={src}
                    className="absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out"
                    style={{
                      transform: `translateX(${translateX}px) translateZ(${isActive ? 0 : -distance * 56}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex,
                      pointerEvents: isVisible ? 'auto' : 'none',
                    }}
                  >
                    <div
                      className={`relative aspect-square w-[52vw] max-w-[290px] overflow-hidden rounded-[1.5rem] border border-transparent bg-transparent shadow-none transition-all duration-700 sm:max-w-[340px] lg:max-w-[380px] ${
                        isActive ? 'hero-card-active' : 'hero-card-idle'
                      }`}
                    >
                      <Image
                        src={src}
                        alt="Koleksi Blessing Store"
                        fill
                        priority={index < 2}
                        sizes="(max-width: 768px) 52vw, 380px"
                        className="object-contain object-center p-1 sm:p-2 md:p-3"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-2 flex max-w-sm flex-col items-center text-center">
          <p className="max-w-sm text-[10px] leading-5 text-[#5f5548] sm:text-[11px]">
            {t('heroSubtitle')}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'w-8 bg-[#b38747]' : 'w-2 bg-[#d8c5aa] hover:bg-[#c9af86]'
                }`}
                aria-label={`Tampilkan slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
