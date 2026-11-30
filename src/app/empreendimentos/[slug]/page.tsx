import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Building2,
  Sun,
  Flame,
  Car,
  Sparkles,
  LayoutGrid,
  ChevronRight,
  Phone,
  Mail,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import {
  EMPREENDIMENTOS,
  STATUS_LABELS,
  getEmpreendimentoBySlug,
} from '@/data/empreendimentos';
import { FloorPlanExplorer } from '@/components/empreendimentos/FloorPlanExplorer';
import { ConstructionProgress } from '@/components/empreendimentos/ConstructionProgress';
import { ProjectGallery } from '@/components/empreendimentos/ProjectGallery';
import { LocationMap } from '@/components/empreendimentos/LocationMap';
import { LeadForm } from '@/components/forms/LeadForm';
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EMPREENDIMENTOS.map((emp) => ({ slug: emp.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const emp = getEmpreendimentoBySlug(slug);
  if (!emp) return { title: 'Empreendimento não encontrado' };

  return {
    title: `${emp.nome} — ${emp.endereco.bairro}, ${emp.endereco.cidade}`,
    description: emp.descricaoCurta,
    openGraph: {
      title: `${emp.nome} | ${BRAND.name}`,
      description: emp.descricaoCurta,
      images: [
        {
          url: emp.imagens.fachadaPrincipal,
          width: 1537,
          height: 1023,
          alt: `${emp.nome} — ${BRAND.name}`,
        },
      ],
    },
  };
}

function renderDiffIcon(key: string) {
  switch (key) {
    case 'building':
      return <Building2 size={20} strokeWidth={1.65} aria-hidden="true" />;
    case 'sun':
      return <Sun size={20} strokeWidth={1.65} aria-hidden="true" />;
    case 'flame':
      return <Flame size={20} strokeWidth={1.65} aria-hidden="true" />;
    case 'car':
      return <Car size={20} strokeWidth={1.65} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={20} strokeWidth={1.65} aria-hidden="true" />;
    default:
      return <LayoutGrid size={20} strokeWidth={1.65} aria-hidden="true" />;
  }
}

export default async function EmpreendimentoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const emp = getEmpreendimentoBySlug(slug);

  if (!emp) {
    notFound();
  }

  return (
    <div data-project-theme={emp.themeKey} className={styles.pageRoot}>
      {/* Hero Arquitetônico */}
      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <img
            src={emp.imagens.fachadaPrincipal}
            alt={`Fachada principal do ${emp.nome}`}
            className={styles.heroImg}
          />
          <div className={styles.heroScrim} />
        </div>

        <div className={`container ${styles.heroInner}`}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Início</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/empreendimentos">Empreendimentos</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{emp.nome}</span>
          </nav>

          <div className={styles.heroText}>
            <div className={styles.statusRow}>
              <span className={styles.statusTag}>{STATUS_LABELS[emp.status]}</span>
              <span className={styles.locationLabel}>
                {emp.endereco.bairro} • {emp.endereco.cidade}, {emp.endereco.estado}
              </span>
            </div>
            <h1 className={styles.heroTitle}>{emp.nome}</h1>
            <p className={styles.heroTagline}>{emp.tagline}</p>

            <div className={styles.heroActions}>
              <a href="#plantas" className="btn btn-accent">
                Explorar Plantas
              </a>
              <a href="#contato-empreendimento" className="btn btn-outline-inverse">
                Solicitar Informações
              </a>
            </div>
          </div>

          <dl className={styles.kpiBar}>
            {emp.resumoSpecs.map((spec) => (
              <div key={spec.label} className={styles.kpiItem}>
                <dt className={styles.kpiLabel}>{spec.label}</dt>
                <dd className={`${styles.kpiValue} tabular-nums`}>{spec.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Navegação Interna da Página */}
      <nav className={styles.subNav} aria-label="Seções do empreendimento">
        <div className={`container ${styles.subNavInner}`}>
          <a href="#conceito" className={styles.subNavLink}>
            Conceito & Diferenciais
          </a>
          <a href="#plantas" className={styles.subNavLink}>
            Tipologias & Plantas
          </a>
          {emp.obra && (
            <a href="#obra" className={styles.subNavLink}>
              Estágio da Obra
            </a>
          )}
          <a href="#galeria" className={styles.subNavLink}>
            Galeria de Ambientes
          </a>
          <a href="#localizacao" className={styles.subNavLink}>
            Localização
          </a>
          <a href="#contato-empreendimento" className={styles.subNavLink}>
            Contato
          </a>
        </div>
      </nav>

      {/* Conceito & Diferenciais */}
      <section id="conceito" className={`section ${styles.conceptSection}`}>
        <div className="container">
          <div className={styles.conceptGrid}>
            <div className={styles.conceptText}>
              <span className="eyebrow">O Empreendimento</span>
              <h2 className={styles.sectionHeading}>
                Arquitetura contemporânea pensada para o conforto diário
              </h2>
              {emp.descricaoLonga.map((paragrafo) => (
                <p key={paragrafo} className={styles.paragraph}>
                  {paragrafo}
                </p>
              ))}
            </div>

            <div className={styles.conceptMedia}>
              <img
                src={emp.imagens.fachadaSecundaria}
                alt={`Perspectiva frontal diurna do ${emp.nome}`}
                className={styles.conceptImage}
              />
            </div>
          </div>

          <div className={styles.diffBlock}>
            <h3 className={styles.diffHeading}>Diferenciais construtivos</h3>
            <div className={styles.diffGrid}>
              {emp.diferenciais.map((dif) => (
                <article key={dif.titulo} className={styles.diffCard}>
                  <div className={styles.diffIcon}>{renderDiffIcon(dif.icone)}</div>
                  <h4 className={styles.diffTitle}>{dif.titulo}</h4>
                  <p className={styles.diffDesc}>{dif.descricao}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tipologias & Plantas */}
      <section id="plantas" className={`section ${styles.warmSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="eyebrow">Plantas Inteligentes</span>
            <h2 className={styles.sectionHeading}>Tipologias & Plantas Humanizadas</h2>
            <p className={styles.sectionLead}>
              Explore as três configurações do {emp.nome} e clique em qualquer planta para visualizar
              as cotas e detalhes em tela cheia.
            </p>
          </div>

          <FloorPlanExplorer empreendimentoNome={emp.nome} tipologias={emp.tipologias} />
        </div>
      </section>

      {/* Estágio da Obra */}
      {emp.obra && (
        <section id="obra" className={`section ${styles.conceptSection}`}>
          <div className="container">
            <ConstructionProgress obra={emp.obra} empreendimentoNome={emp.nome} />
          </div>
        </section>
      )}

      {/* Galeria Curada */}
      <section id="galeria" className={`section ${styles.warmSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="eyebrow">Perspectivas Ilustradas</span>
            <h2 className={styles.sectionHeading}>Galeria de Ambientes</h2>
            <p className={styles.sectionLead}>
              Filtre por tipologia ou ambiente e abra as perspectivas em tela cheia para conhecer o
              padrão estético e as possibilidades de decoração.
            </p>
          </div>

          <ProjectGallery items={emp.galeria} />
        </div>
      </section>

      {/* Localização */}
      <section id="localizacao" className={`section ${styles.conceptSection}`}>
        <div className="container">
          <LocationMap empreendimentoNome={emp.nome} endereco={emp.endereco} />
        </div>
      </section>

      {/* Contato Contextual */}
      <section id="contato-empreendimento" className={`section ${styles.contactSection}`}>
        <div className="container">
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <span className={styles.eyebrowInverse}>Atendimento Exclusivo • {BRAND.name}</span>
              <h2 className={styles.contactTitle}>
                Receba informações detalhadas do {emp.nome}
              </h2>
              <p className={styles.contactDesc}>
                Nossa equipe comercial está disponível para apresentar unidades disponíveis, enviar
                o memorial descritivo e agendar uma visita ao {emp.endereco.bairro}.
              </p>

              <div className={styles.contactChannels}>
                <a
                  href={buildWhatsAppUrl(
                    `Olá! Gostaria de falar com um consultor sobre o ${emp.nome}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelLink}
                >
                  <Phone size={17} strokeWidth={1.75} aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                </a>
                <a href={`mailto:${BRAND.email}`} className={styles.channelLink}>
                  <Mail size={17} strokeWidth={1.75} aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
              </div>

              <p className={styles.legalNote}>{emp.avisoLegal}</p>
            </div>

            <div className={styles.formWrapper}>
              <LeadForm
                empreendimentoNome={emp.nome}
                tipologiaOptions={emp.tipologias.map((t) => t.titulo)}
                variant="dark"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
