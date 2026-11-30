import type { Metadata } from 'next';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { LeadForm } from '@/components/forms/LeadForm';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Entre em contato com a Construtora Prime Lar em Belo Horizonte – MG pelo WhatsApp (31) 98341-8566, e-mail ou formulário online.',
};

export default function ContatoPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <span className={styles.eyebrowInverse}>Atendimento • {BRAND.name}</span>
          <h1 className={styles.title}>Fale com a nossa equipe</h1>
          <p className={styles.lead}>
            Tire dúvidas sobre o Edifício Maria Alice, solicite plantas detalhadas ou agende uma
            visita com a equipe da Construtora Prime Lar.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.channels}>
              <div className={styles.channelCard}>
                <span className={styles.channelLabel}>WhatsApp & Telefone</span>
                <a
                  href={buildWhatsAppUrl('Olá! Gostaria de atendimento da Construtora Prime Lar.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.channelValue} tabular-nums`}
                >
                  <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <p className={styles.channelNote}>
                  Atendimento direto para informações comerciais e agendamentos.
                </p>
                <a
                  href={buildWhatsAppUrl('Olá! Gostaria de falar com um consultor da Construtora Prime Lar.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
                >
                  <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>Iniciar conversa no WhatsApp</span>
                </a>
              </div>

              <div className={styles.channelCard}>
                <span className={styles.channelLabel}>E-mail Comercial</span>
                <a href={`mailto:${BRAND.email}`} className={styles.channelValue}>
                  <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
                <p className={styles.channelNote}>
                  Ideal para solicitações institucionais, parcerias ou envio de documentos.
                </p>
              </div>

              <div className={styles.channelCard}>
                <span className={styles.channelLabel}>Atuação & Obra em Destaque</span>
                <div className={styles.channelValueStatic}>
                  <MapPin size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {BRAND.city} – {BRAND.state}
                  </span>
                </div>
                <p className={styles.channelNote}>
                  Edifício Maria Alice: Rua Francisca Leão Corrêa, Bairro União, Belo Horizonte –
                  MG.
                </p>
              </div>
            </div>

            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Envie sua mensagem</h2>
              <p className={styles.formSub}>
                Preencha os campos abaixo para receber o retorno da Construtora Prime Lar.
              </p>
              <LeadForm variant="light" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
