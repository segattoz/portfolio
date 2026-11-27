import { useState, type FormEvent } from 'react';
import { Mail, Github, Linkedin, MessageCircle, Send, LoaderCircle } from 'lucide-react';
import { profile } from '@/data/profile';
import { socialLinks } from '@/data/socialLinks';
import { site } from '@/config/site';
import { sendContact } from '@/services/contact';
import { SectionHeading } from '@/components/ui/SectionHeading';
export function Contact() {
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus('');
    setError(false);
    try {
      const result = await sendContact({
        name: String(data.get('name')).trim(),
        email: String(data.get('email')).trim(),
        subject: String(data.get('subject')).trim(),
        message: String(data.get('message')).trim(),
      });
      setStatus(
        result === 'email'
          ? 'Solicitei a abertura do seu aplicativo de e-mail com a mensagem preenchida. Conclua o envio nele.'
          : 'Mensagem enviada. Obrigado pelo contato!',
      );
      if (result === 'webhook') form.reset();
    } catch (cause) {
      setError(true);
      setStatus(cause instanceof Error ? cause.message : 'Não foi possível enviar a mensagem.');
    } finally {
      setPending(false);
    }
  }
  const links = [
    {
      icon: Mail,
      label: 'E-mail',
      text: profile.email,
      url: profile.email ? `mailto:${profile.email}` : '',
    },
    { icon: Linkedin, label: 'LinkedIn', text: 'Conecte-se comigo', url: socialLinks.linkedin },
    { icon: Github, label: 'GitHub', text: 'Explore meu código', url: socialLinks.github },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      text: 'Vamos conversar',
      url: profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : '',
    },
  ];
  return (
    <section id="contato" className="section contact-section">
      <div className="container contact-grid">
        <div>
          <SectionHeading
            eyebrow="PRÓXIMA CONEXÃO"
            title="Vamos construir algo relevante?"
            description="Uma ideia, um desafio ou uma boa conversa. Estou a um contato de distância."
          />
          <div className="contact-links">
            {links
              .filter((link) => link.url)
              .map(({ icon: Icon, label, text, url }) => (
                <a
                  key={label}
                  href={url}
                  target={label === 'E-mail' ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <Icon size={20} />
                  </span>
                  <span>
                    <small>{label}</small>
                    <strong>{text}</strong>
                  </span>
                </a>
              ))}
          </div>
        </div>
        <form className="contact-form surface" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Seu nome
              <input
                name="name"
                placeholder="Como posso te chamar?"
                autoComplete="name"
                required
                minLength={2}
                maxLength={120}
                pattern=".*\S.*"
              />
            </label>
            <label>
              Seu e-mail
              <input
                type="email"
                name="email"
                placeholder="voce@empresa.com"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
          </div>
          <label>
            Assunto
            <input
              name="subject"
              placeholder="Sobre o que vamos conversar?"
              required
              minLength={3}
              maxLength={180}
              pattern=".*\S.*"
            />
          </label>
          <label>
            Mensagem
            <textarea
              name="message"
              placeholder="Conte um pouco sobre sua ideia ou projeto…"
              rows={5}
              required
              minLength={10}
              maxLength={5000}
            />
          </label>
          <button
            className="button button-primary"
            disabled={pending || (!profile.email && !site.webhookUrl)}
          >
            {pending ? <LoaderCircle className="spin" size={17} /> : <Send size={17} />}{' '}
            {pending ? 'Enviando…' : site.webhookUrl ? 'Enviar mensagem' : 'Preparar e-mail'}
          </button>
          <p className="form-hint">
            {site.webhookUrl
              ? 'Seus dados serão usados para responder ao contato.'
              : 'O envio será concluído no seu aplicativo de e-mail.'}
          </p>
          <p role="status" className={error ? 'form-status error' : 'form-status'}>
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
