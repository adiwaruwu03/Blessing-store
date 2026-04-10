'use client';

import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import { FloatingWhatsAppButton } from '@/components/whatsapp-button';
import { useLanguage } from '@/lib/language-context';
import { siteContact } from '@/lib/site-contact';

export default function ContactPage() {
  const { t } = useLanguage();
  const whatsappBaseUrl = `https://wa.me/${siteContact.whatsappNumber}`;

  const contactCards = [
    {
      icon: Mail,
      title: t('email'),
      description: t('emailContactDesc'),
      value: siteContact.email,
      href: `mailto:${siteContact.email}`,
      linkLabel: siteContact.email,
    },
    {
      icon: MapPin,
      title: t('location'),
      description: t('locationDesc'),
      value: 'Google Maps',
      href: siteContact.mapsUrl,
      linkLabel: 'Buka lokasi toko',
      external: true,
    },
  ];

  const buildWhatsAppUrl = (message: string) =>
    `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[linear-gradient(180deg,#fffdf9_0%,#f7efe3_100%)]">
        <div className="border-b border-[#ead8bd] bg-[linear-gradient(180deg,#fffaf3_0%,#f8efe3_100%)]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
            <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
              <div className="space-y-6">
                <div className="inline-flex items-center rounded-full border border-[#d9bf93] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#b38747] shadow-sm">
                  Blessing Store Contact
                </div>
                <div className="space-y-4">
                  <h1 className="font-editorial max-w-4xl text-5xl font-medium leading-[0.96] text-[#2c241d] text-balance md:text-6xl">
                    {t('getInTouch')}
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-[#746554]">
                    {t('contactHeaderSubtitle')} Kami siap bantu soal ukuran, ketersediaan produk, sampai rekomendasi jas second premium yang paling cocok untuk kebutuhan Anda.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {contactCards.map((card) => (
                    <a
                      key={card.title}
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      className="group rounded-[1.8rem] border border-[#ead8bd] bg-white/92 p-6 shadow-[0_18px_50px_rgba(101,73,35,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(101,73,35,0.1)]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f7efe2] text-[#b38747]">
                          <card.icon className="h-5 w-5" />
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-[#c4a172] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <h2 className="mt-5 text-xl font-semibold text-[#2c241d]">{card.title}</h2>
                      <p className="mt-2 text-sm leading-7 text-[#7a6857]">{card.description}</p>
                      <p className="mt-4 text-sm font-medium text-[#b38747]">{card.linkLabel}</p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-[#d9bf93] bg-[linear-gradient(180deg,#2f241f_0%,#241b17_100%)] p-7 text-white shadow-[0_28px_80px_rgba(47,36,31,0.18)] md:p-8">
                <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#e9cfaa]">
                  WhatsApp Priority
                </div>
                <h2 className="font-editorial mt-5 text-4xl font-medium leading-tight text-balance md:text-5xl">
                  Respon paling cepat lewat WhatsApp
                </h2>
                <p className="mt-4 text-base leading-8 text-white/74">
                  Jika Anda ingin tanya stok, ukuran, atau langsung konsultasi produk, kami sarankan mulai dari WhatsApp agar prosesnya lebih cepat dan praktis.
                </p>

                <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8c995] text-[#2f241f]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.18em] text-white/45">WhatsApp</p>
                      <p className="mt-2 text-2xl font-semibold text-white">{siteContact.whatsappDisplay}</p>
                      <p className="mt-2 text-sm leading-7 text-white/68">{t('whatsappContactDesc')}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(t('whatsappDefaultMessage'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e8c995] px-6 py-4 text-sm font-semibold text-[#2f241f] transition hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('order')}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="rounded-[2rem] border border-[#ead8bd] bg-white/92 px-6 py-5 text-center shadow-[0_20px_60px_rgba(101,73,35,0.06)]">
            <p className="text-sm leading-7 text-[#7a6857]">
              {t('contactIntro')}
              <span className="mx-2 text-[#d1b28b]">•</span>
              Respon tercepat tersedia melalui WhatsApp.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
