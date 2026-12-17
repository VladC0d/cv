import { useState } from 'react';
import { Check, Copy, Download, Mail, MessageCircle } from 'lucide-react';
import CV from '../data';
import { GithubIcon } from '../icons';
import { CV_PDF } from '../motion';

/* ───────── Contact ───────── */

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const c = CV.contact;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${c.email}`;
    }
  };
  return (
    <section className="contact" id="contact">
      <span className="contact-glow" aria-hidden="true" />
      <div className="wrap contact-inner">
        <p className="eyebrow contact-fade"><span className="status-dot" /> {CV.status}</p>
        <p className="contact-lead contact-fade">
          Have a role in mind? Email me or send a message on WhatsApp — I'd be happy to talk about how I can help your team.
        </p>
        <div className="contact-buttons contact-fade">
          <a className="btn btn--solid" href={`mailto:${c.email}`}><Mail size={17} /> {c.email}</a>
          <button
            type="button"
            className={`btn btn--ghost btn--icon copy-btn${copied ? ' is-copied' : ''}`}
            onClick={copy}
            aria-label={copied ? 'Email copied' : 'Copy email'}
            title={copied ? 'Email copied' : 'Copy email'}
          >
            <Copy size={18} className="copy-ic copy-ic--copy" aria-hidden="true" />
            <Check size={20} strokeWidth={2.5} className="copy-ic copy-ic--check" aria-hidden="true" />
          </button>
          <span className="sr-only" role="status" aria-live="polite">{copied ? 'Email copied' : ''}</span>
        </div>
        <ul className="contact-links contact-fade">
          <li><a className="btn btn--ghost" href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> WhatsApp: {c.whatsapp}</a></li>
          <li><a className="btn btn--ghost" href={`https://${c.github}`} target="_blank" rel="noopener noreferrer"><GithubIcon size={17} /> GitHub</a></li>
          <li><a className="btn btn--ghost" href={CV_PDF.href} download={CV_PDF.download}><Download size={17} /> CV as PDF</a></li>
        </ul>
      </div>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {CV.name.first} {CV.name.last}</span>
        <span>Built with React &amp; GSAP</span>
      </footer>
    </section>
  );
};
