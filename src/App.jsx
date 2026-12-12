import { useCallback, useEffect, useRef, useState } from 'react';
import Layout from './Layout.jsx';
import { contact, projects } from './data.js';
import { initMotion, motion } from './motion.js';
import './styles.css';

const initialStatus = 'Nothing is sent until you choose email, WhatsApp or copy.';

function usePageEffects(setMenuOpen, setHeaderState) {
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') setMenuOpen(false); };
    const wide = window.matchMedia('(min-width: 861px)');
    const onWide = event => { if (event.matches) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    wide.addEventListener?.('change', onWide);

    // Header: transparent at the top, hides while scrolling down, returns when scrolling up.
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHeaderState(y < 40 ? 'is-top' : y > last + 4 && y > 400 ? 'is-hidden' : y < last - 4 ? 'is-scrolled' : undefined);
      last = y;
    };
    const update = () => { const y = window.scrollY; if (y < 40) setHeaderState('is-top'); onScroll(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    document.documentElement.classList.add('app-ready');
    // Reveal content as it enters the viewport. Without IntersectionObserver everything stays visible.
    let observer;
    let stopMotion = () => {};
    let cancelled = false;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
      document.querySelectorAll('.reveal, .display, .contact-title').forEach(element => observer.observe(element));

      // Smooth scrolling and scroll-linked effects load after first paint, only when motion is welcome.
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        initMotion().then(stop => { if (cancelled) stop(); else stopMotion = stop; }).catch(() => {});
      }
    }

    // A shared link such as /#work: the section only exists after the first render, so jump to it now.
    const target = window.location.hash.length > 1 && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));

    // "View project" label that follows the pointer over project images.
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onMove = event => {
      const media = event.target.closest?.('.card-media');
      if (!media || !fine.matches) return;
      const box = media.getBoundingClientRect();
      media.style.setProperty('--cx', `${event.clientX - box.left}px`);
      media.style.setProperty('--cy', `${event.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelled = true;
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener?.('change', onWide);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onMove);
      observer?.disconnect();
      stopMotion();
    };
  }, [setMenuOpen, setHeaderState]);
}

function useModal(ref, open) {
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) { dialog.showModal(); dialog.scrollTop = 0; motion.lenis?.stop(); }
    else if (!open) { if (dialog.open) dialog.close(); if (!document.querySelector('dialog[open]')) motion.lenis?.start(); }
  }, [ref, open]);
}

function ProjectDialog({ projectId, onClose, onInquiry }) {
  const dialog = useRef(null);
  const project = projects.find(item => item.id === projectId);
  useModal(dialog, Boolean(project));
  useEffect(() => { if (projectId && dialog.current) dialog.current.scrollTop = 0; }, [projectId]);
  const close = () => { dialog.current.querySelectorAll('video').forEach(video => video.pause()); onClose(); };
  return <dialog ref={dialog} className="project-dialog" id="project-dialog" data-lenis-prevent="" aria-labelledby="project-dialog-title" onClose={close} onClick={event => { if (event.target === dialog.current) close(); }}>
    <button className="dialog-close" aria-label="Close project details" onClick={close}><span aria-hidden="true" /></button>
    {project && <div className="project-detail">
      <div className="detail-media">
        {project.video
          ? <video controls playsInline preload="none" poster={`/assets/${project.image}`} src={`/assets/${project.video}`} aria-label={`${project.title} website walkthrough`}><a href={`/assets/${project.video}`}>Open the website recording</a></video>
          : <img src={`/assets/${project.image}`} alt={project.alt} width={project.width} height={project.height} />}
      </div>
      <div className="detail-copy">
        <p className="card-label">{project.label}</p>
        <h2 id="project-dialog-title">{project.title}</h2>
        <p className="detail-intro">{project.intro}</p>
        <div className="detail-columns">
          <div><h3>The problem</h3><p>{project.challenge}</p></div>
          <div><h3>How it works</h3><ol>{project.steps.map(step => <li key={step}>{step}</li>)}</ol></div>
        </div>
        <p className="detail-note">{project.note}</p>
        <div className="detail-actions">
          {project.url
            ? <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer">{project.linkText}</a>
            : <button className="button button-primary" onClick={() => { close(); onInquiry('AI automation'); }}>Build a workflow like this</button>}
          {project.original && <a className="text-link" href={`/assets/${project.original}`} target="_blank" rel="noopener noreferrer">Open full screenshot</a>}
        </div>
      </div>
      {project.diagram && <figure className="detail-diagram"><img src={`/assets/${project.diagram}`} alt={`Simplified map of the ${project.title} workflow`} loading="lazy" /><figcaption>A simplified map of the same workflow</figcaption></figure>}
    </div>}
  </dialog>;
}

function InquiryDialog({ service, onClose }) {
  const dialog = useRef(null);
  const form = useRef(null);
  const fallback = useRef(null);
  const [status, setStatus] = useState(initialStatus);
  const [copyFallback, setCopyFallback] = useState('');
  const [selectedService, setSelectedService] = useState('AI automation');
  useModal(dialog, service !== null);
  useEffect(() => { if (service !== null) setSelectedService(service); }, [service]);
  useEffect(() => { if (copyFallback) fallback.current?.select(); }, [copyFallback]);
  const close = () => { onClose(); setCopyFallback(''); setStatus(initialStatus); };
  const prepare = () => {
    const fields = form.current.elements;
    const name = fields.name.value.trim();
    const brief = fields.brief.value.trim();
    if (!name || !brief) {
      setStatus('Please add your name and a few words about your project.');
      (!name ? fields.name : fields.brief).focus();
      return null;
    }
    const chosen = fields.service.value;
    return { service: chosen, body: `Hi Charan,\n\nI’m ${name}. I’d like to talk about ${chosen.toLowerCase()}.\n\n${brief}\n\nThanks,\n${name}` };
  };
  const email = event => {
    event.preventDefault();
    const draft = prepare();
    if (!draft) return;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Project inquiry: ${draft.service}`)}&body=${encodeURIComponent(draft.body)}`;
    setStatus('Your email app should open with the message ready. If it doesn’t, copy the message or use WhatsApp.');
  };
  const copy = async () => {
    const draft = prepare();
    if (!draft) return;
    try { await navigator.clipboard.writeText(draft.body); setStatus('Message copied. Paste it wherever you like.'); }
    catch { setCopyFallback(draft.body); setStatus('Copying isn’t available in this browser. The message is selected below, so copy it manually.'); }
  };
  const whatsapp = () => {
    const draft = prepare();
    if (!draft) return;
    window.open(`${contact.whatsapp}?text=${encodeURIComponent(draft.body)}`, '_blank', 'noopener,noreferrer');
    setStatus('Opening WhatsApp with your message. Check it and press send.');
  };
  return <dialog ref={dialog} className="inquiry-dialog" id="inquiry-dialog" data-lenis-prevent="" aria-labelledby="inquiry-title" onClose={close} onClick={event => { if (event.target === dialog.current) close(); }}>
    <button className="dialog-close" aria-label="Close project inquiry" onClick={close}><span aria-hidden="true" /></button>
    <h2 id="inquiry-title">Start a project</h2>
    <p className="inquiry-intro">A few lines is plenty. I’ll reply with questions or ideas.</p>
    <form ref={form} id="inquiry-form" noValidate onSubmit={email} onInput={() => { setCopyFallback(''); setStatus(initialStatus); }}>
      <label htmlFor="name">Your name</label>
      <input id="name" aria-describedby="form-status" name="name" autoComplete="name" required maxLength="100" />
      <label htmlFor="service">What do you need?</label>
      <select id="service" name="service" value={selectedService} onChange={event => setSelectedService(event.target.value)}><option>AI automation</option><option>Website project</option><option>Content & personal branding</option><option>Something else</option></select>
      <label htmlFor="brief">About your project</label>
      <textarea id="brief" aria-describedby="form-status" name="brief" rows="4" placeholder="What do you do today, and what would you like to improve?" required maxLength="2000" />
      <div className="form-actions">
        <button className="button button-primary" type="button" id="whatsapp-brief" onClick={whatsapp}>Send on WhatsApp</button>
        <button className="button button-ghost" type="submit">Send by email</button>
        <button className="text-button" type="button" id="copy-brief" onClick={copy}>Copy message</button>
      </div>
      <textarea ref={fallback} id="brief-fallback" aria-label="Your message, ready to copy" readOnly hidden={!copyFallback} value={copyFallback} />
      <p className="form-note" id="form-status" role="status">{status}</p>
    </form>
  </dialog>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerState, setHeaderStateRaw] = useState('is-top');
  const setHeaderState = useCallback(next => { if (next) setHeaderStateRaw(next); }, []);
  const [filter, setFilter] = useState('all');
  const [flow, setFlow] = useState('content');
  const [step, setStep] = useState(0);
  const [projectId, setProjectId] = useState(null);
  const [inquiryService, setInquiryService] = useState(null);
  usePageEffects(setMenuOpen, setHeaderState);
  useEffect(() => { motion.refreshStack(); }, [filter]);
  useEffect(() => { document.documentElement.classList.toggle('menu-is-open', menuOpen); if (menuOpen) motion.lenis?.stop(); else motion.lenis?.start(); }, [menuOpen]);
  const openInquiry = service => { setMenuOpen(false); setInquiryService(service || 'AI automation'); };
  const handleMainClick = event => {
    const project = event.target.closest('[data-project]');
    if (project) setProjectId(project.dataset.project);
    const inquiry = event.target.closest('[data-inquiry]');
    if (inquiry) openInquiry(inquiry.dataset.service);
  };
  return <>
    <Layout menuOpen={menuOpen} setMenuOpen={setMenuOpen} headerState={headerState} filter={filter} setFilter={setFilter} flow={flow} setFlow={setFlow} step={step} setStep={setStep} handleMainClick={handleMainClick} />
    <ProjectDialog projectId={projectId} onClose={() => setProjectId(null)} onInquiry={openInquiry} />
    <InquiryDialog service={inquiryService} onClose={() => setInquiryService(null)} />
  </>;
}
