import { contact, flows, projects, socials } from './data.js';

const ExternalIcon = () => <svg className="icon-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" /></svg>;
const Arrow = () => <svg className="icon-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>;

const nav = [['#work', 'Work'], ['#services', 'Services'], ['#about', 'About'], ['#faq', 'FAQ']];
const tools = ['n8n', 'OpenAI', 'Google Drive', 'Gmail', 'Google Sheets', 'YouTube', 'Slack', 'WhatsApp', 'Webhooks & APIs', 'Vercel'];

// Splits text into letters (for the giant name) or words (for scroll-lit statements).
const Letters = ({ text }) => [...text].map((ch, i) => <span className="ch" style={{ '--i': i }} key={i}>{ch}</span>);
const Words = ({ text }) => text.split(' ').map((word, i, all) => <span key={i}><span className="w">{word}</span>{i < all.length - 1 ? ' ' : ''}</span>);
const Mask = ({ children }) => <span className="mask"><span>{children}</span></span>;

export default function Layout({ menuOpen, setMenuOpen, headerState, filter, setFilter, flow, setFlow, step, setStep, handleMainClick }) {
  const current = flows[flow];
  const active = current.steps[step];
  const shown = projects.filter(project => filter === 'all' || project.kind === filter);
  const count = kind => projects.filter(project => kind === 'all' || project.kind === kind).length;
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`site-header ${headerState}${menuOpen ? ' menu-open' : ''}`}>
      <a className="brand" href="#home" aria-label="Charan Sanipinni, back to top"><span className="brand-mark" aria-hidden="true">CS</span><span className="brand-name">Charan Sanipinni</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([href, label]) => <a key={href} href={href}><span data-text={label}>{label}</span></a>)}</nav>
      <a className="nav-cta magnetic" href="#contact"><span className="nav-cta-dot" aria-hidden="true" />Let’s talk</a>
      <button className="menu-toggle" aria-controls="mobile-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span /><span /></button>
      <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
        {[...nav, ['#contact', 'Contact']].map(([href, label], i) => <a key={href} href={href} style={{ '--i': i }} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <p className="mobile-nav-foot">{contact.email}</p>
      </nav>
    </header>

    <main id="main" tabIndex="-1" onClick={handleMainClick}>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-stage">
          <h1 className="hero-name" id="hero-title"><span className="sr-only">Charan Sanipinni, AI automation and websites</span><span className="hero-name-line" aria-hidden="true"><Letters text="CHARAN" /></span></h1>
          <div className="hero-photo"><img className="hero-cutout" src="/assets/photos/charan-cutout.webp" srcSet="/assets/photos/charan-cutout-640.webp 640w, /assets/photos/charan-cutout.webp 1100w" sizes="(max-width: 700px) 96vw, 62vh" alt="Charan Sanipinni in a black shirt, looking to the side in warm light" width="1100" height="1106" fetchPriority="high" /></div>
        </div>
        <div className="hero-side hero-intro">
          <p className="hero-lede">I build <strong>AI automations</strong> and <strong>websites</strong> that take repetitive work off your plate, so you get your time back.</p>
          <div className="hero-actions">
            <button className="button button-primary magnetic" data-inquiry="">Start a project<Arrow /></button>
            <a className="button button-ghost" href="#work">See my work</a>
          </div>
        </div>
        <div className="hero-side hero-facts">
          <p className="status"><span className="status-dot" aria-hidden="true" />Taking on new projects</p>
          <ul className="hero-roles" aria-label="What I do"><li>AI automation</li><li>Websites</li><li>Content &amp; personal brand</li></ul>
        </div>
      </section>

      <section className="statement container" aria-label="What I do">
        <p className="statement-text">
          <span className="statement-lead"><Words text="Less busywork. More possibilities." /></span>{' '}
          <Words text="I connect the tools you already use" />{' '}
          <span className="pill-photo" aria-hidden="true"><img src="/assets/photos/pier-golden.webp" alt="" width="1600" height="720" loading="lazy" /></span>{' '}
          <Words text="with AI, build websites that turn visitors into conversations," />{' '}
          <span className="pill-photo pill-photo-round" aria-hidden="true"><img src="/assets/photos/rock-smile.webp" alt="" width="900" height="1200" loading="lazy" /></span>{' '}
          <Words text="and share what I learn along the way." />
        </p>
      </section>

      <div className="tools" aria-label="Tools I build with">
        <div className="marquee"><div className="marquee-track">
          {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1 || undefined}>{tools.map(tool => <li key={tool}>{tool}<span className="tool-node" aria-hidden="true" /></li>)}</ul>)}
        </div></div>
      </div>

      <section className="section container work" id="work" aria-labelledby="work-heading">
        <div className="section-head">
          <div>
            <h2 id="work-heading" className="display"><Mask>Selected work</Mask></h2>
            <p className="section-intro reveal">Two automations you can step through and two live websites you can visit.</p>
          </div>
          <div className="filters reveal" role="group" aria-label="Filter projects">
            {[['all', 'All'], ['automation', 'Automation'], ['website', 'Websites']].map(([key, label]) => <button key={key} data-filter={key} className="filter" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}<span className="filter-count">{count(key)}</span></button>)}
          </div>
        </div>
        <div className="projects">
          {projects.map(project => <article key={project.id} className="project-card" hidden={!shown.includes(project)} style={{ '--n': shown.indexOf(project) }}>
            <div className="card-inner">
              <span className="card-shade" aria-hidden="true" />
              <button className="card-media" data-project={project.id} aria-label={`Open the ${project.title} case study`}>
                <img src={`/assets/${project.image}`} alt={project.alt} width={project.width} height={project.height} loading="lazy" />
                <span className="card-cursor" aria-hidden="true">View project</span>
              </button>
              <div className="card-body">
                <p className="card-label">{project.label}{project.video && <span className="card-flag">Video walkthrough</span>}</p>
                <h3><button data-project={project.id}>{project.title}</button></h3>
                <p className="card-summary">{project.summary}</p>
                <ul className="tags" aria-label="Tools and type">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                {project.url && <a className="visit-link" href={project.url} target="_blank" rel="noopener noreferrer">Visit site<ExternalIcon /></a>}
              </div>
            </div>
          </article>)}
        </div>
        <p className="sr-only" role="status" aria-live="polite">{`${shown.length} ${shown.length === 1 ? 'project' : 'projects'} shown.`}</p>
      </section>

      <section className="lab" id="automation" aria-labelledby="lab-title">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="lab-title" className="display"><Mask>What an automation</Mask><Mask>actually does</Mask></h2>
              <p className="section-intro reveal">An automation is a short chain of steps that runs on its own, every time, without anyone pressing a button. Here are two I built, explained in plain words.</p>
            </div>
            <div className="flow-picker reveal" role="group" aria-label="Choose a workflow">
              {Object.entries(flows).map(([key, value]) => <button key={key} data-flow={key} aria-pressed={flow === key} onClick={() => { setFlow(key); setStep(0); }}>{value.name}</button>)}
            </div>
          </div>

          <div className="flow-story reveal">
            <p className="flow-summary" key={`summary-${flow}`}>{current.summary}</p>
            <div className="flow-compare" key={`compare-${flow}`}>
              <div className="compare compare-before"><h3>Without it</h3><p>{current.before}</p></div>
              <div className="compare compare-after"><h3>With it</h3><p>{current.after}</p></div>
            </div>
          </div>

          <h3 className="flow-steps-title reveal">The four steps, in order</h3>
          <ol className="flow-steps reveal" style={{ '--progress': step / 3 }}>
            {current.steps.map((item, i) => <li key={`${flow}-${i}`} className={i < step ? 'is-done' : undefined}>
              <button className="flow-step" data-flow-step={i} aria-pressed={step === i} aria-controls="flow-result" onClick={() => setStep(i)}>
                <span className="flow-step-n" aria-hidden="true">{i + 1}</span>
                <span className="flow-step-kind">{item.kind}</span>
                <span className="flow-step-title">{item.title}</span>
                <span className="flow-step-app">{item.node}</span>
              </button>
            </li>)}
          </ol>

          <div className="flow-result reveal" id="flow-result">
            <div className="flow-copy" aria-live="polite" aria-atomic="true" key={`${flow}-${step}`}>
              <p className="flow-count" id="flow-count">{`0${step + 1} / 04`}</p>
              <h3 id="flow-title">{active.title}</h3>
              <p>{active.body}</p>
            </div>
            <div className="flow-side" key={`side-${flow}-${step}`}>
              <div className="flow-output"><span>What comes out</span><strong>{active.output}</strong></div>
              <p className="flow-tip"><strong>Why it helps:</strong> {active.tip}</p>
              <button className="button button-light" id="flow-next" onClick={() => setStep(value => (value + 1) % 4)}>{step === 3 ? 'Start again' : 'Next step'}<Arrow /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="section container" id="services" aria-labelledby="services-heading">
        <div className="section-head"><div><h2 id="services-heading" className="display"><Mask>What I can help with</Mask></h2><p className="section-intro reveal">Most projects start small: one workflow, one landing page, or one content system. We can grow it from there.</p></div></div>
        <div className="services">
          {[
            ['AI automation', 'Hand the repetitive work to a workflow. Lead follow-ups, research digests, content prep and moving data between apps.', ['Workflow design in n8n', 'AI writing and sorting steps', 'Connections to Gmail, Sheets, Slack, WhatsApp'], 'AI automation'],
            ['Websites', 'A clear, fast website that explains what you do and makes it easy for the right people to contact you.', ['Business and portfolio sites', 'Landing pages', 'Contact and WhatsApp hand-off'], 'Website project'],
            ['Content & personal brand', 'Turn your experience into content people find useful, with a system that makes posting regularly realistic.', ['Content planning', 'Creator workflows', 'Profile and brand clean-up'], 'Content & personal branding']
          ].map(([title, body, items, service]) => <article className="service reveal" key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            <button className="service-cta" data-inquiry="" data-service={service}><span>Ask about {title.toLowerCase()}</span><Arrow /></button>
          </article>)}
        </div>
        <div className="process" aria-labelledby="process-heading">
          <h3 id="process-heading" className="reveal">How a project runs</h3>
          <ol>
            <li className="reveal"><span className="process-n" aria-hidden="true">1</span><h4>Find the friction</h4><p>We look at what slows you down and agree what a good result looks like.</p></li>
            <li className="reveal"><span className="process-n" aria-hidden="true">2</span><h4>Build and test</h4><p>I build it, test it with real examples and keep you updated as it takes shape.</p></li>
            <li className="reveal"><span className="process-n" aria-hidden="true">3</span><h4>Hand it over</h4><p>You get a walkthrough and clear notes, so you can run it day to day.</p></li>
          </ol>
        </div>
      </section>

      <section className="section container about" id="about" aria-labelledby="about-heading">
        <figure className="about-photo"><img src="/assets/photos/studio-bw.webp" alt="Black and white portrait of Charan Sanipinni in a dark blazer" width="900" height="1350" loading="lazy" /></figure>
        <div className="about-copy">
          <h2 id="about-heading" className="display"><Mask>Hi, I’m Charan.</Mask></h2>
          <p className="about-lead reveal">I like turning “there has to be a better way” into something that actually works.</p>
          <p className="reveal">I build AI automations and websites for businesses and creators, mostly with n8n, OpenAI and the tools they already use. The goal is simple: less time on repetitive work, more time for the parts that need a person.</p>
          <p className="reveal">I’m also a content creator. I share lessons from my own journey, explain new tools and break career and creator skills into steps people can follow.</p>
          <ul className="values reveal"><li>Practical over complicated</li><li>Clear at every step</li><li>Built around people</li></ul>
          <div className="about-links reveal">
            <a className="text-link" href="https://www.linkedin.com/in/charan-sanipinni-650233379" target="_blank" rel="noopener noreferrer">LinkedIn<ExternalIcon /></a>
            <a className="text-link" href="https://www.instagram.com/charan_sanipinni/" target="_blank" rel="noopener noreferrer">Instagram<ExternalIcon /></a>
          </div>
        </div>
      </section>

      <section className="section container testimonial" aria-labelledby="testimonial-heading">
        <h2 className="sr-only" id="testimonial-heading">Client feedback</h2>
        <figure>
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote><p className="lit"><Words text="He has been very supportive, very helpful, and very easy to communicate with. He is super creative and educational on building AI-assisted systems and workflows." /></p></blockquote>
          <figcaption className="reveal"><span className="avatar" aria-hidden="true">TW</span><span><strong>Tatsyana Wade</strong><span>Travel coach and content creator, website client</span></span></figcaption>
        </figure>
        <a className="text-link reveal" href="/assets/tatsyana-feedback.webp" target="_blank" rel="noopener noreferrer">See her original message<ExternalIcon /></a>
      </section>

      <section className="section container faq" id="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="display"><Mask>Questions people ask</Mask></h2>
        <div className="faq-list">
          {[
            ['What can you automate for my business?', 'Any task you repeat: moving information between apps, preparing content, sorting leads or sending research updates. We look at how you work today and pick one useful workflow to start with.'],
            ['Do I need to understand AI or coding?', 'No. Tell me what you do now and where it gets frustrating. I’ll explain the options in plain language and walk you through the finished setup.'],
            ['Can we start with a small project?', 'Yes. A single workflow or a focused landing page is a good place to begin. We agree on scope, deliverables and price before any work starts.'],
            ['How long does a project take?', 'It depends on the tools involved and how much content is ready. After we talk through your brief, I’ll give you a timeline based on the actual scope.'],
            ['Will I be able to manage it myself?', 'Yes. Every handover includes a walkthrough of how it works and what needs attention. If you want help later, we can arrange ongoing support.']
          ].map(([q, a]) => <details key={q} className="reveal"><summary>{q}<span className="faq-icon" aria-hidden="true" /></summary><p>{a}</p></details>)}
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-heading">
        <div className="container contact-inner">
          <h2 id="contact-heading" className="contact-title"><Mask>Got a task that</Mask><Mask>eats your week?</Mask></h2>
          <div className="contact-row">
            <p className="reveal">Tell me what you’re working on and I’ll reply with ideas and next steps.</p>
            <button className="button button-sun magnetic reveal" data-inquiry="">Start a project<Arrow /></button>
          </div>
          <div className="contact-methods">
            <a className="reveal" href={`mailto:${contact.email}`}><span>Email</span><strong>{contact.email}</strong><Arrow /></a>
            <a className="reveal" href={contact.whatsapp} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>{contact.phoneDisplay}</strong><Arrow /></a>
          </div>
        </div>
        <footer className="footer">
          <div className="container footer-row">
            <nav aria-label="Social profiles">{socials.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}</nav>
            <p>© {new Date().getFullYear()} Charan Sanipinni</p>
          </div>
          <p className="footer-word" aria-hidden="true"><Letters text="SANIPINNI" /></p>
        </footer>
      </section>
    </main>
  </>;
}
