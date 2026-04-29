'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ─── HERO ENTRANCE ───────────────────────────────────────────────
      gsap.set(['.hero-tag', '.hero-logo-wrap', '.hero-sub', '.hero-ctas'], { y: 30 });
      const tl = gsap.timeline({ delay: 0.2 });
      tl.to('.hero-tag',      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0)
        .to('.hero-logo-wrap', { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }, 0.15)
        .to('.hero-sub',       { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.35)
        .to('.hero-ctas',      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.5);

      // ─── NAV SCROLL SHRINK ────────────────────────────────────────────
      ScrollTrigger.create({
        start: 'top-=60',
        onEnter: () => document.getElementById('main-nav')?.classList.add('scrolled'),
        onLeaveBack: () => document.getElementById('main-nav')?.classList.remove('scrolled'),
      });

      // ─── SECTION 3D SCROLL ENTRANCE ──────────────────────────────────
      gsap.utils.toArray<HTMLElement>('section:not(#hero)').forEach((section) => {
        gsap.fromTo(section,
          {
            opacity: 0,
            rotateX: 5,
            y: 50,
            transformOrigin: 'center top',
          },
          {
            opacity: 1,
            rotateX: 0,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ─── STAGGER CARDS IN GRIDS ──────────────────────────────────────
      const cardGroups = [
        '.features-grid .feature-item',
        '.operator-cards .operator-card',
        '.tier-grid .tier-card',
        '.who-grid .who-row',
        '.steps-row .step',
      ];
      cardGroups.forEach((selector) => {
        const elements = gsap.utils.toArray<HTMLElement>(selector);
        if (!elements.length) return;
        gsap.fromTo(elements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: elements[0].closest('section') || elements[0],
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ─── GOLD RULE DRAW ANIMATION ─────────────────────────────────────
      gsap.utils.toArray<HTMLElement>('.gold-rule').forEach((rule) => {
        gsap.fromTo(rule,
          { scaleX: 0, transformOrigin: rule.classList.contains('left') ? 'left center' : 'center center' },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // ─── TRANSFORMATION COLUMNS SLIDE ────────────────────────────────
      const beforeCol = document.querySelector('.transform-col:not(.after)');
      const afterCol = document.querySelector('.transform-col.after');
      const arrow = document.querySelector('.transform-arrow');
      if (beforeCol && afterCol && arrow) {
        const trigger = { trigger: '#transformation', start: 'top 75%', toggleActions: 'play none none none' };
        gsap.fromTo(beforeCol, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: trigger });
        gsap.fromTo(arrow, { opacity: 0, scale: 0.5 }, { opacity: 0.6, scale: 1, duration: 0.6, delay: 0.3, ease: 'back.out(1.7)', scrollTrigger: trigger });
        gsap.fromTo(afterCol, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.8, delay: 0.15, ease: 'power3.out', scrollTrigger: trigger });
      }

      // ─── FAQ ACCORDION (GSAP height animation) ────────────────────────
      document.querySelectorAll<HTMLElement>('.faq-q').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-item') as HTMLElement;
          const answer = item.querySelector<HTMLElement>('.faq-a');
          const inner = item.querySelector<HTMLElement>('.faq-a-inner');
          if (!answer || !inner) return;

          const isOpen = item.classList.contains('open');

          document.querySelectorAll<HTMLElement>('.faq-item.open').forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove('open');
              const a = openItem.querySelector<HTMLElement>('.faq-a');
              if (a) gsap.to(a, { height: 0, duration: 0.35, ease: 'power2.inOut' });
            }
          });

          if (isOpen) {
            item.classList.remove('open');
            gsap.to(answer, { height: 0, duration: 0.35, ease: 'power2.inOut' });
          } else {
            item.classList.add('open');
            gsap.to(answer, { height: inner.offsetHeight, duration: 0.4, ease: 'power2.out' });
          }
        });
      });

      // ─── ECOSYSTEM TABS ───────────────────────────────────────────────
      const track = document.querySelector<HTMLElement>('.eco-swipe-track');
      const ecoWrap = document.querySelector<HTMLElement>('.eco-swipe-wrap');
      const panels = document.querySelectorAll<HTMLElement>('.eco-panel');
      const btns = document.querySelectorAll<HTMLElement>('.eco-tab-btn');
      let cur = 0, animating = false;

      function goTo(n: number) {
        if (n === cur || animating || !track || !ecoWrap) return;
        animating = true;
        const dir = n > cur ? 1 : -1;
        const panelWidth = ecoWrap.clientWidth;

        gsap.to(panels[cur], {
          rotateY: -30 * dir,
          scale: 0.92,
          opacity: 0,
          duration: 0.28,
          ease: 'power2.in',
          onComplete: () => {
            gsap.set(track, { x: -panelWidth * n });
            gsap.set(panels[n], { rotateY: 30 * dir, scale: 0.92, opacity: 0 });
            gsap.set(panels[cur], { rotateY: 0, scale: 1, opacity: 1 });
            cur = n;
            btns.forEach((b, i) => b.classList.toggle('active', i === n));
            gsap.to(panels[n], {
              rotateY: 0,
              scale: 1,
              opacity: 1,
              duration: 0.4,
              ease: 'power2.out',
              onComplete: () => { animating = false; },
            });
          },
        });
      }

      btns.forEach((btn) => {
        btn.addEventListener('click', () => goTo(parseInt(btn.dataset.tab || '0')));
      });

      if (track) {
        let startX = 0, startY = 0;
        track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
        track.addEventListener('touchend', (e) => {
          const dx = e.changedTouches[0].clientX - startX;
          const dy = e.changedTouches[0].clientY - startY;
          if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
            if (dx < 0 && cur < 2) goTo(cur + 1);
            if (dx > 0 && cur > 0) goTo(cur - 1);
          }
        }, { passive: true });
      }

      // ─── STEP NUMBERS PULSE ───────────────────────────────────────────
      gsap.utils.toArray<HTMLElement>('.step-num').forEach((num, i) => {
        gsap.fromTo(num,
          { borderColor: 'rgba(212,175,55,0.3)', boxShadow: '0 0 0px rgba(212,175,55,0)' },
          {
            borderColor: 'rgba(212,175,55,0.8)',
            boxShadow: '0 0 20px rgba(212,175,55,0.15)',
            duration: 1.2,
            delay: i * 0.15,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          }
        );
      });

      // ─── FINAL CTA GOLD GLOW ─────────────────────────────────────────
      const ctaBg = document.querySelector('#finalcta');
      if (ctaBg) {
        gsap.fromTo(ctaBg,
          { '--glow': '0.03' } as gsap.TweenVars,
          {
            scrollTrigger: { trigger: '#finalcta', start: 'top 80%', toggleActions: 'play none none none' },
            duration: 1.5,
            ease: 'power2.out',
          }
        );
      }

    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef}>
      {/* ── NAV ─────────────────────────────────── */}
      <nav id="main-nav">
        <a href="/" aria-label="Home">
          <Image src="/assets/logo.png" className="nav-logo" alt="Alston Black Advisory" width={120} height={36} />
        </a>
        <div className="nav-links">
          <a href="#ecosystem">System</a>
          <a href="#operators">Operators</a>
          <a href="#tiers">Access</a>
          <a href="#faq">FAQ</a>
          <a href="#finalcta" className="nav-cta">Book a Call</a>
        </div>
        <a href="#finalcta" className="nav-mobile-cta">Book a Call</a>
      </nav>

      {/* ── HERO ─────────────────────────────────── */}
      <section id="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-tag">Sales Operations System</div>
            <div className="hero-logo-wrap">
              <Image src="/assets/logo.png" className="hero-logo" alt="Alston Black Advisory" width={900} height={300} priority />
            </div>
            <p className="hero-sub">Community · Education · Opportunity · All in one ecosystem</p>
            <div className="hero-ctas">
              <a href="#tiers" className="btn-primary">Join Now / Apply →</a>
              <a href="#ecosystem" className="btn-ghost">Explore</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── WORKED WITH ──────────────────────────── */}
      <section id="workedwith">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Network</span>
            <div className="gold-rule"></div>
            <h2>Trusted By <em>Top Operators</em></h2>
            <p>Past clients, active partners, and people inside the network — building at the highest level.</p>
          </div>
        </div>
        <div className="partner-marquee-outer">
          <div className="partner-track">
            <div className="partner-card-img"><Image src="/assets/partner-5.png" alt="clavicular0" width={520} height={400} /></div>
            <div className="partner-card-img"><Image src="/assets/partner-1.png" alt="Justin Waller" width={520} height={400} /></div>
            <div className="partner-card-img"><Image src="/assets/partner-2.png" alt="Tino LaBoy" width={520} height={400} /></div>
            <div className="partner-card-img"><Image src="/assets/partner-3.png" alt="Bob Proctor" width={520} height={400} /></div>
            <div className="partner-card-img"><Image src="/assets/partner-4.png" alt="Arlin Moore" width={520} height={400} /></div>
            {/* Duplicated for seamless loop */}
            <div className="partner-card-img"><Image src="/assets/partner-5.png" alt="clavicular0" width={520} height={400} /></div>
            <div className="partner-card-img"><Image src="/assets/partner-1.png" alt="Justin Waller" width={520} height={400} /></div>
            <div className="partner-card-img"><Image src="/assets/partner-2.png" alt="Tino LaBoy" width={520} height={400} /></div>
            <div className="partner-card-img"><Image src="/assets/partner-3.png" alt="Bob Proctor" width={520} height={400} /></div>
            <div className="partner-card-img"><Image src="/assets/partner-4.png" alt="Arlin Moore" width={520} height={400} /></div>
          </div>
        </div>
      </section>

      {/* ── ECOSYSTEM ────────────────────────────── */}
      <section id="ecosystem">
        <div className="container">
          <div className="section-header">
            <span className="section-label">The System</span>
            <div className="gold-rule"></div>
            <h2>Built Different. <em>By Design.</em></h2>
          </div>
          <div className="eco-tabs">
            <div className="eco-tab-nav">
              <button className="eco-tab-btn active" data-tab="0">
                <span className="eco-tab-num">01</span>
                <span className="eco-tab-label">Community</span>
              </button>
              <button className="eco-tab-btn" data-tab="1">
                <span className="eco-tab-num">02</span>
                <span className="eco-tab-label">Education</span>
              </button>
              <button className="eco-tab-btn" data-tab="2">
                <span className="eco-tab-num">03</span>
                <span className="eco-tab-label">Opportunity</span>
              </button>
            </div>
            <div className="eco-swipe-wrap">
              <div className="eco-swipe-track">

                <div className="eco-panel" data-panel="0">
                  <div className="eco-panel-left">
                    <span className="eco-panel-tag">Layer 01</span>
                    <h3 className="eco-panel-title">Community Layer</h3>
                    <p className="eco-panel-desc">An environment where active operators surround you daily — not watchers.</p>
                    <ul className="eco-panel-list">
                      <li>Instagram group chats — Network, Reps, Offers</li>
                      <li>Engagement growth channels</li>
                      <li>Discord: VIP Network, Offers, Intros, Wins</li>
                    </ul>
                  </div>
                  <div className="eco-panel-right">
                    <div className="eco-pipeline">
                      <div className="eco-pipe-node eco-pipe-node--active">Community</div>
                      <div className="eco-pipe-node">Education</div>
                      <div className="eco-pipe-node">Opportunity</div>
                    </div>
                  </div>
                </div>

                <div className="eco-panel" data-panel="1">
                  <div className="eco-panel-left">
                    <span className="eco-panel-tag">Layer 02</span>
                    <h3 className="eco-panel-title">Education Engine</h3>
                    <p className="eco-panel-desc">Real execution methodology from operators generating right now — not theory dressed as curriculum.</p>
                    <ul className="eco-panel-list">
                      <li>Sales frameworks & processes</li>
                      <li>Objection handling scenarios</li>
                      <li>HTS scripts & mindset checklists</li>
                      <li>1:1 roleplay & mock call VC rooms</li>
                      <li>Shareable calendars</li>
                    </ul>
                  </div>
                  <div className="eco-panel-right">
                    <div className="eco-pipeline">
                      <div className="eco-pipe-node">Community</div>
                      <div className="eco-pipe-node eco-pipe-node--active">Education</div>
                      <div className="eco-pipe-node">Opportunity</div>
                    </div>
                  </div>
                </div>

                <div className="eco-panel" data-panel="2">
                  <div className="eco-panel-left">
                    <span className="eco-panel-tag">Layer 03</span>
                    <h3 className="eco-panel-title">Opportunity Hub</h3>
                    <p className="eco-panel-desc">Direct access to verified offer owners. No middlemen. No cold applications.</p>
                    <ul className="eco-panel-list">
                      <li>Inbound & outbound offers (B2B + B2C)</li>
                      <li>Daily opportunity alerts</li>
                      <li>Placement, resume & Loom guides</li>
                      <li>Done-for-you templates</li>
                    </ul>
                  </div>
                  <div className="eco-panel-right">
                    <div className="eco-pipeline">
                      <div className="eco-pipe-node">Community</div>
                      <div className="eco-pipe-node">Education</div>
                      <div className="eco-pipe-node eco-pipe-node--active">Opportunity</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO ──────────────────────────────────── */}
      <section id="who">
        <div className="container">
          <div>
            <span className="section-label">Who This Is For</span>
            <div className="gold-rule left"></div>
            <h2>Built for Every Stage of <em>the Operator Path</em></h2>
          </div>
          <div className="who-grid">
            <div className="who-row">
              <span className="who-arrow">→</span>
              <div className="who-text">
                <strong>Setters who want to close</strong>
                <span>Understand the full pipeline from first contact to cash collected.</span>
              </div>
            </div>
            <div className="who-row">
              <span className="who-arrow">→</span>
              <div className="who-text">
                <strong>Closers who want to run teams</strong>
                <span>Move beyond the solo performer ceiling. Build leverage.</span>
              </div>
            </div>
            <div className="who-row">
              <span className="who-arrow">→</span>
              <div className="who-text">
                <strong>Operators who want to control offers</strong>
                <span>Own the backend. Build infrastructure that generates without you.</span>
              </div>
            </div>
            <div className="who-row">
              <span className="who-arrow">→</span>
              <div className="who-text">
                <strong>Beginners who want a real entry</strong>
                <span>Skip the rep grind. Enter high-ticket with systems behind you.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRANSFORMATION ───────────────────────── */}
      <section id="transformation">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Transformation</span>
            <div className="gold-rule"></div>
            <h2>Before the System. <em>After the System.</em></h2>
          </div>
          <div className="transform-split">
            <div className="transform-col">
              <span className="transform-label">Before</span>
              <ul className="transform-list">
                <li>Random calls with no framework</li>
                <li>No pipeline or tracking</li>
                <li>No systems — running on instinct</li>
                <li>Inconsistent income</li>
                <li>Rep mindset, rep ceiling</li>
              </ul>
            </div>
            <div className="transform-arrow">→</div>
            <div className="transform-col after">
              <span className="transform-label">After</span>
              <ul className="transform-list">
                <li>Controlled pipeline with full visibility</li>
                <li>Managed teams generating independently</li>
                <li>Predictable, trackable revenue</li>
                <li>Offer-level authority</li>
                <li>Sales operator mindset</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT YOU GET ─────────────────────────── */}
      <section id="whatyouget">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Infrastructure</span>
            <div className="gold-rule"></div>
            <h2>What You Get <em>Access To</em></h2>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
              <div>
                <h4>Sales Infrastructure Systems</h4>
                <p>CRM setup, pipeline architecture, workflow automation built for scale.</p>
              </div>
            </div>
            <div className="feature-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              <div>
                <h4>Scripts & Frameworks</h4>
                <p>Battle-tested conversation architecture from operators generating now.</p>
              </div>
            </div>
            <div className="feature-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
              <div>
                <h4>Performance Tracking</h4>
                <p>Metrics that matter. KPIs, dashboards, and accountability frameworks.</p>
              </div>
            </div>
            <div className="feature-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              </svg>
              <div>
                <h4>Community & Advisors</h4>
                <p>Active operators available for feedback, deal reviews, and guidance.</p>
              </div>
            </div>
            <div className="feature-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <div>
                <h4>Real Opportunities</h4>
                <p>Job board and placement pathways into verified, high-ticket offers.</p>
              </div>
            </div>
            <div className="feature-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <div>
                <h4>Call Breakdowns</h4>
                <p>Live analysis of real sales calls — what worked, what didn&apos;t, why.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RESULTS ──────────────────────────────── */}
      <section id="results">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Results</span>
            <div className="gold-rule"></div>
            <h2>Numbers From <em>Inside the System</em></h2>
          </div>
        </div>
        <div className="marquee-outer">
          <div className="marquee-track">
            <div className="marquee-item"><Image src="/assets/proof-1.png" alt="Dashboard" width={480} height={280} /></div>
            <div className="marquee-item"><Image src="/assets/proof-2.png" alt="Earnings" width={480} height={280} /></div>
            <div className="marquee-item"><Image src="/assets/proof-3.png" alt="Revenue tracked" width={480} height={280} /></div>
            <div className="marquee-item"><Image src="/assets/proof-4.png" alt="Chart" width={480} height={280} /></div>
            <div className="marquee-item"><Image src="/assets/proof-5.png" alt="Revenue 30 days" width={480} height={280} /></div>
            {/* Duplicated for seamless loop */}
            <div className="marquee-item"><Image src="/assets/proof-1.png" alt="Dashboard" width={480} height={280} /></div>
            <div className="marquee-item"><Image src="/assets/proof-2.png" alt="Earnings" width={480} height={280} /></div>
            <div className="marquee-item"><Image src="/assets/proof-3.png" alt="Revenue tracked" width={480} height={280} /></div>
            <div className="marquee-item"><Image src="/assets/proof-4.png" alt="Chart" width={480} height={280} /></div>
            <div className="marquee-item"><Image src="/assets/proof-5.png" alt="Revenue 30 days" width={480} height={280} /></div>
          </div>
        </div>
      </section>

      {/* ── OPERATORS ────────────────────────────── */}
      <section id="operators">
        <Image src="/assets/logo.png" className="operators-bg-logo" alt="" aria-hidden="true" width={800} height={400} />
        <div className="container">
          <div className="section-header">
            <span className="section-label">The Operators</span>
            <div className="gold-rule"></div>
            <h2>Learn From Active Sales Operators — <em>Not Just Coaches</em></h2>
            <p>Every advisor is actively generating or managing revenue right now.</p>
          </div>
          <div className="operator-cards">
            <div className="operator-card">
              <span className="op-role">Growth Operator · Systems & Scale</span>
              <div className="op-name">James McAuley</div>
              <div className="op-stats">
                <span className="op-stat">8-figures generated for partners</span>
                <span className="op-stat">DFY sales management</span>
                <span className="op-stat">Talent acquisition specialist</span>
                <span className="op-stat">Backend infrastructure architect</span>
              </div>
            </div>
            <div className="operator-card">
              <span className="op-role">High-Ticket Closer · Revenue & Conversion</span>
              <div className="op-name">Jack McKague</div>
              <div className="op-stats">
                <span className="op-stat">7+ years in sales</span>
                <span className="op-stat">$1M+ cash collected</span>
                <span className="op-stat">Expert in objection handling</span>
                <span className="op-stat">Deep deal psychology</span>
              </div>
            </div>
            <div className="operator-card">
              <span className="op-role">Pipeline Operator · Acquisition & Revenue Systems</span>
              <div className="op-name">Fynn Guckes</div>
              <div className="op-stats">
                <span className="op-stat">5+ years in sales</span>
                <span className="op-stat">$500K+ cash collected</span>
                <span className="op-stat">Canada D2D rookie record holder</span>
                <span className="op-stat">Built and led teams generating $1M+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIERS ────────────────────────────────── */}
      <section id="tiers">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Access Tiers</span>
            <div className="gold-rule"></div>
            <h2>Choose Your <em>Level of Access</em></h2>
          </div>
          <div className="tier-grid">
            <div className="tier-card">
              <div className="tier-tag">Free Tier</div>
              <div className="tier-name">Community</div>
              <p className="tier-desc">Start building your network and get exposure to the system before committing.</p>
              <ul className="tier-items">
                <li>Private Discord access</li>
                <li>Basic training content</li>
                <li>Community accountability</li>
                <li>Temporary job board access</li>
              </ul>
              <a
                href="https://www.alstonblackadvisory.com/join?invitation_token=6caa17cb611b2ed9a9ec5cd3afbc2aeee5d9179f-dfe607de-2b69-4318-a6f4-c982222a31c3"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white"
              >Join Now →</a>
            </div>
            <div className="tier-card featured">
              <div className="tier-tag"><span className="tier-tag-badge">Most Popular</span></div>
              <div className="tier-name">VIP</div>
              <p className="tier-desc">Full access to the education engine, playbooks, and group operator calls.</p>
              <ul className="tier-items">
                <li>Full frameworks & scripts</li>
                <li>Complete training library</li>
                <li>Job board access</li>
                <li>Live group calls</li>
              </ul>
              <a
                href="https://www.alstonblackadvisory.com/join?invitation_token=7f46e432c3e7d6f9f056bd1842b7f68f16d03647-806d5476-c81f-484b-af5f-2c880dc9f430"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >Join VIP →</a>
            </div>
            <div className="tier-card">
              <div className="tier-tag">Elite Access</div>
              <div className="tier-name">1:1</div>
              <p className="tier-desc">Direct mentorship, placement assistance, and personalized systems for your offer.</p>
              <ul className="tier-items">
                <li>Direct operator mentorship</li>
                <li>Placement assistance</li>
                <li>Personalized performance audits</li>
                <li>Scaling system build-out</li>
              </ul>
              <a href="#finalcta" className="btn-white">Book a Call</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────── */}
      <section id="howitworks">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Process</span>
            <div className="gold-rule"></div>
            <h2>How It <em>Works</em></h2>
          </div>
          <div className="steps-row">
            <div className="step">
              <div className="step-num">01</div>
              <h4>Join</h4>
              <p>Access the community and orient yourself inside the system.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h4>Learn</h4>
              <p>Work through the frameworks, scripts, and operator playbooks.</p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h4>Plug In</h4>
              <p>Connect with active operators and the wider network.</p>
            </div>
            <div className="step">
              <div className="step-num">04</div>
              <h4>Get Placed</h4>
              <p>Access real opportunities through the job board and placement pathways.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────── */}
      <section id="faq">
        <div className="container">
          <div className="section-header">
            <span className="section-label">FAQ</span>
            <div className="gold-rule"></div>
            <h2>Common <em>Questions</em></h2>
          </div>
          <div className="faq-list">
            <div className="faq-item">
              <button className="faq-q">
                Do I need sales experience to join?
                <svg className="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">No. The system is built to onboard beginners into high-ticket sales with frameworks, scripts, and hands-on guidance from day one. If you&apos;re coachable and committed, experience is not a prerequisite.</div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                Is this beginner friendly?
                <svg className="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">Yes — but it&apos;s not a beginner course. It&apos;s a system that meets you where you are. Beginners get structured entry points. Experienced reps get operator-level frameworks they can apply immediately.</div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                Is this real training or just theory?
                <svg className="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">Every framework, script, and system inside this community has been deployed in live offers. The advisors are active — not retired. You&apos;re learning from operators currently generating, not from someone who used to.</div>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                How fast can I get started?
                <svg className="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">Immediately. Free Discord access is instant. VIP and 1:1 tiers are activated after a brief qualification step to ensure fit. Most members are inside and active within 24 hours of applying.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────── */}
      <section id="finalcta">
        <Image src="/assets/logo.png" className="cta-bg-logo" alt="" aria-hidden="true" width={600} height={300} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Next Step</span>
          <div className="gold-rule"></div>
          <h2 style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 16px' }}>
            Step Into Sales Leadership With <em>Systems Behind You</em>
          </h2>
          <p>Join operators building real revenue systems.</p>
          <div className="final-ctas">
            <a href="#tiers" className="btn-ghost">Join Free</a>
            <a href="#finalcta" className="btn-primary">Apply for 1:1</a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────── */}
      <footer>
        <Image src="/assets/logo.png" alt="Alston Black Advisory" width={80} height={28} />
        <p>© 2026 Alston Black Advisory · All rights reserved</p>
      </footer>
    </div>
  );
}
