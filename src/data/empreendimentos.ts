import type { Empreendimento, EmpreendimentoStatus } from '@/types/empreendimento';
import { assetUrl } from '@/lib/paths';

export const STATUS_LABELS: Record<EmpreendimentoStatus, string> = {
  lancamento: 'Lançamento',
  'em-obras': 'Em Obras',
  pronto: 'Pronto para Morar',
};

/**
 * Catálogo oficial de empreendimentos da Construtora Prime Lar.
 *
 * COMO ADICIONAR NOVOS EMPREENDIMENTOS (entregues, em obras ou lançamentos):
 * Basta adicionar um novo objeto seguindo a interface `Empreendimento` neste array.
 * A rota `/empreendimentos/[slug]`, os filtros de status em `/empreendimentos`
 * e a geração estática (SSG) serão atualizados automaticamente no próximo build.
 */
const RAW_EMPREENDIMENTOS: Empreendimento[] = [
  {
    slug: 'edificio-maria-alice',
    nome: 'Edifício Maria Alice',
    tagline: 'Um projeto moderno para quem busca conforto, praticidade e qualidade de vida.',
    descricaoCurta:
      'Apartamentos de 3 quartos com suíte e closet, áreas privativas amplas e coberturas duplex com espaço gourmet no coração do Bairro União.',
    descricaoLonga: [
      'Projetado com arquitetura contemporânea que combina textura de concreto claro, revestimento amadeirado, detalhes em pedra escura e iluminação indireta, o Edifício Maria Alice traduz equilíbrio entre sofisticação e bem-estar no dia a dia.',
      'Todas as unidades contam com plantas inteligentes de 3 quartos — incluindo suíte com closet dedicado e terceiro quarto versátil para escritório — além de infraestrutura completa com elevador, aquecedor solar, medição individual interna de gás e vagas de garagem grandes.',
    ],
    status: 'em-obras',
    destaqueHome: true,
    themeKey: 'edificio-maria-alice',
    endereco: {
      rua: 'Rua Francisca Leão Corrêa',
      bairro: 'Bairro União',
      cidade: 'Belo Horizonte',
      estado: 'MG',
      mapsQuery: 'Rua Francisca Leão Corrêa, Bairro União, Belo Horizonte - MG',
      vistaAereaImagem: '/images/empreendimentos/edificio-maria-alice/localizacao-aerea.webp',
      pontosProximos: [
        {
          nome: 'Parque da Matinha',
          categoria: 'Área Verde',
          detalhe: 'Respiro natural e vegetação preservada nas imediações do empreendimento.',
        },
        {
          nome: 'Av. José Cândido da Silveira & Parque Linear',
          categoria: 'Mobilidade & Lazer',
          detalhe: 'Acesso rápido a corredores viários de BH e pista de caminhada.',
        },
        {
          nome: 'Padaria Comodoro & Comércio Local',
          categoria: 'Conveniência',
          detalhe: 'Serviços essenciais e padaria tradicional a poucos passos de casa.',
        },
        {
          nome: 'EPAMIG & Instituições da Região',
          categoria: 'Referência Urbana',
          detalhe: 'Vizinhança consolidada, tranquila e predominantemente residencial.',
        },
      ],
    },
    resumoSpecs: [
      { label: 'Apartamentos', valor: '72,83 a 75,97 m²' },
      { label: 'Áreas Privativas', valor: '25,71 a 53,98 m²' },
      { label: 'Coberturas', valor: '66,99 a 68,57 m²' },
      { label: 'Configuração', valor: '3 Quartos • Suíte c/ Closet' },
    ],
    diferenciais: [
      {
        titulo: 'Elevador',
        descricao: 'Acessibilidade e conforto no deslocamento entre os pavimentos residenciais e a garagem.',
        icone: 'building',
      },
      {
        titulo: 'Aquecedor Solar',
        descricao: 'Sistema voltado à eficiência energética, economia mensal e sustentabilidade.',
        icone: 'sun',
      },
      {
        titulo: 'Gás com Medidor Individual Interno',
        descricao: 'Controle transparente de consumo e mais praticidade na gestão do condomínio.',
        icone: 'flame',
      },
      {
        titulo: 'Vagas de Garagem Grandes',
        descricao: 'Dimensões pensadas para facilitar manobras e acomodar veículos maiores com tranquilidade.',
        icone: 'car',
      },
      {
        titulo: 'Suíte com Closet em Todas as Unidades',
        descricao: 'Planta inteligente que integra quarto principal, closet independente e banho suíte.',
        icone: 'sparkles',
      },
      {
        titulo: '3º Quarto Versátil (Home Office)',
        descricao: 'Ambiente planejado para funcionar com conforto como dormitório ou escritório privativo.',
        icone: 'layout',
      },
    ],
    tipologias: [
      {
        id: 'area-privativa',
        titulo: 'Área Privativa',
        pavimento: '1º Pavimento — Unidades 101 e 102',
        metragem: '72,83 a 75,97 m² internos + 25,71 a 53,98 m² privativos',
        resumo:
          'Conforto de casa com a segurança de apartamento. Duas opções exclusivas de área externa privativa equipadas com lavabo independente e espaço ideal para área gourmet, lounge e hidromassagem.',
        destaques: [
          '3 quartos, sendo 1 suíte com closet independente',
          'Área externa privativa com lavabo exclusivo (Unidades 101 e 102)',
          'Unidade 102 em formato L (11,70 m × 14,43 m) com potencial para deck e spa',
          'Unidade 101 linear (12,07 m × 2,40 m) ideal para espaço gourmet e jardim vertical',
          'Sala de estar e jantar integrada à cozinha e área de serviço',
        ],
        niveis: [
          {
            id: 'privativa-1pav',
            label: 'Planta 1º Pavimento — Unidades 101 e 102',
            sublabel: 'Visão completa do pavimento com áreas privativas e lavabos externos',
            imagem: '/images/empreendimentos/edificio-maria-alice/plantas/planta-privativa-1pav.webp',
            alt: 'Planta humanizada do 1º pavimento com áreas privativas das unidades 101 e 102 do Edifício Maria Alice',
            dimensoes: [
              { ambiente: 'Sala de Estar e Jantar', medida: '4,05 × 3,65 m' },
              { ambiente: 'Cozinha e Serviço', medida: '3,10 × 3,55 m' },
              { ambiente: 'Quarto Suíte + Closet', medida: '2,70 × 5,15 m' },
              { ambiente: 'Banho Suíte', medida: '2,70 × 1,20 m' },
              { ambiente: 'Quarto 01', medida: '3,10 × 2,60 m' },
              { ambiente: 'Quarto 02 / Escritório', medida: '2,70 × 2,70 m' },
              { ambiente: 'Banho Social', medida: '1,20 × 2,70 m' },
              { ambiente: 'Área Privativa Ap. 102 / Ap. 101', medida: '25,71 a 53,98 m²' },
            ],
          },
        ],
      },
      {
        id: 'apartamento-tipo',
        titulo: 'Apartamento Tipo',
        pavimento: '2º Pavimento',
        metragem: '72,83 a 75,97 m²',
        resumo:
          'Planta inteligente de 3 quartos com circulação otimizada, separação clara entre área social e íntima, suíte com closet exclusivo e cozinha integrada à sala de estar e jantar.',
        destaques: [
          '3 quartos, sendo 1 suíte com closet independente',
          'Sala ampla para 2 ambientes (4,05 × 3,65 m) com bancada de integração',
          'Cozinha funcional integrada à área de serviço com ventilação natural',
          'Quarto 02 com proporção quadrada (2,70 × 2,70 m) perfeita para escritório ou dormitório',
          'Banho social e banho suíte com excelente aproveitamento de bancada',
        ],
        niveis: [
          {
            id: 'tipo-2pav',
            label: 'Planta 2º Pavimento — Apartamento Tipo',
            sublabel: 'Distribuição inteligente de 3 quartos com suíte e closet',
            imagem: '/images/empreendimentos/edificio-maria-alice/plantas/planta-tipo-2pav.webp',
            alt: 'Planta humanizada do apartamento tipo do 2º pavimento do Edifício Maria Alice',
            dimensoes: [
              { ambiente: 'Sala de Estar e Jantar', medida: '4,05 × 3,65 m' },
              { ambiente: 'Cozinha e Serviço', medida: '3,10 × 2,95 m' },
              { ambiente: 'Quarto Suíte + Closet', medida: '2,70 × 5,15 m' },
              { ambiente: 'Banho Suíte', medida: '2,70 × 1,20 m' },
              { ambiente: 'Quarto 01', medida: '3,10 × 2,60 m' },
              { ambiente: 'Quarto 02 / Escritório', medida: '2,70 × 2,70 m' },
              { ambiente: 'Banho Social', medida: '1,20 × 2,70 m' },
            ],
          },
        ],
      },
      {
        id: 'cobertura-duplex',
        titulo: 'Cobertura Duplex',
        pavimento: '3º e 4º Pavimentos — Ex. Unidade 302',
        metragem: '72,83 a 75,97 m² + 66,99 a 68,57 m² de cobertura',
        resumo:
          'Dois pavimentos pensados para viver e receber com amplitude. O 1º nível concentra toda a área íntima e cozinha, enquanto o 2º nível entrega sala de estar adicional, lavanderia independente, banho social e amplo terraço gourmet com espaço para spa.',
        destaques: [
          'Nível 01 completo com 3 quartos (suíte com closet), sala e cozinha com escada integrada',
          'Nível 02 com segunda sala de estar (4,25 × 3,40 m) e banho social completo',
          'Área externa gourmet de 6,50 × 4,70 m com guarda-corpo em vidro e previsão para spa/hidro',
          'Lavanderia dedicada e reservada no pavimento superior (1,65 × 2,45 m)',
          'Integração total entre sala da cobertura, churrasqueira e deck externo',
        ],
        niveis: [
          {
            id: 'cobertura-n1',
            label: 'Nível 01 — 3º Pavimento',
            sublabel: 'Área íntima (3 quartos + suíte c/ closet), sala e cozinha com escada interna',
            imagem: '/images/empreendimentos/edificio-maria-alice/plantas/planta-cobertura-nivel1.webp',
            alt: 'Planta humanizada da cobertura nível 01 (3º pavimento, Ap. 302) do Edifício Maria Alice',
            dimensoes: [
              { ambiente: 'Sala de Estar e Jantar', medida: '4,05 × 3,65 m' },
              { ambiente: 'Cozinha e Serviço', medida: '3,10 × 2,95 m' },
              { ambiente: 'Quarto Suíte + Closet', medida: '2,70 × 5,15 m' },
              { ambiente: 'Banho Suíte', medida: '2,70 × 1,20 m' },
              { ambiente: 'Quarto 01', medida: '3,10 × 2,60 m' },
              { ambiente: 'Quarto 02 / Escritório', medida: '2,70 × 2,70 m' },
              { ambiente: 'Banho Social', medida: '1,20 × 2,70 m' },
            ],
          },
          {
            id: 'cobertura-n2',
            label: 'Nível 02 — 4º Pavimento',
            sublabel: 'Sala de cobertura, lavanderia dedicada, banho social e terraço gourmet com spa',
            imagem: '/images/empreendimentos/edificio-maria-alice/plantas/planta-cobertura-nivel2.webp',
            alt: 'Planta humanizada da cobertura nível 02 (4º pavimento, Ap. 302) do Edifício Maria Alice',
            dimensoes: [
              { ambiente: 'Sala da Cobertura', medida: '4,255 × 3,40 m' },
              { ambiente: 'Área Externa Cobertura', medida: '6,50 × 4,70 m' },
              { ambiente: 'Área de Serviço Superior', medida: '1,655 × 2,45 m' },
              { ambiente: 'Banho Social Superior', medida: '1,20 × 2,45 m' },
              { ambiente: 'Bancada Gourmet Externa', medida: '1,20 m de profundidade' },
            ],
          },
        ],
      },
    ],
    // TODO: Atualizar os percentuais abaixo conforme a medição real mais recente da obra.
    obra: {
      atualizadoEm: 'Atualizado pela engenharia Prime Lar',
      percentualGeral: 45,
      observacao: 'Percentuais referenciais editáveis em src/data/empreendimentos.ts conforme avanço mensal.',
      etapas: [
        { nome: 'Fundação', percentual: 100 },
        { nome: 'Estrutura', percentual: 75 },
        { nome: 'Alvenaria', percentual: 40 },
        { nome: 'Instalações', percentual: 15 },
        { nome: 'Acabamento', percentual: 0 },
      ],
    },
    galeria: [
      {
        src: '/images/empreendimentos/edificio-maria-alice/fachada-noturna.webp',
        alt: 'Perspectiva noturna da fachada do Edifício Maria Alice com iluminação indireta em LED',
        titulo: 'Fachada Noturna',
        categoria: 'Fachada',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/fachada-diurna.webp',
        alt: 'Perspectiva frontal diurna do Edifício Maria Alice destacando madeira e concreto',
        titulo: 'Fachada Frontal Diurna',
        categoria: 'Fachada',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/suite.webp',
        alt: 'Perspectiva da suíte principal com painel amadeirado ripado e iluminação embutida',
        titulo: 'Suíte Principal',
        categoria: 'Área Íntima',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/closet-suite.webp',
        alt: 'Closet integrado à suíte com marcenaria planejada e espelho iluminado',
        titulo: 'Closet da Suíte',
        categoria: 'Área Íntima',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/banho-suite.webp',
        alt: 'Banho da suíte com revestimento marmorizado, box em vidro e metais pretos',
        titulo: 'Banho da Suíte',
        categoria: 'Área Íntima',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/quarto-01.webp',
        alt: 'Perspectiva do Quarto 01 decorado com duas camas de solteiro e bancada de estudos',
        titulo: 'Quarto 01',
        categoria: 'Área Íntima',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/escritorio-quarto-02.webp',
        alt: 'Perspectiva do terceiro quarto ambientado como escritório privativo para dois postos',
        titulo: 'Escritório (Quarto 02)',
        categoria: 'Área Íntima',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/privativa-sala.webp',
        alt: 'Sala de estar e jantar do apartamento com área privativa integrada à bancada',
        titulo: 'Sala de Estar e Jantar — Privativa',
        categoria: 'Área Privativa',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/privativa-cozinha.webp',
        alt: 'Cozinha planejada do apartamento com área privativa e revestimento marmorizado',
        titulo: 'Cozinha — Privativa',
        categoria: 'Área Privativa',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/privativa-lavanderia.webp',
        alt: 'Área de serviço integrada à cozinha do apartamento com área privativa',
        titulo: 'Cozinha e Lavanderia — Privativa',
        categoria: 'Área Privativa',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/privativa-ap102-gourmet.webp',
        alt: 'Espaço gourmet coberto da área privativa do apartamento 102 com bancada e mesa',
        titulo: 'Área Privativa Ap. 102 — Gourmet',
        categoria: 'Área Privativa',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/privativa-ap102-lounge-spa.webp',
        alt: 'Área externa da unidade 102 com pergolado, lounge de convivência e spa em deck',
        titulo: 'Área Privativa Ap. 102 — Lounge e Spa',
        categoria: 'Área Privativa',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/privativa-ap101-gourmet.webp',
        alt: 'Área privativa da unidade 101 com bancada gourmet, adega e jardim vertical',
        titulo: 'Área Privativa Ap. 101 — Gourmet',
        categoria: 'Área Privativa',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/tipo-sala.webp',
        alt: 'Sala de estar e jantar do apartamento tipo com iluminação embutida e canto alemão',
        titulo: 'Sala de Estar e Jantar — Tipo',
        categoria: 'Apartamento Tipo',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/tipo-cozinha-bar.webp',
        alt: 'Cozinha do apartamento tipo com bancada americana e cristaleira/bar iluminada',
        titulo: 'Cozinha e Bar — Tipo',
        categoria: 'Apartamento Tipo',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/tipo-cozinha-lavanderia.webp',
        alt: 'Cozinha e lavanderia do apartamento tipo com divisória em vidro e ventilação natural',
        titulo: 'Cozinha e Lavanderia — Tipo',
        categoria: 'Apartamento Tipo',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/cobertura-cozinha-01.webp',
        alt: 'Cozinha do nível 01 da cobertura ao lado da escada de acesso ao pavimento superior',
        titulo: 'Cozinha Cobertura — Nível 01',
        categoria: 'Cobertura',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/cobertura-cozinha-02.webp',
        alt: 'Vista da bancada e nichos iluminados da cozinha da cobertura nível 01',
        titulo: 'Cozinha e Acesso Superior — Nível 01',
        categoria: 'Cobertura',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/cobertura-sala.webp',
        alt: 'Sala íntima no nível superior da cobertura com painel ripado e espelho orgânico',
        titulo: 'Sala da Cobertura — Nível 02',
        categoria: 'Cobertura',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/cobertura-lavanderia.webp',
        alt: 'Lavanderia independente no nível superior da cobertura',
        titulo: 'Lavanderia da Cobertura',
        categoria: 'Cobertura',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/cobertura-gourmet-interna.webp',
        alt: 'Área gourmet da cobertura integrada à sala superior por esquadrias de vidro',
        titulo: 'Cobertura Gourmet — Integração',
        categoria: 'Cobertura',
      },
      {
        src: '/images/empreendimentos/edificio-maria-alice/ambientes/cobertura-gourmet-spa.webp',
        alt: 'Terraço da cobertura gourmet com churrasqueira, bancada, mesa externa e spa em deck de madeira',
        titulo: 'Cobertura Gourmet e Spa',
        categoria: 'Cobertura',
      },
    ],
    imagens: {
      fachadaPrincipal: '/images/empreendimentos/edificio-maria-alice/fachada-noturna.webp',
      fachadaSecundaria: '/images/empreendimentos/edificio-maria-alice/fachada-diurna.webp',
      cardThumbnail: '/images/empreendimentos/edificio-maria-alice/fachada-noturna.webp',
    },
    avisoLegal:
      'Imagens meramente ilustrativas. Estas imagens são cuidadosamente criadas para oferecer uma perspectiva visual do empreendimento, é fundamental compreender que essas representações gráficas não são fotografias reais, e algumas variações podem ocorrer durante o desenvolvimento e construção do projeto sob responsabilidade total da construtora.',
  },
];

function resolveEmpreendimentoAssets(item: Empreendimento): Empreendimento {
  return {
    ...item,
    endereco: {
      ...item.endereco,
      vistaAereaImagem: item.endereco.vistaAereaImagem
        ? assetUrl(item.endereco.vistaAereaImagem)
        : undefined,
    },
    tipologias: item.tipologias.map((t) => ({
      ...t,
      niveis: t.niveis.map((n) => ({
        ...n,
        imagem: assetUrl(n.imagem),
      })),
    })),
    galeria: item.galeria.map((g) => ({
      ...g,
      src: assetUrl(g.src),
    })),
    imagens: {
      fachadaPrincipal: assetUrl(item.imagens.fachadaPrincipal),
      fachadaSecundaria: assetUrl(item.imagens.fachadaSecundaria),
      cardThumbnail: assetUrl(item.imagens.cardThumbnail),
    },
  };
}

export const EMPREENDIMENTOS: Empreendimento[] = RAW_EMPREENDIMENTOS.map(
  resolveEmpreendimentoAssets
);

export function getEmpreendimentoBySlug(slug: string): Empreendimento | undefined {
  return EMPREENDIMENTOS.find((item) => item.slug === slug);
}
