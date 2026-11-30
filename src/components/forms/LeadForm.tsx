'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import styles from './LeadForm.module.css';

interface LeadFormProps {
  empreendimentoNome?: string;
  tipologiaOptions?: string[];
  defaultTipologia?: string;
  variant?: 'light' | 'dark';
}

function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function LeadForm({
  empreendimentoNome,
  tipologiaOptions,
  defaultTipologia = '',
  variant = 'light',
}: LeadFormProps) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [interesse, setInteresse] = useState(
    defaultTipologia || (tipologiaOptions?.[0] ?? 'Informações sobre empreendimentos')
  );
  const [mensagem, setMensagem] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (nome.trim().length < 2) next.nome = 'Informe seu nome completo.';
    if (telefone.replace(/\D/g, '').length < 10) next.telefone = 'Informe um WhatsApp ou telefone com DDD.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Informe um e-mail válido.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildSummaryMessage = () => {
    const parts = [
      `Olá, Construtora Prime Lar! Meu nome é ${nome.trim()}.`,
      empreendimentoNome
        ? `Tenho interesse no ${empreendimentoNome} (${interesse}).`
        : `Assunto: ${interesse}.`,
      `Meu e-mail: ${email.trim()} | Telefone: ${telefone.trim()}.`,
    ];
    if (mensagem.trim()) {
      parts.push(`Mensagem: ${mensagem.trim()}`);
    }
    return parts.join(' ');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    let sent = false;
    if (endpoint) {
      try {
        const payload: Record<string, string> = {
          nome: nome.trim(),
          telefone: telefone.trim(),
          email: email.trim(),
          empreendimento: empreendimentoNome || 'Institucional Prime Lar',
          interesse,
          mensagem: mensagem.trim() || 'Solicitação de atendimento pelo site.',
          _subject: empreendimentoNome
            ? `Novo lead — ${empreendimentoNome} (${interesse})`
            : `Novo contato pelo site — ${BRAND.name}`,
        };
        if (web3Key) {
          payload.access_key = web3Key;
        }
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        sent = res.ok;
      } catch {
        sent = false;
      }
    }

    setEmailSent(sent);
    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    const waUrl = buildWhatsAppUrl(buildSummaryMessage());
    return (
      <div className={`${styles.confirmation} ${variant === 'dark' ? styles.dark : ''}`} role="status">
        <CheckCircle2 size={32} strokeWidth={1.6} className={styles.confirmIcon} aria-hidden="true" />
        <h3 className={styles.confirmTitle}>Solicitação preparada com sucesso</h3>
        <p className={styles.confirmText}>
          {emailSent
            ? `Recebemos seus dados em ${BRAND.email}. Para atendimento imediato com nossa equipe, você também pode continuar direto pelo WhatsApp.`
            : 'Seus dados foram validados. Clique abaixo para enviar sua solicitação diretamente para o WhatsApp da Construtora Prime Lar ou envie um e-mail.'}
        </p>
        <div className={styles.confirmActions}>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>Enviar agora no WhatsApp</span>
          </a>
          <button
            type="button"
            className={variant === 'dark' ? 'btn btn-outline-inverse' : 'btn btn-outline'}
            onClick={() => {
              setSubmitted(false);
              setNome('');
              setTelefone('');
              setEmail('');
              setMensagem('');
            }}
          >
            Enviar nova mensagem
          </button>
        </div>
      </div>
    );
  }

  const options = tipologiaOptions?.length
    ? [...tipologiaOptions, 'Ainda estou escolhendo']
    : [
        'Edifício Maria Alice — Bairro União',
        'Agendar visita com consultor',
        'Próximos lançamentos Prime Lar',
        'Atendimento institucional',
      ];

  return (
    <form
      onSubmit={handleSubmit}
      className={`${styles.form} ${variant === 'dark' ? styles.dark : ''}`}
      noValidate
    >
      <div className={styles.fieldGroup}>
        <label htmlFor="lead-nome" className={styles.label}>
          Nome completo *
        </label>
        <input
          id="lead-nome"
          name="nome"
          type="text"
          autoComplete="name"
          placeholder="Como prefere ser chamado"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            if (errors.nome) setErrors((prev) => ({ ...prev, nome: '' }));
          }}
          className={`${styles.input} ${errors.nome ? styles.inputError : ''}`}
          aria-invalid={Boolean(errors.nome)}
        />
        {errors.nome && <span className={styles.errorText}>{errors.nome}</span>}
      </div>

      <div className={styles.row}>
        <div className={styles.fieldGroup}>
          <label htmlFor="lead-telefone" className={styles.label}>
            WhatsApp / Telefone *
          </label>
          <input
            id="lead-telefone"
            name="telefone"
            type="tel"
            autoComplete="tel"
            placeholder="(31) 99999-9999"
            value={telefone}
            onChange={(e) => {
              setTelefone(formatBrazilPhone(e.target.value));
              if (errors.telefone) setErrors((prev) => ({ ...prev, telefone: '' }));
            }}
            className={`${styles.input} tabular-nums ${errors.telefone ? styles.inputError : ''}`}
            aria-invalid={Boolean(errors.telefone)}
          />
          {errors.telefone && <span className={styles.errorText}>{errors.telefone}</span>}
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="lead-email" className={styles.label}>
            E-mail *
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
            }}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className={styles.errorText}>{errors.email}</span>}
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="lead-interesse" className={styles.label}>
          {tipologiaOptions?.length ? 'Tipologia de interesse' : 'Assunto'}
        </label>
        <select
          id="lead-interesse"
          name="interesse"
          value={interesse}
          onChange={(e) => setInteresse(e.target.value)}
          className={styles.input}
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="lead-mensagem" className={styles.label}>
          Mensagem (opcional)
        </label>
        <textarea
          id="lead-mensagem"
          name="mensagem"
          rows={3}
          placeholder="Conte se prefere atendimento por WhatsApp, ligação ou agendamento de visita."
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          className={styles.textarea}
        />
      </div>

      <div className={styles.submitRow}>
        <button
          type="submit"
          disabled={submitting}
          className={`btn ${variant === 'dark' ? 'btn-accent' : 'btn-primary'} ${styles.submitBtn}`}
        >
          <Send size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>{submitting ? 'Enviando...' : 'Solicitar Atendimento'}</span>
        </button>

        <a
          href={buildWhatsAppUrl(
            empreendimentoNome
              ? `Olá! Gostaria de receber informações sobre o ${empreendimentoNome}.`
              : 'Olá! Gostaria de falar com a equipe da Construtora Prime Lar.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${variant === 'dark' ? 'btn-outline-inverse' : 'btn-outline'}`}
        >
          <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>Chamar no WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
