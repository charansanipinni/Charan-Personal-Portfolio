// Scroll-linked motion: smooth scrolling (Lenis) plus GSAP ScrollTrigger effects.
// Loaded on demand from App so the first paint never waits for it. Every effect
// animates transform or opacity only, and nothing here runs for reduced motion.
export const motion = { lenis: null, refreshStack: () => {}, refresh: () => {} };

export async function initMotion() {
  const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import('gsap'), import('gsap/ScrollTrigger'), import('lenis')
  ]);
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -24 }, allowNestedScroll: true });
  const tick = time => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  motion.lenis = lenis;

  const mm = gsap.matchMedia();
  const ctx = gsap.context(() => {
    // Hero: the name sinks behind the portrait while the photo drifts up and the side copy fades.
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
      .to('.hero-name-line', { yPercent: 38, ease: 'none' }, 0)
      .to('.hero-photo', { yPercent: -6, scale: 1.06, ease: 'none' }, 0)
      .to('.hero-side', { y: -80, opacity: 0, ease: 'none' }, 0);

    // Statement and testimonial words light up as they pass through the viewport.
    for (const block of gsap.utils.toArray('.statement-text, .lit')) {
      gsap.fromTo(block.querySelectorAll('.w'), { opacity: 0.16 }, {
        opacity: 1, ease: 'none', stagger: 0.08,
        scrollTrigger: { trigger: block, start: 'top 82%', end: 'bottom 52%', scrub: 0.6 }
      });
    }
    gsap.utils.toArray('.pill-photo').forEach(pill => gsap.from(pill, {
      scale: 0.4, opacity: 0, ease: 'back.out(1.6)', duration: 0.9,
      scrollTrigger: { trigger: pill, start: 'top 85%' }
    }));

    // The tools marquee leans into the direction of travel.
    gsap.to('.marquee', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.tools', start: 'top bottom', end: 'bottom top', scrub: true } });

    // About portrait opens out of a rounded window.
    gsap.fromTo('.about-photo img', { clipPath: 'inset(14% 14% 14% 14% round 28px)', scale: 1.18 }, {
      clipPath: 'inset(0% 0% 0% 0% round 28px)', scale: 1, ease: 'none',
      scrollTrigger: { trigger: '.about-photo', start: 'top 90%', end: 'top 30%', scrub: true }
    });

    // Footer signature rises letter by letter.
    gsap.from('.footer-word .ch', {
      yPercent: 100, ease: 'power4.out', duration: 1.1, stagger: 0.05,
      scrollTrigger: { trigger: '.footer-word', start: 'top 98%' }
    });

    // Gallery: pinned and scrolled sideways on larger screens; swipeable on phones.
    mm.add('(min-width: 900px)', () => {
      const track = document.querySelector('.gallery-track');
      if (!track) return;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const slide = gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: '.gallery', start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 }
      });
      gsap.utils.toArray('.shot img').forEach(img => gsap.fromTo(img, { xPercent: -5 }, {
        xPercent: 5, ease: 'none',
        scrollTrigger: { trigger: img.parentElement, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true }
      }));
    });
  });

  // Project cards stack: each card settles back as the next one slides over it.
  let stack = [];
  const buildStack = () => {
    stack.forEach(trigger => trigger.kill());
    stack = [];
    const cards = gsap.utils.toArray('.project-card:not([hidden])');
    cards.forEach((card, i) => {
      const inner = card.querySelector('.card-inner');
      const shade = card.querySelector('.card-shade');
      gsap.set(inner, { scale: 1 });
      gsap.set(shade, { opacity: 0 });
      const next = cards[i + 1];
      if (!next) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 18%', scrub: true } })
        .to(inner, { scale: 0.92, ease: 'none' }, 0)
        .to(shade, { opacity: 0.55, ease: 'none' }, 0);
      stack.push(tl.scrollTrigger);
    });
  };
  const mqStack = window.matchMedia('(min-width: 700px)');
  const refreshStack = () => {
    if (mqStack.matches) buildStack(); else { stack.forEach(t => t.kill()); stack = []; gsap.set('.card-inner, .card-shade', { clearProps: 'all' }); }
    ScrollTrigger.refresh();
  };
  refreshStack();
  mqStack.addEventListener?.('change', refreshStack);
  motion.refreshStack = () => requestAnimationFrame(refreshStack);
  motion.refresh = () => ScrollTrigger.refresh();

  // Buttons lean towards the pointer.
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const magnets = fine.matches ? gsap.utils.toArray('.magnetic').map(el => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    const move = event => { const box = el.getBoundingClientRect(); x((event.clientX - box.left - box.width / 2) * 0.28); y((event.clientY - box.top - box.height / 2) * 0.38); };
    const leave = () => { x(0); y(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }) : [];

  // Images that load late change layout height; re-measure once everything is in.
  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener('load', onLoad);
  document.fonts?.ready.then(onLoad);

  return () => {
    window.removeEventListener('load', onLoad);
    mqStack.removeEventListener?.('change', refreshStack);
    magnets.forEach(off => off());
    stack.forEach(t => t.kill());
    mm.revert();
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
    motion.lenis = null;
    motion.refreshStack = () => {};
    motion.refresh = () => {};
  };
}
