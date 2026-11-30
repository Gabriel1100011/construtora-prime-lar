import type { Metadata } from 'next';
import { EMPREENDIMENTOS } from '@/data/empreendimentos';
import { EmpreendimentoCatalog } from '@/components/empreendimentos/EmpreendimentoCatalog';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Empreendimentos',
  description:
    'Explore o portfólio de empreendimentos residenciais da Construtora Prime Lar em Belo Horizonte – MG, com destaque para o Edifício Maria Alice no Bairro União.',
};

export default function EmpreendimentosPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <span className={styles.eyebrowInverse}>Portfólio • Construtora Prime Lar</span>
          <h1 className={styles.title}>Empreendimentos</h1>
          <p className={styles.lead}>
            Conheça os projetos assinados pela Construtora Prime Lar em Belo Horizonte. Filtre por
            estágio ou acesse a página completa de cada empreendimento para explorar plantas,
            galerias e evolução de obra.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <EmpreendimentoCatalog empreendimentos={EMPREENDIMENTOS} />
        </div>
      </section>
    </>
  );
}
