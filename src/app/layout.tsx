import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/site';
import Script from 'next/script';
import { LeadTracker } from '@/components/LeadTracker';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: true,
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
  weight: ['600', '700'],
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Assistência Técnica de TVs em Manaus`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    'assistência técnica de TV em Manaus',
    'conserto de TV Manaus',
    'reparo Smart TV Manaus',
    'troca de display TV',
    'ITV Centro Técnico',
    'conserto TV Samsung Manaus',
    'conserto TV LG Manaus',
  ],
  authors: [{ name: 'ITV Centro Técnico' }],
  openGraph: {
    title: `${site.name} — Assistência Técnica de TVs em Manaus`,
    description: site.description,
    locale: 'pt_BR',
    type: 'website',
    siteName: site.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/tecnico-768w.avif"
          type="image/avif"
          imageSrcSet="/images/tecnico-480w.avif 480w, /images/tecnico-768w.avif 768w, /images/tecnico-1200w.avif 1200w"
          imageSizes="(min-width: 1024px) 480px, 100vw"
          fetchPriority="high"
        />
      </head>
      <body>
        {children}
        <LeadTracker />
        {/* Gyrehub — atribuição de origem do lead (pixel do link tl1xch) */}
        <Script
          id="gyrehub-pixel"
          strategy="afterInteractive"
          src="https://gyrehub.com.br/pixel.js?id=9157932e-6db1-4cd2-aa90-49f7bf5ac625&link=tl1xch"
        />
        {/* Destaque-se CRM — origem do lead. Captura sozinho todo link wa.me e
            acrescenta um código [g...] ao fim da mensagem; número e texto abaixo
            só valem para botão com data-whatsapp que não seja link do WhatsApp. */}
        <Script
          id="destaquese-crm"
          strategy="afterInteractive"
          src="https://api2.destaqueseagora.com.br/landing/clique.js"
          data-chave="3ee282ec839e7b46d548a2a9b9084b93"
          data-numero={site.phones.primary}
          data-texto="Olá! Vim pelo site e quero um orçamento para minha TV."
        />
      </body>
    </html>
  );
}
