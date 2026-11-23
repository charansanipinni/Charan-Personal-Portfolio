import { useEffect, useRef, useState } from 'react';
import Layout from './Layout.jsx';
import { flowExamples, projectData } from './data.js';
import './styles.css';
import './experience.css';

const initialStatus = 'Your brief stays on this page until you choose email, copy, or WhatsApp.';

function usePageEffects(setMenuOpen) {
  useEffect(() => {
    const onKey = event => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const wide = window.matchMedia('(min-width: 761px)');
    const onWide = event => { if (event.matches) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);

    const progress = document.querySelector('.reading-progress');
    let progressFrame = 0;
    const paintProgress = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0})`;
      progressFrame = 0;
    };
    const requestProgress = () => {
      if (!progressFrame) progressFrame = requestAnimationFrame(paintProgress);
    };
    window.addEventListener('scroll', requestProgress, { passive: true });
    window.addEventListener('resize', requestProgress);
    paintProgress();

    const badge = document.querySelector('.badge-rig');
    const tether = badge.querySelector('.badge-tether path');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, pointer = null, x = 0, y = 0, vx = 0, vy = 0;
    let originX = 0, originY = 0, moveTime = 0, frameTime = 0;
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const paint = () => {
      badge.style.setProperty('--badge-x', `${x}px`);
      badge.style.setProperty('--badge-y', `${y}px`);
      badge.style.setProperty('--badge-angle', `${clamp(-x * .035, -14, 14)}deg`);
      tether.setAttribute('d', `M 0 -320 Q ${x * .3} ${-150 + y * .25} ${x} ${y - 10}`);
    };
    const settle = timestamp => {
      const dt = Number.isFinite(timestamp) && frameTime ? clamp((timestamp - frameTime) / 1000, .001, .032) : 1 / 60;
      frameTime = timestamp;
      for (let i = 0; i < 2; i++) {
        const slice = dt / 2;
        vx += (-95 * x - 8.5 * vx) * slice;
        vy += (-120 * y - 8 * vy) * slice;
        x += vx * slice;
        y += vy * slice;
      }
      paint();
      if (Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > .15) frame = requestAnimationFrame(settle);
      else { x = y = vx = vy = 0; paint(); frame = 0; }
    };
    const release = event => {
      if (event.pointerId !== pointer) return;
      if (event.type === 'pointercancel' || event.type === 'lostpointercapture' || event.timeStamp - moveTime > 90) vx = vy = 0;
      const oldPointer = pointer;
      pointer = null;
      badge.classList.remove('is-dragging');
      if (badge.hasPointerCapture?.(oldPointer)) badge.releasePointerCapture(oldPointer);
      cancelAnimationFrame(frame);
      frameTime = 0;
      frame = requestAnimationFrame(settle);
    };
    const onDown = event => {
      if (event.button !== 0 || reducedMotion.matches || pointer !== null) return;
      pointer = event.pointerId;
      originX = event.clientX - x;
      originY = event.clientY - y;
      moveTime = event.timeStamp;
      vx = vy = 0;
      cancelAnimationFrame(frame);
      badge.classList.add('is-dragging');
      badge.setPointerCapture(event.pointerId);
      event.preventDefault();
    };
    const onMove = event => {
      if (event.pointerId !== pointer) return;
      const maxX = Math.min(330, Math.max(40, window.innerWidth / 2 - badge.offsetWidth / 2 - 20));
      const nextX = clamp(event.clientX - originX, -maxX, maxX);
      const nextY = clamp(event.clientY - originY, -100, 170);
      const dt = clamp((event.timeStamp - moveTime) / 1000, .008, .06);
      vx = clamp((nextX - x) / dt, -850, 850);
      vy = clamp((nextY - y) / dt, -850, 850);
      x = nextX; y = nextY; moveTime = event.timeStamp;
      paint();
    };
    const onMotionChange = () => {
      cancelAnimationFrame(frame);
      const oldPointer = pointer;
      pointer = null;
      if (oldPointer !== null && badge.hasPointerCapture?.(oldPointer)) badge.releasePointerCapture(oldPointer);
      x = y = vx = vy = 0;
      badge.classList.remove('is-dragging');
      paint();
    };
    const onBlur = () => { if (pointer !== null) release({ pointerId: pointer, type: 'pointercancel' }); };
    badge.addEventListener('pointerdown', onDown);
    badge.addEventListener('pointermove', onMove);
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) badge.addEventListener(type, release);
    reducedMotion.addEventListener('change', onMotionChange);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      window.removeEventListener('scroll', requestProgress);
      window.removeEventListener('resize', requestProgress);
      cancelAnimationFrame(progressFrame);
      cancelAnimationFrame(frame);
      badge.removeEventListener('pointerdown', onDown);
      badge.removeEventListener('pointermove', onMove);
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) badge.removeEventListener(type, release);
      reducedMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('blur', onBlur);
    };
  }, [setMenuOpen]);
}

function ProjectDialog({ projectId, onClose, onInquiry }) {
  const dialog = useRef(null);
  const project = projectId ? projectData[projectId] : null;
  useEffect(() => {
    if (project && !dialog.current.open) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    } else if (!project && dialog.current.open) dialog.current.close();
  }, [project]);
  const close = () => {
    dialog.current.querySelectorAll('video').forEach(video => video.pause());
    onClose();
  };
  return <dialog ref={dialog} className="project-dialog" id="project-dialog" aria-labelledby="project-dialog-title" onClose={close} onClick={event => { if (event.target === dialog.current) close(); }}>
    <button className="dialog-close" aria-label="Close project details" onClick={close}>×</button>
    {project && <div id="project-detail">
      <div className={`project-detail-preview${project.phoneScreenshot ? ' phone-workflow' : ''}`}><img src={`/assets/${project.image}`} alt={project.alt} width="1200" height="760" /></div>
      <div className="project-detail-copy">
        <p className="eyebrow">{project.category}</p><h2 id="project-dialog-title">{project.title}</h2><p>{project.intro}</p>
        <div className="project-detail-columns"><div><h3>The idea</h3><p>{project.challenge}</p></div><div><h3>The approach</h3><ul>{project.steps.map(step => <li key={step}>{step}</li>)}</ul></div></div>
        <p className="project-detail-note">{project.note}</p>
        {project.url ? <a className="button button-dark" href={project.url} target="_blank" rel="noopener noreferrer">{project.linkText} ↗</a> : <button className="button button-dark" onClick={() => { close(); onInquiry('AI automation'); }}>Let’s build your workflow ↗</button>}
      </div>
      {project.diagram && <figure className="project-recording"><figcaption>THE WORKFLOW / A simplified map of the connections</figcaption><img src={`/assets/${project.diagram}`} alt={`Simplified architecture of ${project.title}`} loading="lazy" /><a className="text-link" href={`/assets/${project.image}`} target="_blank" rel="noopener noreferrer">Open the original screenshot ↗</a></figure>}
      {project.video && <figure className="project-recording"><figcaption>WATCH THE WEBSITE / Supplied screen recording · sound removed</figcaption><video controls playsInline preload="none" poster={`/assets/${project.image}`} src={`/assets/${project.video}`} aria-label={`${project.title} website walkthrough`}><a href={`/assets/${project.video}`}>Open the website recording</a></video></figure>}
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
  useEffect(() => {
    if (service !== null && !dialog.current.open) { dialog.current.showModal(); dialog.current.scrollTop = 0; }
    else if (service === null && dialog.current.open) dialog.current.close();
  }, [service]);
  useEffect(() => { if (service !== null) setSelectedService(service); }, [service]);
  useEffect(() => { if (copyFallback) fallback.current?.select(); }, [copyFallback]);
  const close = () => { onClose(); setCopyFallback(''); setStatus(initialStatus); };
  const prepare = () => {
    const fields = form.current.elements;
    if (!form.current.reportValidity()) return null;
    const name = fields.name.value.trim();
    const brief = fields.brief.value.trim();
    if (!name || !brief) {
      setStatus('Please add your name and a little about your project.');
      (!name ? fields.name : fields.brief).focus();
      return null;
    }
    const selectedService = fields.service.value;
    return { service: selectedService, body: `Hi Charan,\n\nI’m ${name}. I’d like to discuss ${selectedService.toLowerCase()}.\n\n${brief}\n\nThanks,\n${name}` };
  };
  const email = event => {
    event.preventDefault();
    const draft = prepare();
    if (!draft) return;
    window.location.href = `mailto:charansanipinni96@gmail.com?subject=${encodeURIComponent(`Project inquiry: ${draft.service}`)}&body=${encodeURIComponent(draft.body)}`;
    setStatus('Your email draft is ready to open. If your email app did not launch, copy the brief or open it in WhatsApp.');
  };
  const copy = async () => {
    const draft = prepare();
    if (!draft) return;
    try { await navigator.clipboard.writeText(draft.body); setStatus('Brief copied. Paste it into your email or messaging app when you’re ready.'); }
    catch { setCopyFallback(draft.body); setStatus('Copy is unavailable in this browser. Your brief is selected below; copy it manually.'); }
  };
  const whatsapp = () => {
    const draft = prepare();
    if (!draft) return;
    window.open(`https://wa.me/919394083525?text=${encodeURIComponent(draft.body)}`, '_blank', 'noopener,noreferrer');
    setStatus('Opening your brief in WhatsApp. Review it there and send when you’re ready.');
  };
  return <dialog ref={dialog} className="inquiry-dialog" id="inquiry-dialog" aria-labelledby="inquiry-title" onClose={close} onClick={event => { if (event.target === dialog.current) close(); }}>
    <button className="dialog-close" aria-label="Close project inquiry" onClick={close}>×</button>
    <p className="eyebrow">THE FIRST STEP IS A CONVERSATION</p><h2 id="inquiry-title">What’s on<br />your mind?</h2><p>Tell me a little about your idea. We’ll take it from there.</p>
    <form ref={form} id="inquiry-form" onSubmit={email} onInput={() => { setCopyFallback(''); setStatus(initialStatus); }}>
      <label htmlFor="name">Your name</label><input id="name" aria-describedby="form-status" name="name" autoComplete="name" placeholder="What should I call you?" required maxLength="100" />
      <label htmlFor="service">I could use a hand with</label><select id="service" name="service" value={selectedService} onChange={event => setSelectedService(event.target.value)}><option>AI automation</option><option>Website project</option><option>Content & personal branding</option><option>Something else</option></select>
      <label htmlFor="brief">A little about your project</label><textarea id="brief" aria-describedby="form-status" name="brief" rows="4" placeholder="What are you working on, and what would you like to improve?" required maxLength="2000" />
      <button className="button button-dark" type="submit">Prepare my email <span aria-hidden="true">↗</span></button>
      <div className="brief-alternatives"><button className="button button-outline" type="button" id="copy-brief" onClick={copy}>Copy my brief</button><button className="button button-outline" type="button" id="whatsapp-brief" onClick={whatsapp}>Open in WhatsApp <span aria-hidden="true">↗</span></button></div>
      <textarea ref={fallback} id="brief-fallback" aria-label="Your prepared brief, ready to copy" readOnly hidden={!copyFallback} value={copyFallback} />
      <p className="form-note" id="form-status" role="status">{status}</p>
    </form><a className="text-link" href="https://wa.me/919394083525" target="_blank" rel="noopener noreferrer">Prefer WhatsApp? Say hello there ↗</a>
  </dialog>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [flow, setFlow] = useState('content');
  const [step, setStep] = useState(0);
  const [projectId, setProjectId] = useState(null);
  const [inquiryService, setInquiryService] = useState(null);
  usePageEffects(setMenuOpen);
  const openInquiry = service => { setMenuOpen(false); setInquiryService(service || 'AI automation'); };
  const handleMainClick = event => {
    const project = event.target.closest('[data-project]');
    if (project) setProjectId(project.dataset.project);
    const inquiry = event.target.closest('[data-inquiry]');
    if (inquiry) openInquiry(inquiry.dataset.service);
  };
  return <>
    <Layout menuOpen={menuOpen} setMenuOpen={setMenuOpen} filter={filter} setFilter={setFilter} flow={flow} setFlow={setFlow} step={step} setStep={setStep} flowExample={flowExamples[flow][step]} visibleProjects={filter === 'all' ? 5 : filter === 'automation' ? 2 : 3} handleMainClick={handleMainClick} />
    <ProjectDialog projectId={projectId} onClose={() => setProjectId(null)} onInquiry={openInquiry} />
    <InquiryDialog service={inquiryService} onClose={() => setInquiryService(null)} />
  </>;
}
