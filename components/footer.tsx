'use client';

import { useLanguage } from '@/lib/language-context';
import { siteContact } from '@/lib/site-contact';

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.27V2h-3.12v12.43a2.9 2.9 0 1 1-2-2.75V8.52a6.03 6.03 0 1 0 5.14 5.97V8.2a7.9 7.9 0 0 0 4.76 1.6V6.69Z" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4H16V5.5c-.2 0-.9-.1-1.8-.1-1.8 0-3.1 1.1-3.1 3.2v2.6H9v2.8h2.3v7h2.2Z" />
    </svg>
  );
}

function MailIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3 6.75A1.75 1.75 0 0 1 4.75 5h14.5A1.75 1.75 0 0 1 21 6.75v10.5A1.75 1.75 0 0 1 19.25 19H4.75A1.75 1.75 0 0 1 3 17.25V6.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m4.5 7.5 6.55 5.1a1.5 1.5 0 0 0 1.9 0L19.5 7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MapPinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 21s6-5.7 6-10.5A6 6 0 1 0 6 10.5C6 15.3 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20 11.8A8 8 0 0 1 8.37 18.9L4 20l1.14-4.2A8 8 0 1 1 20 11.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.9c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.6 1.5c.1.2.1.4 0 .6l-.5.8c.7 1.2 1.7 2.1 2.9 2.8l.8-.5c.2-.1.4-.1.6 0l1.4.6c.4.2.4.3.4.5v.5c0 .2 0 .4-.4.6-.4.2-1 .4-1.6.3-1-.2-2.3-.8-3.8-2.2-1.5-1.5-2.1-2.8-2.2-3.8-.1-.6.1-1.2.2-1.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="mt-20 bg-foreground text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid justify-items-center gap-12 text-center md:grid-cols-3">
          <div className="space-y-4">
            <h3 className="font-editorial text-4xl leading-none text-primary">BlesshingMore</h3>
            <p className="mx-auto max-w-sm text-base leading-8 text-white/75 md:mx-0">
              {t('footerTagline')}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-medium uppercase tracking-[0.28em] text-white/45">Media Sosial</h4>
            <div className="flex justify-center gap-6">
              <a
                href="https://www.tiktok.com/@reinhart.pasaribu?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="text-white/65 transition hover:text-white"
              >
                <TikTokIcon className="h-8 w-8" />
              </a>
              <a
                href="https://www.facebook.com/LesridaMore/#"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-white/65 transition hover:text-white"
              >
                <FacebookIcon className="h-8 w-8" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-medium uppercase tracking-[0.28em] text-white/45">{t('contact')}</h4>
            <div className="flex justify-center gap-6">
              <a
                href={`mailto:${siteContact.email}`}
                aria-label="Email"
                className="text-white/65 transition hover:text-white"
              >
                <MailIcon className="h-8 w-8" />
              </a>
              <a
                href={siteContact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Lokasi"
                className="text-white/65 transition hover:text-white"
              >
                <MapPinIcon className="h-8 w-8" />
              </a>
              <a
                href={`https://wa.me/${siteContact.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="text-white/65 transition hover:text-white"
              >
                <WhatsAppIcon className="h-8 w-8" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-white/50">
            © {currentYear} BlesshingMore. {t('allRightsReserved')}
          </p>
        </div>
      </div>
    </footer>
  );
}
