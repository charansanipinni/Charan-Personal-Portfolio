import { contact, flows, projects, socials } from './data.js';

const ExternalIcon = () => <svg className="icon-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" /></svg>;

const nav = [['#work', 'Work'], ['#services', 'Services'], ['#about', 'About'], ['#faq', 'FAQ']];

function Headline({ text }) {
  return text.split(' ').map((word, i, all) => <span key={i}><span className="word" style={{ '--i': i }}>{word}</span>{i < all.length - 1 ? ' ' : ''}</span>);
}

function FlowCard() {
  const nodes = [['Drive', 'drive'], ['AI', 'ai'], ['YouTube', 'yt'], ['Slack', 'slack']];
  return <div className="flow-card" aria-hidden="true">
    <div className="flow-card-head"><span className="flow-card-dot" />Content Engine</div>
    <svg className="flow-wires" viewBox="0 0 300 40" preserveAspectRatio="none"><path d="M38 20 H262" /></svg>
    <ol className="flow-nodes">{nodes.map(([name, key], i) => <li key={key} style={{ '--n': i }}><span className={`node node-${key}`} /><span>{name}</span></li>)}</ol>
  </div>;
}

export default function Layout({ menuOpen, setMenuOpen, scrolled, filter, setFilter, flow, setFlow, step, setStep, handleMainClick }) {
  const current = flows[flow];
  const active = current.steps[step];
  const shown = projects.filter(project => filter === 'all' || project.kind === filter);
  const count = kind => projects.filter(project => kind === 'all' || project.kind === kind).length;
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="nav-pill">
        <a className="brand" href="#home" aria-label="Charan Sanipinni, back to top"><span className="brand-mark" aria-hidden="true">CS</span><span className="brand-name">Charan Sanipinni</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        <a className="nav-cta" href="#contact">Contact</a>
        <button className="menu-toggle" aria-controls="mobile-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span /><span /></button>
      </div>
      <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
        {[...nav, ['#contact', 'Contact']].map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
    </header>

    <main id="main" tabIndex="-1" onClick={handleMainClick}>
      <section className="hero container" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="status"><span className="status-dot" aria-hidden="true" />Taking on new projects</p>
          <h1 id="hero-title"><Headline text="Automations and websites that give you your time back." /></h1>
          <p className="lede">I’m Charan Sanipinni. I connect the tools you already use with AI, build websites that turn visitors into conversations, and share what I learn along the way.</p>
          <div className="hero-actions">
            <button className="button button-primary" data-inquiry="">Start a project</button>
            <a className="button button-ghost" href="#work">See my work</a>
          </div>
        </div>
        <figure className="hero-portrait">
          <img src="/assets/charan-portrait.webp" alt="Charan Sanipinni in a dark suit, seated" width="900" height="1350" fetchPriority="high" />
          <FlowCard />
        </figure>
      </section>

      <div className="tools" aria-label="Tools I build with">
        <p className="container tools-label">Tools I build with</p>
        <div className="marquee"><div className="marquee-track">
          {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1 || undefined}>{['n8n', 'OpenAI', 'Google Drive', 'Gmail', 'Google Sheets', 'YouTube', 'Slack', 'WhatsApp', 'Webhooks & APIs', 'Vercel'].map(tool => <li key={tool}>{tool}</li>)}</ul>)}
        </div></div>
      </div>

      <section className="section container" id="work" aria-labelledby="work-heading">
        <div className="section-head reveal">
          <div><h2 id="work-heading">Selected work</h2><p className="section-intro">Two automations you can step through and two live websites you can visit.</p></div>
          <div className="filters" role="group" aria-label="Filter projects">
            {[['all', 'All'], ['automation', 'Automation'], ['website', 'Websites']].map(([key, label]) => <button key={key} data-filter={key} className="filter" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}<span className="filter-count">{count(key)}</span></button>)}
          </div>
        </div>
        <div className="projects">
          {projects.map(project => <article key={project.id} className="project-card reveal" hidden={!shown.includes(project)}>
            <button className="card-media" data-project={project.id} aria-label={`Open the ${project.title} case study`}>
              <img src={`/assets/${project.image}`} alt={project.alt} width={project.width} height={project.height} loading="lazy" />
              <span className="card-cursor" aria-hidden="true">View project</span>
            </button>
            <div className="card-body">
              <p className="card-label">{project.label}{project.video && <span className="card-flag">Video walkthrough</span>}</p>
              <h3><button data-project={project.id}>{project.title}</button></h3>
              <p className="card-summary">{project.summary}</p>
              <div className="card-foot">
                <ul className="tags" aria-label="Tools and type">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                {project.url && <a className="visit-link" href={project.url} target="_blank" rel="noopener noreferrer">Visit site<ExternalIcon /></a>}
              </div>
            </div>
          </article>)}
        </div>
        <p className="sr-only" role="status" aria-live="polite">{`${shown.length} ${shown.length === 1 ? 'project' : 'projects'} shown.`}</p>
      </section>

      <section className="lab" aria-labelledby="lab-title">
        <div className="container">
          <div className="section-head reveal">
            <div><h2 id="lab-title">How an automation works</h2><p className="section-intro">Pick a workflow and follow it from start to finish. These are illustrated walkthroughs of the real n8n workflows above.</p></div>
            <div className="flow-picker" role="group" aria-label="Choose a workflow">
              {Object.entries(flows).map(([key, value]) => <button key={key} data-flow={key} aria-pressed={flow === key} onClick={() => { setFlow(key); setStep(0); }}>{value.name}</button>)}
            </div>
          </div>
          <div className="track reveal" role="group" aria-label="Workflow steps" style={{ '--progress': step / 3 }}>
            <span className="track-line" aria-hidden="true"><span /></span>
            {current.steps.map((item, i) => <button key={item.node} className="track-node" data-flow-step={i} aria-pressed={step === i} aria-controls="flow-result" onClick={() => setStep(i)}>
              <span className="track-dot" aria-hidden="true" /><span className="track-name">{item.node}</span><span className="track-step">Step {i + 1}</span>
            </button>)}
          </div>
          <div className="flow-result" id="flow-result">
            <div className="flow-copy" aria-live="polite" aria-atomic="true" key={`${flow}-${step}`}>
              <p className="flow-count" id="flow-count">{`0${step + 1} / 04`}</p>
              <h3 id="flow-title">{active.title}</h3>
              <p>{active.body}</p>
            </div>
            <div className="flow-side" key={`side-${flow}-${step}`}>
              <div className="flow-output"><span>Output</span><strong>{active.output}</strong></div>
              <p className="flow-tip">{active.tip}</p>
              <button className="button button-light" id="flow-next" onClick={() => setStep(value => (value + 1) % 4)}>{step === 3 ? 'Start again' : 'Next step'}</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section container" id="services" aria-labelledby="services-heading">
        <div className="section-head reveal"><div><h2 id="services-heading">What I can help with</h2><p className="section-intro">Most projects start small: one workflow, one landing page, or one content system. We can grow it from there.</p></div></div>
        <div className="services">
          {[
            ['AI automation', 'Hand the repetitive work to a workflow. Lead follow-ups, research digests, content prep and moving data between apps.', ['Workflow design in n8n', 'AI writing and sorting steps', 'Connections to Gmail, Sheets, Slack, WhatsApp']],
            ['Websites', 'A clear, fast website that explains what you do and makes it easy for the right people to contact you.', ['Business and portfolio sites', 'Landing pages', 'Contact and WhatsApp hand-off']],
            ['Content & personal brand', 'Turn your experience into content people find useful, with a system that makes posting regularly realistic.', ['Content planning', 'Creator workflows', 'Profile and brand clean-up']]
          ].map(([title, body, items], i) => <article className="service reveal" style={{ '--d': i }} key={title}>
            <h3>{title}</h3><p>{body}</p>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            <button className="text-button" data-inquiry="" data-service={i === 0 ? 'AI automation' : i === 1 ? 'Website project' : 'Content & personal branding'}>Ask about {title.toLowerCase()}</button>
          </article>)}
        </div>
        <div className="process reveal" aria-labelledby="process-heading">
          <h3 id="process-heading">How a project runs</h3>
          <ol>
            <li><h4>Find the friction</h4><p>We look at what slows you down and agree what a good result looks like.</p></li>
            <li><h4>Build and test</h4><p>I build it, test it with real examples and keep you updated as it takes shape.</p></li>
            <li><h4>Hand it over</h4><p>You get a walkthrough and clear notes, so you can run it day to day.</p></li>
          </ol>
        </div>
      </section>

      <section className="section container about" id="about" aria-labelledby="about-heading">
        <figure className="about-photo reveal"><img src="/assets/charan-portrait.webp" alt="Portrait of Charan Sanipinni" width="900" height="1350" loading="lazy" /></figure>
        <div className="about-copy reveal">
          <h2 id="about-heading">Hi, I’m Charan.</h2>
          <p className="about-lead">I like turning “there has to be a better way” into something that actually works.</p>
          <p>I build AI automations and websites for businesses and creators, mostly with n8n, OpenAI and the tools they already use. The goal is simple: less time on repetitive work, more time for the parts that need a person.</p>
          <p>I’m also a content creator. I share lessons from my own journey, explain new tools and break career and creator skills into steps people can follow.</p>
          <ul className="values"><li>Practical over complicated</li><li>Clear at every step</li><li>Built around people</li></ul>
          <div className="about-links">
            <a className="text-link" href="https://www.linkedin.com/in/charan-sanipinni-650233379" target="_blank" rel="noopener noreferrer">LinkedIn<ExternalIcon /></a>
            <a className="text-link" href="https://www.instagram.com/charan_sanipinni/" target="_blank" rel="noopener noreferrer">Instagram<ExternalIcon /></a>
          </div>
        </div>
      </section>

      <section className="section container testimonial reveal" aria-labelledby="testimonial-heading">
        <h2 className="sr-only" id="testimonial-heading">Client feedback</h2>
        <figure>
          <blockquote><p>He has been very supportive, very helpful, and very easy to communicate with. He is super creative and educational on building AI-assisted systems and workflows.</p></blockquote>
          <figcaption><span className="avatar" aria-hidden="true">TW</span><span><strong>Tatsyana Wade</strong><span>Travel coach and content creator, website client</span></span></figcaption>
        </figure>
        <a className="text-link" href="/assets/tatsyana-feedback.webp" target="_blank" rel="noopener noreferrer">See her original message<ExternalIcon /></a>
      </section>

      <section className="section container faq" id="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="reveal">Questions people ask</h2>
        <div className="faq-list reveal">
          {[
            ['What can you automate for my business?', 'Any task you repeat: moving information between apps, preparing content, sorting leads or sending research updates. We look at how you work today and pick one useful workflow to start with.'],
            ['Do I need to understand AI or coding?', 'No. Tell me what you do now and where it gets frustrating. I’ll explain the options in plain language and walk you through the finished setup.'],
            ['Can we start with a small project?', 'Yes. A single workflow or a focused landing page is a good place to begin. We agree on scope, deliverables and price before any work starts.'],
            ['How long does a project take?', 'It depends on the tools involved and how much content is ready. After we talk through your brief, I’ll give you a timeline based on the actual scope.'],
            ['Will I be able to manage it myself?', 'Yes. Every handover includes a walkthrough of how it works and what needs attention. If you want help later, we can arrange ongoing support.']
          ].map(([q, a]) => <details key={q}><summary>{q}<span className="faq-icon" aria-hidden="true" /></summary><p>{a}</p></details>)}
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-heading">
        <div className="container">
          <div className="contact-top reveal">
            <h2 id="contact-heading">Got a task that eats your week?</h2>
            <div><p>Tell me what you’re working on and I’ll reply with ideas and next steps.</p><button className="button button-light" data-inquiry="">Start a project</button></div>
          </div>
          <div className="contact-methods reveal">
            <a href={`mailto:${contact.email}`}><span>Email</span><strong>{contact.email}</strong></a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>{contact.phoneDisplay}</strong></a>
          </div>
          <footer className="footer">
            <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">CS</span><span className="brand-name">Charan Sanipinni</span></a>
            <nav aria-label="Social profiles">{socials.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}</nav>
            <p>© {new Date().getFullYear()} Charan Sanipinni</p>
          </footer>
        </div>
      </section>
    </main>
  </>;
}
