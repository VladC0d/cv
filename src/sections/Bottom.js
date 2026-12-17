import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Mail, MessageCircle, X } from 'lucide-react';
import CV from '../data';
import { GithubIcon } from '../icons';
import { CV_PDF } from '../motion';

/* ───────── Contact panel: opened from the Contact and Get in touch buttons ───────── */

export const ContactDialog = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const closeRef = useRef(null);
  const c = CV.contact;

  useEffect(() => {
    if (!open) return undefined;
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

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
    <div className={`contact-modal${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="contact-backdrop" onClick={onClose} />
      <div className="contact-panel" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <button ref={closeRef} type="button" className="btn btn--ghost btn--icon contact-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <p className="eyebrow"><span className="status-dot" /> {CV.status}</p>
        <h2 id="contact-title" className="contact-lead">
          Have a role in mind? Email me or send a message on WhatsApp — I'd be happy to talk about how I can help your team.
        </h2>
        <div className="contact-buttons">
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
        <ul className="contact-links">
          <li><a className="btn btn--ghost" href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> WhatsApp: {c.whatsapp}</a></li>
          <li><a className="btn btn--ghost" href={`https://${c.github}`} target="_blank" rel="noopener noreferrer"><GithubIcon size={17} /> GitHub</a></li>
          <li><a className="btn btn--ghost" href={CV_PDF.href} download={CV_PDF.download}><Download size={17} /> CV as PDF</a></li>
        </ul>
      </div>
    </div>
  );
};
