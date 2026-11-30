import Link from 'next/link';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { EMPREENDIMENTOS, STATUS_LABELS } from '@/data/empreendimentos';
import { assetUrl } from '@/lib/paths';
import { EmpreendimentoCard } from '@/components/empreendimentos/EmpreendimentoCard';
import { LeadForm } from '@/components/forms/LeadForm';
import styles from './page.module.css';

const PILLARS = [
  {
    numero: '01',
    titulo: 'Plantas Inteligentes',
    descricao:
      'Ambientes bem resolvidos, circulação eficiente e suíte com closet pensados para acompanhar a rotina real das famílias.',
  },
  {
    numero: '02',
    titulo: 'Eficiência & Conforto',
    descricao:
      'Soluções construtivas que agregam valor todos os dias: elevador, aquecedor solar, medição individual de gás e vagas amplas.',
  },
  {
    numero: '03',
    titulo: 'Arquitetura Contemporânea',
    descricao:
      'Fachadas autorais com combinação equilibrada de madeira, concreto aparente, esquadrias pretas e iluminação arquitetônica.',
  },
  {
    numero: '04',
    titulo: 'Localização em Belo Horizonte',
    descricao:
      'Terrenos selecionados em bairros residenciais consolidados, próximos a parques, vias de acesso e comércio essencial.',
  },
];

export default function HomePage() {
  const destaque = EMPREENDIMENTOS.find((e) => e.destaqueHome) ?? EMPREENDIMENTOS[0];

  return (
    <>
      {/* Hero Institucional com Destaque Edifício Maria Alice */}
      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <img
            src={destaque.imagens.fachadaPrincipal}
            alt={`Fachada do ${destaque.nome} — ${BRAND.name}`}
            className={styles.heroImage}
          />
          <div className={styles.heroScrim} />
        </div>

        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <span className={styles.heroEyebrow}>
              {BRAND.name} • {BRAND.city}, {BRAND.state}
            </span>
            <h1 className={styles.heroTitle}>
              Arquitetura moderna para viver com conforto e praticidade.
            </h1>
            <p className={styles.heroSubtitle}>
              Empreendimentos residenciais projetados nos mínimos detalhes. Conheça o{' '}
              <strong>{destaque.nome}</strong>, nosso destaque {STATUS_LABELS[destaque.status].toLowerCase()} no{' '}
              {destaque.endereco.bairro}.
            </p>
            <div className={styles.heroActions}>
              <Link
                href={`/empreendimentos/${destaque.slug}`}
                className={`btn ${styles.heroPrimaryBtn}`}
              >
                <span>Conhecer o {destaque.nome}</span>
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <Link href="/empreendimentos" className="btn btn-outline-inverse">
                Ver Empreendimentos
              </Link>
            </div>
          </div>

          <div className={styles.heroCard}>
            <div className={styles.heroCardTop}>
              <span className={styles.heroCardStatus}>{STATUS_LABELS[destaque.status]}</span>
              <span className={styles.heroCardLoc}>
                <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
                {destaque.endereco.bairro}, BH
              </span>
            </div>
            <p className={styles.heroCardName}>{destaque.nome}</p>
            <dl className={styles.heroCardSpecs}>
              {destaque.resumoSpecs.map((spec) => (
                <div key={spec.label} className={styles.heroCardSpecRow}>
                  <dt>{spec.label}</dt>
                  <dd className="tabular-nums">{spec.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Empreendimento em Destaque */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="eyebrow">Empreendimento em Destaque</span>
              <h2 className={styles.sectionTitle}>Projetos que elevam o padrão de morar</h2>
            </div>
            <Link href="/empreendimentos" className={styles.textLink}>
              <span>Ver portfólio completo</span>
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>

          <EmpreendimentoCard empreendimento={destaque} featured />

          {/* Amostra visual de interiores do destaque */}
          <div className={styles.previewStrip}>
            <figure className={styles.previewTile}>
              <img
                src={assetUrl('/images/empreendimentos/edificio-maria-alice/ambientes/suite.webp')}
                alt="Suíte principal com painel amadeirado do Edifício Maria Alice"
                loading="lazy"
              />
              <figcaption>Suíte com Closet</figcaption>
            </figure>
            <figure className={styles.previewTile}>
              <img
                src={assetUrl('/images/empreendimentos/edificio-maria-alice/ambientes/privativa-ap102-lounge-spa.webp')}
                alt="Área privativa com lounge e spa do Edifício Maria Alice"
                loading="lazy"
              />
              <figcaption>Áreas Privativas até 53,98 m²</figcaption>
            </figure>
            <figure className={styles.previewTile}>
              <img
                src={assetUrl('/images/empreendimentos/edificio-maria-alice/ambientes/cobertura-gourmet-spa.webp')}
                alt="Terraço gourmet com churrasqueira e spa da cobertura do Edifício Maria Alice"
                loading="lazy"
              />
              <figcaption>Coberturas Duplex Gourmet</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Pilares da Construtora Prime Lar */}
      <section className={`section ${styles.pillarsSection}`}>
        <div className="container">
          <div className={styles.pillarsHeader}>
            <span className="eyebrow">A Construtora Prime Lar</span>
            <h2 className={styles.sectionTitle}>
              Engenharia comprometida com durabilidade, estética e bem-estar
            </h2>
            <p className={styles.pillarsIntro}>
              Cada empreendimento nasce da combinação entre funcionalidade de planta, escolha
              criteriosa de materiais e atenção genuína à experiência de quem vai morar.
            </p>
          </div>

          <div className={styles.pillarsGrid}>
            {PILLARS.map((pillar) => (
              <article key={pillar.numero} className={styles.pillarCard}>
                <span className={`${styles.pillarNumber} tabular-nums`}>{pillar.numero}</span>
                <h3 className={styles.pillarTitle}>{pillar.titulo}</h3>
                <p className={styles.pillarDesc}>{pillar.descricao}</p>
              </article>
            ))}
          </div>

          <div className={styles.pillarsFooter}>
            <Link href="/sobre" className="btn btn-outline">
              <span>Conhecer a Construtora Prime Lar</span>
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Seção de Contato Institucional */}
      <section className={`section ${styles.contactSection}`}>
        <div className="container">
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <span className={styles.eyebrowInverse}>Atendimento Direto</span>
              <h2 className={styles.contactTitle}>
                Converse com a equipe da Construtora Prime Lar
              </h2>
              <p className={styles.contactDesc}>
                Solicite plantas detalhadas, condições de aquisição ou agende uma conversa com
                nossos consultores sobre o Edifício Maria Alice e os próximos lançamentos em Belo
                Horizonte.
              </p>

              <div className={styles.directLinks}>
                <a
                  href={buildWhatsAppUrl('Olá! Gostaria de falar com a Construtora Prime Lar.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directLink}
                >
                  <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                </a>
                <a href={`mailto:${BRAND.email}`} className={styles.directLink}>
                  <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
              </div>
            </div>

            <div className={styles.contactFormBox}>
              <LeadForm variant="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
