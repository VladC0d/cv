import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Download, Expand, Mail, MessageCircle, Phone, X } from 'lucide-react';
import CV from '../data';
import { GithubIcon, LinkedinIcon } from '../icons';
import { printCV } from '../motion';

/* ───────── Highlights (gallery) ───────── */

const CertArt = () => (
  <div className="art art--cert">
    <span className="art-seal">SF</span>
    <small>Certificate of completion</small>
    <b>Salesforce Administrator</b>
    <span className="art-name">{CV.name.first} {CV.name.last}</span>
    <small>OSF Academy · June 2026</small>
  </div>
);
const CodeArt = () => (
  <div className="art art--code">
    <span className="art-bar"><i /><i /><i /><em>Feature.jsx</em></span>
    <pre>{`function Feature({ title, items }) {
  return (
    <section className="feature">
      <h2>{title}</h2>
      {items.map((item) => (
        <Card key={item.id} {...item} />
      ))}
    </section>
  );
}`}</pre>
  </div>
);
const DegreeArt = () => (
  <div className="art art--degree">
    <small>Gheorghe Asachi Technical University of Iași</small>
    <b>Engineer</b>
    <span>Information and Communication Technologies</span>
    <span className="art-years">2021 — 2025</span>
  </div>
);
const ClientArt = () => (
  <div className="art art--chat">
    <p className="bubble bubble--them">I’m not sure what this policy actually covers.</p>
    <p className="bubble bubble--me">Let’s go through it together, in plain words. What matters most to you?</p>
    <p className="bubble bubble--them">That makes sense now. Thank you!</p>
  </div>
);

const SLIDES = [
  { id: 'cert', tab: 'Certification', caption: 'Salesforce Administrator — OSF Academy, 2026', Art: CertArt },
  { id: 'code', tab: 'Internship', caption: 'Front-end internship (React) at Pentalog, 2023 — illustrative snippet', Art: CodeArt },
  { id: 'degree', tab: 'Degree', caption: 'Engineer, Information and Communication Technologies — TU Iași, 2021 – 2025', Art: DegreeArt },
  { id: 'clients', tab: 'Clients', caption: 'Clear communication with clients — Generali and Bolt / Uber (illustration)', Art: ClientArt },
];

const Lightbox = ({ index, onClose, onStep }) => {
  const closeRef = useRef(null);
  const touch = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onStep]);
  const { Art, caption } = SLIDES[index];
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={caption}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
      }}
    >
      <button ref={closeRef} type="button" className="btn btn--icon lightbox-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
      <button type="button" className="btn btn--icon lightbox-prev" onClick={() => onStep(-1)} aria-label="Previous"><ArrowLeft size={20} /></button>
      <figure key={index} className="lightbox-figure">
        <Art />
        <figcaption>{caption}</figcaption>
      </figure>
      <button type="button" className="btn btn--icon lightbox-next" onClick={() => onStep(1)} aria-label="Next"><ArrowRight size={20} /></button>
    </div>
  );
};

export const Highlights = () => {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const stripRef = useRef(null);
  const step = useCallback((d) => setIndex((i) => (i + d + SLIDES.length) % SLIDES.length), []);
  const close = useCallback(() => setOpen(false), []);

  // keep the active thumbnail centred in the strip
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index];
    if (!strip || !thumb) return;
    strip.scrollTo?.({ left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2, behavior: 'smooth' });
  }, [index]);

  const { Art, caption } = SLIDES[index];
  return (
    <section className="highlights" id="highlights">
      <div className="wrap">
        <div className="hl-head">
          <p className="eyebrow">Highlights</p>
          <h2 className="h2">Proof, <span className="soft">not promises.</span></h2>
          <div className="tabs" role="tablist" aria-label="Highlights">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`tab${i === index ? ' is-active' : ''}`}
                onClick={() => setIndex(i)}
              >
                {s.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="hl-stage">
          <figure key={index} className="hl-figure" role="tabpanel">
            <Art />
            <figcaption>{caption}</figcaption>
          </figure>
          <button type="button" className="btn btn--icon hl-expand" onClick={() => setOpen(true)} aria-label="View larger">
            <Expand size={18} />
          </button>
        </div>

        <div className="thumbs" ref={stripRef}>
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`thumb${i === index ? ' is-active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={s.tab}
            >
              <span className="thumb-inner"><s.Art /></span>
            </button>
          ))}
        </div>
      </div>
      {open && <Lightbox index={index} onClose={close} onStep={step} />}
    </section>
  );
};

/* ───────── Contact ───────── */

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const c = CV.contact;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${c.email}`;
    }
  };
  return (
    <section className="contact" id="contact">
      <span className="contact-glow" aria-hidden="true" />
      <div className="wrap contact-inner">
        <p className="eyebrow contact-fade"><span className="status-dot" /> {CV.status}</p>
        <h2 className="contact-title">
          <span className="mask"><span className="contact-line">Ready for</span></span>
          <span className="mask"><span className="contact-line"><strong>the next role?</strong></span></span>
        </h2>
        <p className="contact-lead contact-fade">
          Based in {c.location}. Send me an email, call, or write on WhatsApp — I would be glad to talk.
        </p>
        <div className="contact-buttons contact-fade">
          <a className="btn btn--solid" href={`mailto:${c.email}`}><Mail size={17} /> {c.email}</a>
          <button type="button" className="btn btn--ghost" onClick={copy} aria-live="polite">
            {copied ? <><Check size={17} /> Copied</> : <><Copy size={17} /> Copy email</>}
          </button>
        </div>
        <ul className="contact-links contact-fade">
          <li><a className="btn btn--ghost" href={c.phoneHref}><Phone size={17} /> {c.phone}</a></li>
          <li><a className="btn btn--ghost" href={c.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> WhatsApp</a></li>
          <li><a className="btn btn--ghost" href={`https://${c.linkedin}`} target="_blank" rel="noopener noreferrer"><LinkedinIcon size={17} /> LinkedIn</a></li>
          <li><a className="btn btn--ghost" href={`https://${c.github}`} target="_blank" rel="noopener noreferrer"><GithubIcon size={17} /> GitHub</a></li>
          <li><button type="button" className="btn btn--ghost" onClick={printCV}><Download size={17} /> CV as PDF</button></li>
        </ul>
      </div>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {CV.name.first} {CV.name.last}</span>
        <span>Built with React &amp; GSAP</span>
      </footer>
    </section>
  );
};
