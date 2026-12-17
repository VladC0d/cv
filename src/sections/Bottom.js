import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, MessageCircle, X } from 'lucide-react';
import CV from '../data';
import { GithubIcon } from '../icons';
import { CV_PDF } from '../motion';

/* ───────── Contact panel: opened from the Contact and Get in touch buttons ───────── */

export const ContactDialog = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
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
      setCopyFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: say so and select the address so it can be copied by hand
      setCopyFailed(true);
      const node = document.getElementById('contact-email');
      const range = document.createRange();
      if (node) { range.selectNodeContents(node); window.getSelection()?.removeAllRanges(); window.getSelection()?.addRange(range); }
    }
  };

  return (
    <div className={`contact-modal${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="contact-backdrop" onClick={onClose} />
      <div className="contact-panel" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <span className="cp-grabber" aria-hidden="true" />
        <header className="cp-head">
          <img className="cp-avatar" src={`${process.env.PUBLIC_URL}/photo.jpg`} alt="" />
          <div className="cp-id">
            <h2 id="contact-title" className="cp-name">{CV.name.first} {CV.name.last}</h2>
            <p className="cp-role">{CV.role}</p>
          </div>
          <button ref={closeRef} type="button" className="btn btn--ghost btn--icon contact-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </header>

        <p className="cp-status"><span className="status-dot" /> {CV.status}</p>
        <p className="cp-lead">Have a role in mind? Email me or send a message on WhatsApp, and I'd be happy to talk about how I can help your team.</p>

        <div className="cp-email">
          <a className="cp-email-link" href={`mailto:${c.email}`}>
            <span className="cp-ic"><Mail size={18} aria-hidden="true" /></span>
            <span className="cp-text"><small>Email</small><span id="contact-email">{c.email}</span></span>
          </a>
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
        {copyFailed && (
          <p className="copy-failed" role="alert">Couldn't copy automatically. The address is selected, so you can copy it yourself.</p>
        )}

        <ul className="cp-list">
          <li>
            <a className="cp-row" href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <span className="cp-ic"><MessageCircle size={18} aria-hidden="true" /></span>
              <span className="cp-text"><small>WhatsApp</small>Send a message</span>
              <ArrowUpRight size={16} className="cp-go" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="cp-row" href={`https://${c.github}`} target="_blank" rel="noopener noreferrer">
              <span className="cp-ic"><GithubIcon size={18} /></span>
              <span className="cp-text"><small>GitHub</small>{c.github.replace('github.com/', '')}</span>
              <ArrowUpRight size={16} className="cp-go" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="cp-row" href={CV_PDF.href} download={CV_PDF.download}>
              <span className="cp-ic"><FileText size={18} aria-hidden="true" /></span>
              <span className="cp-text"><small>CV</small>Download CV (PDF, 1 page)</span>
              <Download size={16} className="cp-go" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
