import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { assetUrl } from '@/lib/paths';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'A Construtora',
  description:
    'Conheça a filosofia construtiva da Construtora Prime Lar: projetos modernos, plantas inteligentes, eficiência energética e padrão de acabamento em Belo Horizonte – MG.',
};

const PRINCIPLES = [
  {
    codigo: '01',
    titulo: 'Rigor Técnico e Acabamento',
    texto:
      'Atenção criteriosa da fundação aos detalhes finais: revestimentos contemporâneos, esquadrias bem dimensionadas, isolamento e soluções construtivas duráveis.',
  },
  {
    codigo: '02',
    titulo: 'Espaços Pensados para a Rotina',
    texto:
      'Plantas inteligentes que valorizam cada metro quadrado — integrando sala e cozinha, privilegiando suítes com closet e prevendo flexibilidade para home office.',
  },
  {
    codigo: '03',
    titulo: 'Sustentabilidade & Economia Real',
    texto:
      'Infraestrutura moderna com aquecimento solar e medição individualizada de gás, trazendo eficiência energética e previsibilidade no dia a dia condominial.',
  },
];

export default function SobrePage() {
  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <span className={styles.eyebrowInverse}>Institucional • {BRAND.name}</span>
          <h1 className={styles.title}>
            Construindo projetos modernos pensados para a qualidade de vida.
          </h1>
          <p className={styles.lead}>
            Atuando em Belo Horizonte – MG, a Construtora Prime Lar desenvolve empreendimentos
            residenciais que equilibram arquitetura contemporânea, funcionalidade de planta e
            localização estratégica.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyText}>
              <span className="eyebrow">Nossa Filosofia</span>
              <h2 className={styles.sectionTitle}>
                Cada detalhe existe para tornar o morar mais leve e funcional
              </h2>
              <p>
                Acreditamos que um bom empreendimento começa muito antes da obra: nasce na escolha
                de ruas tranquilas com acesso facilitado, continua no desenho cuidadoso de plantas
                que eliminam áreas desperdiçadas e se concretiza no acompanhamento técnico rigoroso
                de cada etapa construtiva.
              </p>
              <p>
                No <strong>Edifício Maria Alice</strong>, no Bairro União, essa visão se traduz em
                apartamentos de 3 quartos com suíte e closet, áreas privativas generosas, coberturas
                duplex com terraço gourmet, elevador, aquecedor solar e vagas de garagem grandes.
              </p>
              <div className={styles.storyActions}>
                <Link href="/empreendimentos/edificio-maria-alice" className="btn btn-primary">
                  <span>Ver o Edifício Maria Alice</span>
                  <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </Link>
                <Link href="/contato" className="btn btn-outline">
                  Falar com a equipe
                </Link>
              </div>
            </div>

            <div className={styles.diptych}>
              <img
                src={assetUrl('/images/empreendimentos/edificio-maria-alice/fachada-diurna.webp')}
                alt="Fachada contemporânea em madeira e concreto projetada pela Construtora Prime Lar"
                className={styles.diptychMain}
              />
              <img
                src={assetUrl('/images/empreendimentos/edificio-maria-alice/ambientes/cobertura-sala.webp')}
                alt="Detalhe de interiores modernos com marcenaria e iluminação indireta"
                className={styles.diptychSecondary}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.principlesSection}`}>
        <div className="container">
          <div className={styles.principlesHeader}>
            <span className="eyebrow">Compromisso Prime Lar</span>
            <h2 className={styles.sectionTitle}>Nossos pilares em cada empreendimento</h2>
          </div>

          <div className={styles.principlesGrid}>
            {PRINCIPLES.map((item) => (
              <article key={item.codigo} className={styles.principleCard}>
                <span className={`${styles.code} tabular-nums`}>{item.codigo}</span>
                <h3 className={styles.principleTitle}>{item.titulo}</h3>
                <p className={styles.principleText}>{item.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
