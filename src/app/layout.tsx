import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { BRAND } from '@/data/brand';
import { assetUrl } from '@/lib/paths';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import '@/styles/globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://construtoraprimelar.com.br'
  ),
  title: {
    default: `${BRAND.name} — Empreendimentos Residenciais em Belo Horizonte`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    'Construtora Prime Lar em Belo Horizonte – MG. Conheça o Edifício Maria Alice no Bairro União: apartamentos de 3 quartos com suíte e closet, áreas privativas e coberturas duplex.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: BRAND.name,
    title: `${BRAND.name} — Empreendimentos Residenciais em Belo Horizonte`,
    description:
      'Projetos modernos pensados para conforto, praticidade e qualidade de vida. Conheça o Edifício Maria Alice no Bairro União, BH.',
    images: [
      {
        url: assetUrl('/images/empreendimentos/edificio-maria-alice/fachada-noturna.webp'),
        width: 1537,
        height: 1023,
        alt: 'Edifício Maria Alice — Construtora Prime Lar',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo principal
        </a>
        <Header />
        <main id="conteudo-principal">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
