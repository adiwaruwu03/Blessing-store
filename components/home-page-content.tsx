'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { Language } from '@/lib/translations';
import { Product } from '@/lib/types';
import { FeaturedSection } from './featured-section';
import { Hero } from './hero';

interface HomePageContentProps {
  featuredProducts: Product[];
}

export function HomePageContent({ featuredProducts }: HomePageContentProps) {
  const { t, language } = useLanguage();
  const [testimonialHeaderVisible, setTestimonialHeaderVisible] = useState(false);
  const testimonialHeaderRef = useRef<HTMLDivElement>(null);
  const editorialVideo = 'https://www.pexels.com/download/video/10320260/';
  const editorialPhotos = [
    {
      src: '/editorial/editorial-1.jpeg',
      label: t('editorialPhotoOneLabel'),
      note: t('editorialPhotoOneNote'),
    },
    {
      src: '/editorial/editorial-2.jpeg',
      label: t('editorialPhotoTwoLabel'),
      note: t('editorialPhotoTwoNote'),
    },
    {
      src: '/editorial/editorial-3.jpeg',
      label: t('editorialPhotoThreeLabel'),
      note: t('editorialPhotoThreeNote'),
    },
    {
      src: '/editorial/editorial-4.jpeg',
      label: t('editorialPhotoFourLabel'),
      note: t('editorialPhotoFourNote'),
    },
    {
      src: '/editorial/editorial-5.jpeg',
      label: t('editorialPhotoFiveLabel'),
      note: t('editorialPhotoFiveNote'),
    },
    {
      src: '/editorial/editorial-6.jpeg',
      label: t('editorialPhotoSixLabel'),
      note: t('editorialPhotoSixNote'),
    },
  ];
  const latitude = '3.6032565';
  const longitude = '98.7117609';
  const mapsUrl =
    'https://www.google.com/maps/place/Blessing+Store/@3.6032223,98.7100255,17z/data=!3m1!4b1!4m6!3m5!1s0x30313100515f39f5:0x26ccd7d81e7eb2eb!8m2!3d3.6032189!4d98.7116824!16s%2Fg%2F11y95qdywg?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D';
  const embedUrl = `https://www.google.com/maps?q=${latitude},${longitude}&z=18&output=embed`;
  const faqs = [
    {
      question: t('faqQuestionOne'),
      answer: t('faqAnswerOne'),
    },
    {
      question: t('faqQuestionTwo'),
      answer: t('faqAnswerTwo'),
    },
    {
      question: t('faqQuestionThree'),
      answer: t('faqAnswerThree'),
    },
    {
      question: t('faqQuestionFour'),
      answer: t('faqAnswerFour'),
    },
  ];
  const testimonials = getTestimonials(language);
  const testimonialColumns = [
    [testimonials[0], testimonials[3], testimonials[6], testimonials[9]],
    [testimonials[1], testimonials[4], testimonials[7]],
    [testimonials[2], testimonials[5], testimonials[8]],
  ];

  useEffect(() => {
    const node = testimonialHeaderRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTestimonialHeaderVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="pb-32 md:pb-0">
      <Hero />
      <FeaturedSection products={featuredProducts} />

      <section className="bg-[linear-gradient(180deg,#fdf6ec_0%,#fbf3e7_52%,#fffaf4_100%)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
            <div className="space-y-5 lg:pr-10">
              <div className="inline-flex items-center rounded-full border border-[#d9bf93] bg-[#fffaf2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#b38747] shadow-sm">
                {t('valuesBadge')}
              </div>
              <h2 className="font-editorial max-w-lg text-4xl font-medium leading-[0.94] text-foreground text-balance md:text-6xl">
                {t('whyChoose')}
              </h2>
              <p className="max-w-md text-base leading-8 text-[#746554] md:text-lg">
                {t('whyChooseIntro')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">
            {[
              {
                title: t('premiumQuality'),
                description: t('premiumDesc'),
                tone: 'from-[#f3dec0] via-[#fbf3e7] to-[#fffaf1]',
                accent: 'Kualitas',
                offset: 'md:translate-y-8',
              },
              {
                title: t('personalService'),
                description: t('personalDesc'),
                tone: 'from-[#eadcc8] via-[#faf4eb] to-[#fffaf4]',
                accent: 'Personal',
                offset: '',
              },
              {
                title: t('elegantDesigns'),
                description: t('elegantDesc'),
                tone: 'from-[#edd8c6] via-[#fbf1e6] to-[#fffaf3]',
                accent: 'Elegance',
                offset: 'md:translate-y-14 col-span-2 md:col-span-1',
              },
            ].map((feature, idx) => (
              <div
                key={feature.title}
                className={`group rounded-[1.5rem] md:rounded-[2.2rem] border border-[#ead8bd] bg-gradient-to-br ${feature.tone} p-4 md:p-7 shadow-[0_15px_40px_rgba(101,73,35,0.06)] transition duration-300 hover:-translate-y-1 ${feature.offset}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex rounded-full border border-[#dbc49c] bg-[#fffaf2]/90 px-2 py-0.5 text-[9px] md:px-3 md:py-1 md:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b38747]">
                    {feature.accent}
                  </div>
                  <div className="font-editorial text-2xl md:text-4xl leading-none text-[#b38747]/35">0{idx + 1}</div>
                </div>

                <div className="mt-8 md:mt-16 space-y-2 md:space-y-4">
                  <h3 className="font-editorial text-xl md:text-3xl font-medium leading-tight text-[#2c241d]">
                    {feature.title}
                  </h3>
                  <p className="text-[11px] leading-relaxed text-[#6f604f] md:text-base md:leading-8 line-clamp-3 md:line-clamp-none">{feature.description}</p>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[linear-gradient(180deg,#fffbf5_0%,#f4eadc_100%)] py-16 text-foreground md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div className="space-y-6">
                <div className="inline-flex items-center rounded-full border border-[#d9bf93] bg-[#fffaf2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#b38747] shadow-sm">
                  {t('styleEditorialBadge')}
                </div>
                <h2 className="font-editorial max-w-2xl text-4xl font-medium leading-[0.98] text-balance md:text-6xl">
                  {t('styleEditorialTitle')}
                </h2>
                <p className="max-w-xl text-base leading-8 text-[#746554] md:text-lg">
                  {t('styleEditorialDescription')}
                </p>

                <div className="space-y-4">
                  {[
                    t('styleEditorialHighlightOne'),
                    t('styleEditorialHighlightTwo'),
                    t('styleEditorialHighlightThree'),
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="rounded-[1.75rem] border border-[#ead8bd] bg-[#fffdfa] p-5 shadow-[0_20px_50px_rgba(101,73,35,0.06)]"
                    >
                      <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#c7a56a] text-sm font-semibold text-[#231d18]">
                        0{index + 1}
                      </div>
                      <p className="leading-7 text-[#6f604f]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative aspect-[3/2] sm:aspect-[4/5] overflow-hidden rounded-[1.5rem] md:rounded-[2rem] shadow-[0_15px_40px_rgba(0,0,0,0.10)]">
                  <video
                    src={editorialVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.03)_0%,rgba(0,0,0,0.18)_100%)]" />
                </div>

                <div className="space-y-3 px-2">
                  <div className="inline-flex max-w-full rounded-full border border-[#d9bf93] bg-[#fffaf2] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#b38747]">
                    {t('motionEditorialLabel')}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:gap-7">
              {editorialPhotos.map((photo, index) => {
                const featuredTile = index === 0 || index === 3;
                const staggeredOffset = index === 1 || index === 4;

                return (
                  <div
                    key={photo.src}
                    className={`group ${
                      featuredTile ? 'col-span-2' : 'col-span-1'
                    } ${staggeredOffset ? 'md:translate-y-6' : ''}`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-[1.2rem] md:rounded-[2rem] shadow-[0_15px_40px_rgba(0,0,0,0.08)] ${
                        featuredTile ? 'aspect-[16/10]' : 'aspect-[4/5]'
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={`BlesshingMore style editorial ${index + 1}`}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.32)_100%)]" />
                      <div className="absolute inset-x-0 bottom-0 p-3 md:p-6">
                        <div className="space-y-3">
                          <div className="inline-flex max-w-full rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-sm md:px-3 md:py-1 md:text-[11px] md:tracking-[0.18em]">
                            {photo.label}
                          </div>
                          <p className="max-w-md text-[10px] leading-relaxed text-white/90 md:text-sm md:leading-7">
                            {photo.note}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="bg-[linear-gradient(180deg,#fffaf4_0%,#f6ecdf_100%)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full border border-[#d9bf93] bg-[#fffaf2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#b38747] shadow-sm">
                {t('aboutUs')}
              </div>
              <h2 className="font-editorial max-w-2xl text-4xl font-medium leading-[0.96] text-[#2c241d] text-balance md:text-6xl">
                {t('aboutHeaderTitle')}
              </h2>
              <div className="max-w-2xl space-y-6 text-justify text-base leading-8 text-[#6f604f] md:text-[1.12rem]">
                <p>
                  {t('styleEditorialDescription')} BlesshingMore hadir untuk menghadirkan fashion premium yang elegan, rapi, dan relevan bagi individu yang menghargai kualitas serta gaya.
                </p>
                <p>{t('aboutStoryParagraphTwo')}</p>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute left-4 top-1/2 hidden h-[82%] w-[34%] -translate-y-1/2 rounded-[2rem] bg-[linear-gradient(180deg,rgba(214,184,134,0.24),rgba(255,255,255,0.45))] blur-[2px] md:block" />
              <div className="relative w-full max-w-[42rem] overflow-hidden rounded-[2.4rem] border border-[#ead8bd] bg-white p-3 shadow-[0_28px_80px_rgba(101,73,35,0.16)] md:p-4">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.8rem]">
                  <Image
                    src="/utama.jpeg"
                    alt="BlesshingMore boutique interior"
                    fill
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,22,18,0.05)_0%,rgba(28,22,18,0.2)_100%)]" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#fffdf9_0%,#f5ecdf_100%)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="mb-10 text-center space-y-4 animate-fade-up-soft">
              <div className="inline-flex items-center rounded-full border border-[#d9bf93] bg-[#fffaf2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#b38747] shadow-sm">
                {t('faqBadge')}
              </div>
              <h2 className="font-editorial mx-auto max-w-4xl text-4xl font-medium leading-[0.98] text-foreground text-balance md:text-6xl">
                {t('faqTitle')}
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-[#746554]">
                {t('faqDescription')}
              </p>
            </div>

            <div className="mx-auto max-w-4xl space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className={`group rounded-[1.75rem] border border-[#ead8bd] bg-white p-6 shadow-[0_18px_50px_rgba(101,73,35,0.06)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(101,73,35,0.1)] animate-fade-up-soft ${
                    index % 4 === 0
                      ? ''
                      : index % 4 === 1
                        ? 'animate-delay-1'
                        : index % 4 === 2
                          ? 'animate-delay-2'
                          : 'animate-delay-3'
                  }`}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-[#2c241d] marker:content-none">
                    <span className="pr-3">{faq.question}</span>
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#f7efe2] text-[#b38747] transition group-open:rotate-180">
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </summary>
                  <p className="mt-4 pr-12 text-sm leading-8 text-[#6f604f] md:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="mb-14">
            <section className="relative overflow-hidden rounded-[2.2rem] border border-[#ead8bd] bg-[linear-gradient(180deg,#fffaf3_0%,#f8efe3_100%)] px-6 py-10 shadow-[0_24px_80px_rgba(101,73,35,0.08)] md:px-8 md:py-12">
              <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(179,135,71,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(179,135,71,0.06)_1px,transparent_1px)] [background-size:42px_42px]" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f8efe3] via-[#f8efe3]/90 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f8efe3] via-[#f8efe3]/90 to-transparent z-10" />

              <div
                ref={testimonialHeaderRef}
                className="relative z-20 mb-10 text-center"
              >
                <div
                  className={`${
                    testimonialHeaderVisible ? 'animate-fade-up-soft' : 'opacity-0'
                  }`}
                >
                  <div className="inline-flex items-center rounded-full border border-[#d9bf93] bg-[#fffaf2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#b38747] shadow-sm">
                    {t('testimonialBadge')}
                  </div>
                </div>
                <h2
                  className={`font-editorial mx-auto mt-5 max-w-4xl text-4xl font-medium leading-[0.98] text-foreground text-balance md:text-6xl ${
                    testimonialHeaderVisible ? 'animate-fade-up-soft animate-delay-1' : 'opacity-0'
                  }`}
                >
                  {t('testimonialTitle')}
                </h2>
                <p
                  className={`mx-auto mt-4 max-w-2xl text-lg text-[#746554] ${
                    testimonialHeaderVisible ? 'animate-fade-up-soft animate-delay-2' : 'opacity-0'
                  }`}
                >
                  {t('testimonialDescription')}
                </p>
              </div>

              <div className="relative z-20 md:hidden h-[34rem] overflow-hidden">
                <div className="animate-testimonial-down hover:animate-testimonial-down-slow">
                  {[...testimonials, ...testimonials].map((item, index) => (
                    <TestimonialCard
                      key={`mobile-${item.name}-${index}`}
                      item={item}
                    />
                  ))}
                </div>
              </div>

              <div className="relative z-20 hidden h-[38rem] gap-4 md:grid md:grid-cols-3">
                {testimonialColumns.map((column, columnIndex) => (
                  <div key={`column-${columnIndex}`} className="relative overflow-hidden">
                    <div
                      className={
                        columnIndex === 1
                          ? 'animate-testimonial-up hover:animate-testimonial-up-slow'
                          : 'animate-testimonial-down hover:animate-testimonial-down-slow'
                      }
                    >
                      {[...column, ...column].map((item, index) => (
                        <TestimonialCard
                          key={`${item.name}-${columnIndex}-${index}`}
                          item={item}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mb-10 text-center space-y-4">
            <div className="inline-flex items-center rounded-full border border-[#d9bf93] bg-[#fffaf2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#b38747] shadow-sm">
              {t('storeLocationBadge')}
            </div>
            <h2 className="font-editorial text-4xl font-medium leading-[0.98] text-foreground text-balance md:text-6xl">
              {t('locationSectionTitle')}
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              {t('locationSectionDescription')}
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-primary/15 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.08)]">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[320px] border-b border-border lg:min-h-[420px] lg:border-b-0 lg:border-r">
                <iframe
                  title={t('locationSectionTitle')}
                  src={embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full pointer-events-none"
                />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('openInMaps')}
                  className="absolute inset-0"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 p-5 md:p-10">
                <div className="space-y-4 md:space-y-5">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 md:px-4 md:py-2 text-[11px] md:text-sm font-medium text-primary">
                    <MapPin className="h-3.5 w-3.5 md:h-4 md:w-4" />
                    {t('location')}
                  </div>

                  <div className="space-y-2 md:space-y-3">
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground">BlesshingMore</h3>
                    <p className="text-sm md:text-lg text-muted-foreground">{t('locationDesc')}</p>
                  </div>

                  <div className="rounded-2xl md:rounded-3xl bg-[#faf6ef] p-4 md:p-5 text-xs md:text-sm leading-relaxed md:leading-7 text-muted-foreground">
                    {t('locationCardNote')}
                  </div>
                </div>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 md:px-6 md:py-3 text-[11px] md:text-sm font-medium text-white transition hover:bg-foreground/90"
                >
                  {t('openInMaps')}
                  <ExternalLink className="h-3.5 w-3.5 md:h-4 md:w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function TestimonialCard({ item }: { item: ReturnType<typeof getTestimonials>[number] }) {
  return (
    <article
      className="mb-4 flex-shrink-0 rounded-[1.8rem] border border-[#ead8bd] bg-white p-6"
      style={{
        boxShadow: '0 18px 40px rgba(179, 135, 71, 0.08)',
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(180deg,#f3dfc1_0%,#d9ae6b_100%)] text-sm font-semibold text-[#3a2a1f] shadow-sm">
          {item.initials}
        </div>
        <span className="rounded-full bg-[#f7efe2] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#b38747]">
          {item.city}
        </span>
      </div>

      <p className="mt-5 text-pretty text-lg font-medium leading-8 text-[#4c3d31]">
        &ldquo;{item.quote}&rdquo;
      </p>

      <div className="mt-5 border-t border-[#f1e4d0] pt-4">
        <p className="text-sm font-semibold text-[#2c241d]">{item.name}</p>
        <p className="mt-1 text-xs text-[#8a7763]">Pelanggan Blessing Store</p>
      </div>
    </article>
  );
}

function getTestimonials(language: Language) {
  if (language === 'en') {
    return [
      { name: 'Bima', city: 'Medan', initials: 'BM', quote: 'The suit condition was neat, clean, and looked premium. The fitting recommendation also helped a lot.' },
      { name: 'Rizky', city: 'Pekanbaru', initials: 'RZ', quote: 'I was initially unsure about buying a second-hand suit, but the quality really exceeded my expectations.' },
      { name: 'Samuel', city: 'Balige', initials: 'SM', quote: 'The pieces feel curated, not random. The blazer I chose was still very proper for formal events.' },
      { name: 'Hendra', city: 'Tarutung', initials: 'HN', quote: 'Fast response, clear product explanation, and the overall shopping process felt very helpful.' },
      { name: 'Yohan', city: 'Nias', initials: 'YH', quote: 'Blessing Store helped me find a formal look that felt polished without having to spend too much.' },
      { name: 'Daniel', city: 'Binjai', initials: 'DN', quote: 'The fabric was still comfortable, the cut looked clean, and it was clearly selected carefully before being sold.' },
      { name: 'Reza', city: 'Pematangsiantar', initials: 'RZ', quote: 'What I liked most was the honesty about condition and the recommendations that matched my needs.' },
      { name: 'Fadli', city: 'Padangsidimpuan', initials: 'FD', quote: 'The quality feels above average for preloved formalwear. It still looks convincing when worn to an event.' },
      { name: 'Jonathan', city: 'Sibolga', initials: 'JN', quote: 'The product photos matched the actual item quite well, so I felt more confident when deciding to buy.' },
      { name: 'Andika', city: 'Deli Serdang', initials: 'AD', quote: 'A great option if you want a premium second-hand suit that is still presentable, neat, and ready to wear.' },
    ];
  }

  return [
    { name: 'Bima', city: 'Medan', initials: 'BM', quote: 'Kondisi jasnya rapi, bersih, dan memang terasa premium. Rekomendasi ukurannya juga sangat membantu.' },
    { name: 'Rizky', city: 'Pekanbaru', initials: 'RZ', quote: 'Awalnya saya ragu beli jas second, tapi kualitas yang saya terima ternyata jauh di atas ekspektasi.' },
    { name: 'Samuel', city: 'Balige', initials: 'SM', quote: 'Barang yang dipilih terasa terseleksi, bukan asal ambil. Blazer yang saya beli masih sangat layak untuk acara formal.' },
    { name: 'Hendra', city: 'Tarutung', initials: 'HN', quote: 'Respons cepat, penjelasan produk jelas, dan proses pilih barang terasa dibantu sampai benar-benar cocok.' },
    { name: 'Yohan', city: 'Nias', initials: 'YH', quote: 'Blessing Store membantu saya dapat tampilan formal yang rapi tanpa harus keluar biaya terlalu besar.' },
    { name: 'Daniel', city: 'Binjai', initials: 'DN', quote: 'Bahannya masih nyaman, potongannya bersih, dan kelihatan kalau barangnya dipilih dengan teliti sebelum dijual.' },
    { name: 'Reza', city: 'Pematangsiantar', initials: 'RZ', quote: 'Yang saya suka adalah kejujuran soal kondisi barang dan rekomendasi model yang sesuai kebutuhan saya.' },
    { name: 'Fadli', city: 'Padangsidimpuan', initials: 'FD', quote: 'Kualitasnya di atas rata-rata untuk pakaian formal preloved. Dipakai ke acara pun tetap terasa meyakinkan.' },
    { name: 'Jonathan', city: 'Sibolga', initials: 'JN', quote: 'Foto produk cukup sesuai dengan barang aslinya, jadi saya lebih yakin waktu memutuskan untuk beli.' },
    { name: 'Andika', city: 'Deli Serdang', initials: 'AD', quote: 'Cocok buat yang cari jas second premium yang tetap presentable, rapi, dan siap dipakai tanpa banyak khawatir.' },
  ];
}
