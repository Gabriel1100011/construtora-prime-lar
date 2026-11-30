import { assetUrl } from '@/lib/paths';

export const BRAND = {
  name: 'Construtora Prime Lar',
  shortName: 'Prime Lar',
  tagline: 'Projetos modernos pensados para conforto, praticidade e qualidade de vida em Belo Horizonte.',
  city: 'Belo Horizonte',
  state: 'MG',
  phoneDisplay: '(31) 98341-8566',
  phoneDigits: '5531983418566',
  email: 'construtoraprimelar@gmail.com',
  logoDark: assetUrl('/images/brand/logo-prime-lar.png'),
  logoLight: assetUrl('/images/brand/logo-prime-lar-light.png'),
  defaultLegalNotice:
    'Imagens meramente ilustrativas. Estas imagens são cuidadosamente criadas para oferecer uma perspectiva visual dos empreendimentos; é fundamental compreender que essas representações gráficas não são fotografias reais, e algumas variações podem ocorrer durante o desenvolvimento e construção dos projetos sob responsabilidade total da construtora.',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'A Construtora' },
  { href: '/empreendimentos', label: 'Empreendimentos' },
  { href: '/contato', label: 'Contato' },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.phoneDigits}?text=${encodeURIComponent(message)}`;
}
