import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '@/i18n';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageIntro } from '@/components/PageIntro';

const EMAIL = 'tsuk111akari@gmail.com';
const MIN_MESSAGE_LENGTH = 10;

export function Contact() {
  const { lang, text } = useSite();
  const c = text.contact;
  usePageMeta(text.titles.contact, text, lang);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({ name: false, message: false });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = { name: !name.trim(), message: message.trim().length < MIN_MESSAGE_LENGTH };
    setErrors(next);
    if (!next.name && !next.message) {
      const subject = encodeURIComponent(c.mailSubject);
      const body = encodeURIComponent(`${name.trim()}\n\n${message.trim()}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    }
  };

  return (
    <section className="page-shell">
      <PageIntro label={c.label} heading={c.heading} />
      <div className="contact-layout">
        <div className="contact-details reveal">
          <p className="intro">{c.intro}</p>
          <div className="contact-links">
            {c.links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
              >
                <span>{item.label}</span>
                <strong>{item.text}</strong>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={submit} noValidate>
          <h2>{c.form.heading}</h2>
          <label htmlFor="name">{c.form.name}</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p className="form-error" id="name-error">
              {c.errors.name}
            </p>
          )}
          <label htmlFor="message">{c.form.message}</label>
          <textarea
            id="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && (
            <p className="form-error" id="message-error">
              {c.errors.message}
            </p>
          )}
          <button className="button button-dark submit-button" type="submit">
            {c.form.submit}
            <ArrowUpRight size={17} />
          </button>
          <p className="form-hint">{c.form.hint}</p>
        </form>
      </div>
      <section className="privacy-section reveal" id="privacy">
        <p className="block-kicker">{c.privacyHeading}</p>
        <p>{c.privacy}</p>
      </section>
    </section>
  );
}
