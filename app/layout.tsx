import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context'
import './globals.css'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const cormorantGaramond = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Toko Jas Second Premium Medan | Blessing Store',
  description:
    'Blessing Store adalah toko jas second premium di Medan yang menyediakan jas, blazer, kemeja, dan outfit formal preloved berkualitas dengan kondisi terpilih, rapi, dan siap pakai.',
  generator: 'v0.app',
  keywords: [
    'toko jas second premium medan',
    'jas second medan',
    'blazer second premium medan',
    'jas preloved medan',
    'blessing store medan',
  ],
  icons: {
    icon: '/logo-bleazer.jpeg',
    shortcut: '/logo-bleazer.jpeg',
    apple: '/logo-bleazer.jpeg',
  },
  openGraph: {
    title: 'Toko Jas Second Premium Medan | Blessing Store',
    description:
      'Temukan jas second premium, blazer, dan outfit formal berkualitas di Blessing Store Medan.',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${inter.variable} ${cormorantGaramond.variable} font-sans antialiased bg-white text-foreground`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
