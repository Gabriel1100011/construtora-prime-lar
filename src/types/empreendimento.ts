export type EmpreendimentoStatus = 'lancamento' | 'em-obras' | 'pronto';

export interface ObraEtapa {
  nome: string;
  percentual: number;
}

export interface PlantaNivel {
  id: string;
  label: string;
  sublabel?: string;
  imagem: string;
  alt: string;
  dimensoes: { ambiente: string; medida: string }[];
}

export interface Tipologia {
  id: string;
  titulo: string;
  pavimento: string;
  metragem: string;
  resumo: string;
  destaques: string[];
  niveis: PlantaNivel[];
}

export interface GaleriaItem {
  src: string;
  alt: string;
  titulo: string;
  categoria: string;
}

export interface Empreendimento {
  slug: string;
  nome: string;
  tagline: string;
  descricaoCurta: string;
  descricaoLonga: string[];
  status: EmpreendimentoStatus;
  destaqueHome?: boolean;
  themeKey: string;
  endereco: {
    rua: string;
    bairro: string;
    cidade: string;
    estado: string;
    mapsQuery: string;
    vistaAereaImagem?: string;
    pontosProximos: { nome: string; categoria: string; detalhe: string }[];
  };
  resumoSpecs: { label: string; valor: string }[];
  diferenciais: { titulo: string; descricao: string; icone: string }[];
  tipologias: Tipologia[];
  obra?: {
    atualizadoEm: string;
    percentualGeral: number;
    observacao?: string;
    etapas: ObraEtapa[];
  };
  galeria: GaleriaItem[];
  imagens: {
    fachadaPrincipal: string;
    fachadaSecundaria: string;
    cardThumbnail: string;
  };
  avisoLegal: string;
}
