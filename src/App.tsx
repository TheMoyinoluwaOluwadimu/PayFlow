import React, { useEffect, useRef, useState } from "react";
import PaymentDemo from "./PaymentDemo";
import { asset } from "./asset";
import { CashFlowChart, CountUp } from "./CashFlow";

const features = [
  ["29e3a.svg", "Free transfers", "Schedule recurring payments and never worry about hidden fees."],
  [
    "69a55.svg",
    "Multiple account",
    "Run multiple accounts under one roof and keep your funds organized.",
  ],
  [
    "0c9a3.svg",
    "Enterprise-Level Security",
    "Keep your money safe with MFA, bank-level encryption, and role-based permissions.",
  ],
];
const steps = [
  [
    "Open your account",
    "You can begin your journey in just a few minutes right from your dashboard.",
  ],
  [
    "Transfer your money",
    "Relocate funds from your current account to the Reserve account to optimize resources.",
  ],
  ["Watch it grow", "Earn stable returns while staying protected from market swings."],
];
const plans = [
  {
    name: "Free",
    icon: "7579b.svg",
    features: [
      "Send and receive payments instantly",
      "Basic invoicing tools",
      "1 connected bank account",
      "Real-time balance tracking",
      "Multi-currency support",
    ],
  },
  {
    name: "Starter",
    icon: "49aec.svg",
    features: [
      "Everything in the Free, plus:",
      "Multi-account management",
      "Automated recurring payments",
      "Instant withdrawals",
      "Priority customer support",
    ],
  },
  {
    name: "Enterprise plan",
    icon: "526bb.svg",
    features: [
      "Everything in Starter, plus:",
      "Dedicated account manager",
      "Advanced reporting & analytics",
      "Unlimited team members",
      "API access & integrations",
    ],
  },
];
const footerGroups = [
  ["Solution", "Small Business", "Freelancers", "Startups", "Enterprises"],
  ["Company", "About us", "Careers", "News", "Contact"],
  ["Learn", "Blog", "Newsletter", "Tutorials", "Support"],
  ["Legal", "Terms", "Privacy", "Cookies", "Licenses"],
];

function Logo({ mark = false }: { mark?: boolean }) {
  return (
    <span className={mark ? "logo-crop logo-mark" : "logo-crop"}>
      <img src={asset(mark ? "03203.png" : "d0a50.png")} alt="Payflow" />
    </span>
  );
}

export default function App() {
  const [annual, setAnnual] = useState(false);
  const [step, setStep] = useState(0);
  const [feat, setFeat] = useState(0);
  const swipeX = useRef<number | null>(null);
  const [featTouched, setFeatTouched] = useState(false);
  const goFeat = (n: number) => { setFeatTouched(true); setFeat((n + features.length) % features.length); };
  const [period, setPeriod] = useState("6 Months");
  const [replay, setReplay] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const stepArt = ["f25bc.png", "step2.png", "step3.png"];
  const artIdx = step;
  const open = (title: string) => {
    setSubmitted(false);
    setModal(title);
    dialog.current?.showModal();
  };
  const close = () => {
    dialog.current?.close();
    setModal("");
  };
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, [data-anim]')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return }
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.15 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const mq = matchMedia("(min-width: 901px)");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const g = gridRef.current, sp = spacerRef.current;
        if (!g || !sp || !mq.matches) return;
        const top = parseFloat(getComputedStyle(g).top) || 0;
        const r = sp.getBoundingClientRect();
        const p = (top + g.offsetHeight - r.top) / r.height;
        if (p <= 0 || p >= 1.2) return;
        setStep(p < 0.34 ? 0 : p < 0.67 ? 1 : 2);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal]);
  const nav = [
    ["Product", "#product"],
    ["Customer", "#customers"],
    ["Pricing", "#pricing"],
    ["Learn", "#learn"],
  ];

  return (
    <>
      <div className="intro-background">
        <header className="site-header">
          <a href="#" aria-label="Payflow home">
            <Logo />
          </a>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            {nav.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <div className="nav-actions">
              <button className="outline" onClick={() => { setMenuOpen(false); open("Log in"); }}>
                Log in
              </button>
              <button className="primary" onClick={() => { setMenuOpen(false); open("Sign Up"); }}>
                Sign Up
              </button>
            </div>
          </nav>
          <div className="header-actions">
            <button className="outline" onClick={() => open("Log in")}>
              Log in
            </button>
            <button className="primary" onClick={() => open("Sign Up")}>
              Sign Up
            </button>
          </div>
          <button
            className="menu-toggle outline"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </header>
        <main>
          <section className="hero page-width">
            <div className="hero-copy">
              <h1>
                <span>
                  Get paid <em>faster</em>,
                </span>
                <br />
                save automatically
                <br />
                all your pay.
              </h1>
              <p>
                Powerful tools for small businesses to automate invoicing,
                <br className="desktop-break" /> simplify payments, and keep cash flowing without
                stress.
              </p>
              <div className="hero-form">
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Your business email"
                  aria-label="Your business email"
                  onKeyDown={(e) => { if (e.key === "Enter") open("Get Started"); }}
                />
                <button className="primary hero-cta" onClick={() => open("Get Started")}>
                  Get Started
                  <svg className="cta-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 10L10 2M3.5 2H10V8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="hero-art">
              <PaymentDemo />
            </div>
          </section>
          <div className="trusted page-width" aria-label="Trusted by businesses">
            {["cae44.svg", "8de60.svg", "f638b.svg", "0d961.svg", "b3a68.svg"].map((src, i) => (
              <img
                key={src}
                src={asset(src)}
                alt={["Lyft", "Notion", "Stripe", "Etsy", "Uber Eats"][i]}
              />
            ))}
          </div>
          <section id="product" className="features page-width" data-anim>
            <div className="feature-heading">
              <div className="clip-x">
                <h2 className="slide-x">
                  A payment experience
                  <br />
                  built for growth.
                </h2>
              </div>
              <div className="clip-x second">
                <p className="slide-x">
                  A financial operating system designed to grow with your business, providing
                  essential tools to thrive in a changing marketplace.
                </p>
              </div>
            </div>
            <div className={`feature-carousel${featTouched ? " interacted" : ""}`}>
              <div
                className="feature-viewport"
                onTouchStart={(e) => { swipeX.current = e.touches[0].clientX; }}
                onTouchEnd={(e) => {
                  if (swipeX.current === null) return;
                  const dx = e.changedTouches[0].clientX - swipeX.current;
                  swipeX.current = null;
                  if (Math.abs(dx) > 40) goFeat(feat + (dx < 0 ? 1 : -1));
                }}
              >
                <div className="feature-grid" style={{ "--i": feat } as React.CSSProperties}>
                  {features.map(([icon, title, description], i) => (
                    <article key={title} className={feat === i ? "is-active" : ""} aria-label={`${i + 1} of ${features.length}`}>
                      <div className="feature-icon">
                        <img src={asset(icon)} alt="" />
                      </div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </article>
                  ))}
                </div>
              </div>
              <div className="feature-nav">
                <button className="feature-arrow" aria-label="Previous point" onClick={() => goFeat(feat - 1)}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M11 3.5L5.5 9L11 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="feature-dots" role="tablist" aria-label="Choose a point">
                  {features.map(([, title], i) => (
                    <button
                      key={title}
                      role="tab"
                      aria-selected={feat === i}
                      aria-label={title}
                      className={`feature-dot${feat === i ? " on" : ""}`}
                      onClick={() => goFeat(i)}
                    />
                  ))}
                </div>
                <button className="feature-arrow" aria-label="Next point" onClick={() => goFeat(feat + 1)}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M7 3.5L12.5 9L7 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </section>
          <section id="customers" className="benefits">
            <h2 className="reveal" style={{ "--d": "650ms", "--delay": "350ms", "--ease": "cubic-bezier(0,0,.58,1)" } as React.CSSProperties}>Why businesses prefer Payflow</h2>
            <div className="benefit-grid" data-anim>
              <article className="stat-card">
                <strong>5K+</strong>
                <p>
                  Already running seamlessly
                  <br />
                  on Payflow.
                </p>
              </article>
              <article className="withdraw-card">
                <img className="withdraw-decoration top" src={asset("32a20.svg")} alt="" />
                <h3>
                  Instantly withdraw your funds
                  <br />
                  at anytime
                </h3>
                <div className="transfer-graphic">
                  <Logo mark />
                  <img src={asset("03dac.svg")} alt="" />
                  <img src={asset("4ad2e.svg")} alt="Bank" />
                </div>
                <img className="withdraw-decoration bottom" src={asset("ee46f.svg")} alt="" />
              </article>
              <article className="cashflow-card">
                <div className="cashflow-copy">
                  <h3>Clear Cash Flow Insights</h3>
                  <p>Track payments and income with simple, real-time dashboards.</p>
                </div>
                <div className="chart">
                  <div className="chart-header">
                    <div>
                      <p>Summary</p>
                      <div className="chart-value">
                        <CountUp
                          value={period === "6 Months" ? 2420350 : period === "3 Months" ? 1280500 : 4840700}
                        />{" "}
                        <span>
                          <img src={asset("bf8fc.svg")} alt="Up" />
                          40%
                        </span>
                      </div>
                    </div>
                    <label className="sr-only" htmlFor="chart-period">
                      Chart period
                    </label>
                    <select
                      id="chart-period"
                      value={period}
                      onChange={(e) => { setPeriod(e.target.value); setReplay((n) => n + 1); }}
                    >
                      <option>3 Months</option>
                      <option>6 Months</option>
                      <option>12 Months</option>
                    </select>
                  </div>
                  <div className="chart-plot">
                    <CashFlowChart replay={replay} />
                  </div>
                  <div className="chart-months">
                    {(period === "3 Months"
                      ? ["Apr", "May", "Jun"]
                      : period === "12 Months"
                        ? ["Jan", "Mar", "May", "Jul", "Sep", "Dec"]
                        : ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
                    ).map((month) => (
                      <span key={month}>{month}</span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </section>
          <section id="learn" className="walkthrough page-width">
            <div className="section-heading reveal" style={{ "--d": "500ms", "--delay": "350ms", "--ease": "cubic-bezier(0,0,.58,1)" } as React.CSSProperties}>
              <h2>Let your money work for you.</h2>
              <p>Maximize your returns with a Reserve Account that generates yield.</p>
            </div>
            <div className="walkthrough-grid reveal" ref={gridRef} style={{ "--d": "500ms", "--delay": "350ms", "--ease": "cubic-bezier(0,0,.58,1)" } as React.CSSProperties}>
              <div className="walkthrough-art">
                {stepArt.map((name, i) => (
                  <img key={i} className={`step-art ${artIdx === i ? "on" : artIdx > i ? "past" : ""}`} src={asset(name)} alt={i === 0 ? "Add a team member to your card account" : ""} />
                ))}
                <img className={`drawn-arrow ${step === 0 ? "on" : ""}`} src={asset("e2cf3.svg")} alt="" />
              </div>
              <div className="steps">
                {steps.map(([title, description], index) => (
                  <div key={title} className={`step ${step === index ? "active" : ""}`}>
                    <button onClick={() => setStep(index)} aria-expanded={step === index}>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </button>
                    {index === 0 && (
                      <button className="text-cta" onClick={() => open("Get Started")}>
                        Get Started <img src={asset("39435.svg")} alt="" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="walkthrough-spacer" ref={spacerRef} aria-hidden="true" />
          </section>
          <section id="pricing" className="pricing-section">
            <div className="pricing-heading">
              <span className="eyebrow">Features</span>
              <h2 className="reveal" style={{ "--d": "700ms", "--delay": "400ms", "--ease": "cubic-bezier(0,0,.58,1)" } as React.CSSProperties}>
                Find the right plan for your
                <br className="desktop-break" /> business.
              </h2>
              <p className="reveal" style={{ "--d": "700ms", "--delay": "400ms", "--ease": "cubic-bezier(0,0,.58,1)" } as React.CSSProperties}>Simple, transparent pricing that grows with you. Try any plan free for 30 days.</p>
            </div>
            <div className="billing-toggle reveal" style={{ "--d": "700ms", "--delay": "400ms", "--ease": "cubic-bezier(0,0,.58,1)" } as React.CSSProperties} aria-label="Billing frequency">
              <button
                className={!annual ? "active" : ""}
                aria-pressed={!annual}
                onClick={() => setAnnual(false)}
              >
                Monthly billing
              </button>
              <button
                className={annual ? "active" : ""}
                aria-pressed={annual}
                onClick={() => setAnnual(true)}
              >
                Annual billing
              </button>
            </div>
            <div className="plan-grid page-width">
              {plans.map((plan, index) => (
                <article
                  key={plan.name}
                  className={`plan-card ${index === 1 ? "featured-plan" : ""}`}
                  data-anim
                  style={{ "--i": index } as React.CSSProperties}
                >
                  {index === 1 && (
                    <img className="plan-background" src={asset("a5300.svg")} alt="" />
                  )}
                  <div className="plan-content">
                    <div className={index === 2 ? "plan-icon enterprise-icon" : "plan-icon"}>
                      <img src={asset(plan.icon)} alt="" />
                    </div>
                    <h3>{plan.name}</h3>
                    <div className="price">
                      {index === 2 ? (
                        "Custom"
                      ) : (
                        <>
                          {index === 0 ? "$0" : "$20"}
                          <small>/month</small>
                        </>
                      )}
                    </div>
                    {index === 1 && (
                      <div className={`price-note${annual ? " show" : ""}`} aria-live="polite"><span>$192/year (save 20%)</span></div>
                    )}
                    <ul>
                      {plan.features.map((feature) => (
                        <li key={feature}>
                          <img src={asset(index === 1 ? "2867b.svg" : "ce285.svg")} alt="" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <button
                      className="plan-button"
                      onClick={() =>
                        open(index === 2 ? "Talk to our team" : `Get started with ${plan.name}`)
                      }
                    >
                      Get started
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="bottom-cta page-width" data-anim>
            <div className="cta-text"><div className="slide-x">
              <h2>
                Ready to take control
                <br />
                of your payments?
              </h2>
              <p>
                Start today and experience stress-free
                <br />
                cash flow management.
              </p>
            </div></div>
            <div className="bottom-actions">
              <button className="primary" onClick={() => open("Get Started")}>
                Get Started
              </button>
              <a className="outline" href="#product">
                Learn more <img src={asset("a7fc2.svg")} alt="" />
              </a>
            </div>
            <img className="cta-glow" src={asset("933c6.svg")} alt="" />
          </section>
        </main>
      </div>
      <footer className="site-footer page-width">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#" aria-label="Payflow home">
              <Logo />
            </a>
            <p>© Payflow 2025. All Rights Reserved.</p>
          </div>
          <div className="footer-groups">
            {footerGroups.map(([title, ...links]) => (
              <div key={title}>
                <h3>{title}</h3>
                {links.map((link) => (
                  <button
                    key={link}
                    onClick={() =>
                      title === "Solution"
                        ? document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })
                        : open(link)
                    }
                  >
                    {link}
                    {link === "Startups" && <span className="new-badge">New</span>}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>Built with care, moyin + SIM.</p>
          <div>
            {[
              ["4cb85.svg", "X", "https://x.com"],
              ["487f6.svg", "LinkedIn", "https://linkedin.com"],
              ["6c506.svg", "Facebook", "https://facebook.com"],
            ].map(([icon, name, href]) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}>
                <img src={asset(icon)} alt="" />
              </a>
            ))}
          </div>
        </div>
      </footer>
      <dialog
        ref={dialog}
        className="app-dialog"
        onCancel={close}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <button className="dialog-close" onClick={close} aria-label="Close dialog">
          ×
        </button>
        <Logo />
        <h2>{submitted ? "You’re all set to explore." : modal}</h2>
        {submitted ? (
          <>
            <p>
              This is an interactive Payflow preview. No account has been created and no information
              has been sent.
            </p>
            <button
              className="primary"
              onClick={() => {
                close();
                document.getElementById("product")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Payflow
            </button>
          </>
        ) : /started|Sign Up|Log in|team|Contact|Newsletter/i.test(modal) ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <p>
              {modal === "Log in"
                ? "Welcome back. Explore the Payflow sign-in experience."
                : "A simpler way to manage your business payments starts here."}
            </p>
            {modal !== "Log in" && (
              <label>
                Your name
                <input required name="name" autoComplete="name" placeholder="Alex Morgan" />
              </label>
            )}
            <label>
              Email address
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@business.com"
              />
            </label>
            {modal === "Log in" && (
              <label>
                Password
                <input
                  required
                  type="password"
                  minLength={8}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                />
              </label>
            )}
            <button className="primary" type="submit">
              {modal === "Log in" ? "Log in" : "Continue"}
            </button>
            <small>Interactive preview only. Your information is not stored or submitted.</small>
          </form>
        ) : (
          <>
            <p>
              {modal === "Support"
                ? "Need a hand? Explore how Payflow simplifies transfers, connected accounts, and business payments."
                : modal === "Tutorials"
                  ? "See how easy it is to open an account, transfer your money, and watch it grow."
                  : `${modal} information is not included in this design preview. Explore our product features and pricing to learn more about Payflow.`}
            </p>
            <a className="primary" href="#learn" onClick={close}>
              Explore how it works
            </a>
          </>
        )}
      </dialog>
    </>
  );
}
