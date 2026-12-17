import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Heart,
  Leaf,
  Menu,
  MessageCircle,
  MoonStar,
  PhoneCall,
  Send,
  Sparkles,
  Stars,
  X,
} from "lucide-react";

type FormState = "idle" | "sending" | "success" | "error";
const isStaticPreview = import.meta.env.VITE_STATIC_DEMO === "true";

const offerings = [
  {
    number: "01",
    icon: Stars,
    title: "Tarot readings",
    copy: "A thoughtful reading to explore the themes around you and find a little more space for your own intuition.",
    tag: "Personal guidance",
  },
  {
    number: "02",
    icon: MoonStar,
    title: "Numerology reports",
    copy: "A personal look at the meaning and patterns held in your numbers, with reflections you can carry into everyday life.",
    tag: "Made for you",
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Daily & monthly outlooks",
    copy: "Gentle, time-specific guidance to help you meet a new day or month with more intention and perspective.",
    tag: "Your personal rhythm",
  },
  {
    number: "04",
    icon: Heart,
    title: "Focused life reports",
    copy: "Bring a question about love, marriage, children, career, or another part of life that is on your mind.",
    tag: "Your question, your pace",
  },
];

const serviceOptions = [
  ["tarot", "Tarot reading"],
  ["numerology", "Numerology report"],
  ["forecast", "Daily or monthly report"],
  ["focused", "Focused report (love, marriage, career, etc.)"],
  ["live", "Live reading or telephone consultation"],
  ["healing", "Healing or meditation session"],
] as const;

type PricePackage = { name: string; detail: string; price: string; description: string };

const tarotPackages: PricePackage[] = [
  { name: "Quick clarity", detail: "15-minute reading", price: "₹399", description: "A short, focused reading for one question or current theme." },
  { name: "Personal reading", detail: "30-minute reading", price: "₹799", description: "Time to explore one life area with a little more room for reflection." },
  { name: "Extended reading", detail: "45-minute reading", price: "₹1,199", description: "A longer conversation for a broader question or several connected themes." },
];

const numerologyPackages: PricePackage[] = [
  { name: "Core numbers", detail: "Personal report", price: "₹399", description: "An accessible overview of your key numbers and the themes you would like to explore." },
  { name: "Personal year", detail: "Year-ahead report", price: "₹499", description: "A reflective look at your year cycle with month-by-month themes." },
  { name: "Life map", detail: "In-depth report", price: "₹799", description: "A wider personal reading across relationships, work, family, or another chosen area." },
];

const shortReports: PricePackage[] = [
  { name: "Daily insight", detail: "Brief numerology guidance", price: "₹49", description: "A small prompt for the day ahead." },
  { name: "Monthly outlook", detail: "Monthly numerology report", price: "₹199", description: "Themes and reflection prompts for the month." },
  { name: "Focused life-area report", detail: "Love, marriage, children, career & more", price: "From ₹299", description: "Ask about a single area that matters to you." },
];

function packageWhatsAppHref(item: PricePackage) {
  const priceLabel = item.price.startsWith("From ") ? item.price.toLowerCase() : `at ${item.price}`;
  const message = `Hi Anshika, I’d like to ask about the ${item.name} package listed ${priceLabel}. Please share the details and availability.`;
  return `https://wa.me/916306601890?text=${encodeURIComponent(message)}`;
}

function PackageCard({ item, category }: { item: PricePackage; category: string }) {
  return (
    <article className="price-card">
      <div className="price-card-kicker"><span>{item.detail}</span><span>{category}</span></div>
      <h4>{item.name}</h4>
      <p>{item.description}</p>
      <div className="price-card-bottom"><strong>{item.price}</strong><a className="price-card-link" href={packageWhatsAppHref(item)} target="_blank" rel="noopener noreferrer" aria-label={`Ask Anshika on WhatsApp about ${item.name}`}>Ask on WhatsApp <ArrowUpRight size={14} /></a></div>
    </article>
  );
}

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand-lockup${light ? " brand-lockup-light" : ""}`}>
      <svg className="brand-symbol" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="16.5" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".55" />
        <path d="M23.8 8.4a12.3 12.3 0 1 0 8 19.9 10.2 10.2 0 0 1-8-19.9Z" fill="currentColor" />
        <path d="M9 8v5M6.5 10.5h5M32.5 27.5v4M30.5 29.5h4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        <circle cx="14" cy="29" r=".9" fill="currentColor" />
      </svg>
      <span className="brand-name">COSMOVIEW</span>
    </span>
  );
}

export default function Home() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (formState === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    if (isStaticPreview) {
      const service = serviceOptions.find(([value]) => value === String(payload.service))?.[1] ?? String(payload.service);
      const message = [
        "Hi Anshika, I’d like to inquire about a Cosmoview consultation.",
        `Name: ${payload.name}`,
        `Contact: ${payload.contact}`,
        `Service: ${service}`,
        payload.focus ? `Area of focus: ${payload.focus}` : "",
        payload.format ? `Preferred format: ${payload.format}` : "",
        payload.message ? `Message: ${payload.message}` : "",
      ].filter(Boolean).join("\n");
      const whatsapp = window.open(`https://wa.me/916306601890?text=${encodeURIComponent(message)}`, "_blank");
      if (!whatsapp) {
        setFormState("error");
        return;
      }
      whatsapp.opener = null;
      setFormState("success");
      form.reset();
      return;
    }
    setFormState("sending");
    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Request could not be delivered");
      setFormState("success");
      form.reset();
    } catch {
      setFormState("error");
    }
  }

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <main>
      <div className="top-note"><span className="top-note-star">✦</span> A quieter space for clarity, reflection & renewal <span className="top-note-star">✦</span></div>
      <header className="site-header">
        <a className="brand-link" href="#home" aria-label="Cosmoview home"><BrandMark /></a>
        <button className="menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`main-nav${mobileMenuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Our services</a>
          <a href="#pricing" onClick={closeMenu}>Packages</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#healing" onClick={closeMenu}>Healing & meditation</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <a className="nav-cta" href="#consultation" onClick={closeMenu}>Request a session <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A little space to listen inward</p>
          <h1>Find your way<br />through the <em>stars.</em></h1>
          <p className="hero-description">Personal readings and mindful healing to help you meet life’s questions with a calmer heart and a clearer perspective.</p>
          <div className="hero-actions">
            <a href="#consultation" className="button button-primary">Find your reading <ArrowRight size={17} /></a>
            <a href="#services" className="text-link">Explore what we offer <ArrowDown size={15} /></a>
          </div>
          <div className="hero-note"><span className="mini-moon">☾</span><span>Gentle guidance. Your choices remain your own.</span></div>
        </div>
        <div className="hero-art" role="img" aria-label="A moonlit garden pond surrounded by soft botanical foliage">
          <img src={`${import.meta.env.BASE_URL}images/cosmoview-hero.webp`} alt="Moonlight resting over a quiet garden pond" />
          <div className="art-caption"><span>THE SPACE BETWEEN</span><span>MOONLIGHT & MEANING</span></div>
          <div className="hero-orbit" aria-hidden="true"><span>✦</span></div>
        </div>
        <div className="hero-side-note" aria-hidden="true">A MOMENT FOR YOU · EST. IN POSSIBILITY</div>
      </section>

      <section className="intro-strip" id="approach">
        <div className="intro-mark"><Sparkles size={22} strokeWidth={1.2} /></div>
        <p>There is no single map for the life you’re living.<br /><em>Let’s find a little more light along the way.</em></p>
        <span className="intro-rule" />
        <span className="intro-caption">A PERSONAL, REFLECTIVE PRACTICE</span>
      </section>

      <section className="services section-wrap" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Explore the possibilities</p>
            <h2>Guidance for the<br /><em>questions you carry.</em></h2>
          </div>
          <p className="section-intro">Every session begins with what matters to you. Choose a place to start, or share your own question and we’ll find the right offering together.</p>
        </div>
        <div className="service-list">
          {offerings.map(({ number, icon: Icon, title, copy, tag }) => (
            <article className="service-card" key={number}>
              <div className="service-card-top"><span className="service-number">{number}</span><Icon className="service-icon" size={24} strokeWidth={1.25} /></div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a className="service-more" href="#consultation" aria-label={`Ask about ${title}`}>{tag}<ArrowUpRight size={15} /></a>
            </article>
          ))}
        </div>
        <div className="session-ribbon">
          <div className="ribbon-icon"><PhoneCall size={20} strokeWidth={1.4} /></div>
          <div><p className="ribbon-label">A reading, wherever you are</p><p className="ribbon-copy">Ask about live sessions and consultations by telephone.</p></div>
          <a href="#consultation" className="ribbon-link">Let’s talk <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="pricing-section" id="pricing" aria-labelledby="pricing-title">
        <div className="pricing-inner">
          <div className="pricing-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> A gentle place to begin</p>
              <h2 id="pricing-title">Thoughtful guidance,<br /><em>clear prices.</em></h2>
            </div>
            <p>Choose a focused session or a written numerology report. These proposed introductory rates keep the first step approachable; Anshika will confirm the scope and final details before you book.</p>
          </div>

          <div className="pricing-group">
            <div className="pricing-group-heading"><span>01 / LIVE SESSION</span><h3>Tarot readings</h3></div>
            <div className="pricing-grid">
              {tarotPackages.map((item) => <PackageCard item={item} category="Tarot" key={item.name} />)}
            </div>
          </div>

          <div className="pricing-group">
            <div className="pricing-group-heading"><span>02 / PERSONAL REPORT</span><h3>Numerology</h3></div>
            <div className="pricing-grid">
              {numerologyPackages.map((item) => <PackageCard item={item} category="Numerology" key={item.name} />)}
            </div>
          </div>

          <div className="short-report-group">
            <div className="short-report-heading"><span>SMALLER WAYS TO CHECK IN</span><p>Daily, monthly & focused reports</p></div>
            <div className="short-report-grid">
              {shortReports.map((item) => (
                <article className="short-report-card" key={item.name}>
                  <div><h4>{item.name}</h4><p>{item.description}</p><span>{item.detail}</span></div>
                  <strong>{item.price}</strong>
                  <a href={packageWhatsAppHref(item)} target="_blank" rel="noopener noreferrer" aria-label={`Ask Anshika on WhatsApp about ${item.name}`}>Ask <ArrowUpRight size={14} /></a>
                </article>
              ))}
            </div>
          </div>

          <p className="pricing-note">INR is the reference currency. Online inquiries are welcome from anywhere; international clients can ask Anshika for a local-currency quote. Prices, session format and availability are confirmed before booking. WhatsApp opens a draft message—you choose whether to send it.</p>
        </div>
      </section>

      <section className="healing-section" id="healing">
        <div className="healing-image">
          <img src={`${import.meta.env.BASE_URL}images/cosmoview-healing.webp`} alt="A quiet woodland clearing for meditation and stillness" loading="lazy" />
          <span className="image-stamp"><Leaf size={16} /> RETURN TO YOURSELF</span>
        </div>
        <div className="healing-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Rest, reconnect, renew</p>
          <h2>Make room for<br /><em>stillness.</em></h2>
          <p>Alongside readings and reports, Cosmoview offers healing and meditation sessions designed to create a gentler moment in your day. Explore mindful practices and personal remedies as invitations to reflection—not promises or prescriptions.</p>
          <a className="button button-outline" href="#consultation">Ask about a session <ArrowRight size={17} /></a>
          <div className="healing-ornament" aria-hidden="true"><span>☾</span><i /> <span>✦</span></div>
        </div>
      </section>

      <section className="how-section">
        <div className="how-heading"><p className="eyebrow"><span className="eyebrow-line" /> Simply, thoughtfully</p><h2>A gentle beginning.</h2></div>
        <div className="how-steps">
          <div className="how-step"><span className="step-number">01</span><h3>Tell us what’s on your mind</h3><p>Share the kind of guidance you’re looking for, in as much or as little detail as feels right.</p></div>
          <div className="step-connector" aria-hidden="true"><span>✦</span></div>
          <div className="how-step"><span className="step-number">02</span><h3>{isStaticPreview ? "Send your WhatsApp inquiry" : "We’ll be in touch"}</h3><p>{isStaticPreview ? "Review the message in WhatsApp and tap Send. Anshika will reply to discuss a suitable next step." : "Cosmoview will follow up using the contact details you provide to discuss a suitable next step."}</p></div>
          <div className="step-connector" aria-hidden="true"><span>✦</span></div>
          <div className="how-step"><span className="step-number">03</span><h3>Choose a way to connect</h3><p>Explore a report, a live reading, a telephone consultation, or a restorative session.</p></div>
        </div>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="faq-inner">
          <div className="faq-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> A few things to know</p>
            <h2 id="faq-title">Tarot & numerology,<br /><em>made clear.</em></h2>
            <p>Curious about a reading or report? Here are a few helpful starting points.</p>
          </div>
          <div className="faq-list">
            <details className="faq-item" open>
              <summary>What happens in a tarot reading?<span className="faq-plus" aria-hidden="true" /></summary>
              <p>A tarot reading offers a reflective way to explore a question or situation. The cards can prompt new perspectives; the conversation is about possibilities, not a fixed script for your future.</p>
            </details>
            <details className="faq-item">
              <summary>Can tarot tell me exactly what will happen?<span className="faq-plus" aria-hidden="true" /></summary>
              <p>No reading can promise a particular outcome. Cosmoview approaches tarot as spiritual guidance for reflection and choice, while your decisions remain your own.</p>
            </details>
            <details className="faq-item">
              <summary>What is a numerology report?<span className="faq-plus" aria-hidden="true" /></summary>
              <p>It is a personalized interpretation of number patterns, shaped around the questions or life areas you would like to explore. Ask about the report’s scope when you get in touch.</p>
            </details>
            <details className="faq-item">
              <summary>What details do I need to request a numerology report?<span className="faq-plus" aria-hidden="true" /></summary>
              <p>Start by telling us which kind of report interests you. Anshika can explain what information is needed for that report before you share anything further. Please don’t include sensitive personal details in the inquiry form.</p>
            </details>
            <details className="faq-item">
              <summary>Can I ask about love, career, family, or another topic?<span className="faq-plus" aria-hidden="true" /></summary>
              <p>Yes. You can ask about love, marriage, children, career, or another aspect of life that matters to you. Share your area of focus in the consultation request.</p>
            </details>
            <details className="faq-item">
              <summary>How do I get started?<span className="faq-plus" aria-hidden="true" /></summary>
              <p>Send a consultation request and choose tarot, numerology, or a focused report. Anshika will follow up to discuss the next step; your inquiry does not book an appointment.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="consultation-section" id="consultation">
        <div className="consultation-aside">
          <p className="eyebrow"><span className="eyebrow-line" /> Your next step</p>
          <h2>Begin with<br /><em>a question.</em></h2>
          <p className="consultation-intro">Tell us what kind of support you’re seeking. We’ll be in touch to talk through the details—no pressure, just a conversation.</p>
          <div className="host-card"><span className="host-kicker">YOUR COSMOVIEW GUIDE</span><strong>Anshika Bhadauriya</strong><span className="host-contact">WhatsApp: <b>+91 6306601890</b></span></div>
          <a className="whatsapp-booking" href="https://wa.me/916306601890?text=Hi%20Anshika%2C%20I%27d%20like%20to%20inquire%20about%20booking%20a%20Cosmoview%20consultation." target="_blank" rel="noopener noreferrer">
            <MessageCircle size={19} aria-hidden="true" />
            <span>Book a consultation on WhatsApp<small>Start a direct inquiry with Anshika</small></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="whatsapp-note">WhatsApp opens your message as a draft. Tap Send to share it; your session is confirmed after Anshika replies.</p>
          <div className="aside-note"><MoonStar size={20} strokeWidth={1.4} /><span>Share only what feels comfortable. Please don’t include sensitive medical or financial details.</span></div>
          <div className="aside-flowers" aria-hidden="true"><span>✦</span><i /><span>☾</span></div>
        </div>
        <div className="form-panel">
          {formState === "success" ? (
            <div className="form-success" role="status"><CheckCircle2 size={34} strokeWidth={1.4} /><h3>{isStaticPreview ? "Your message is ready in WhatsApp." : "Your request has been received."}</h3><p>{isStaticPreview ? "Review the draft in WhatsApp and tap Send to share it with Anshika. It is only an inquiry, not a confirmed appointment." : "Thank you for reaching out. This is an inquiry, not a confirmed appointment; Cosmoview will follow up using the contact details you shared."}</p><button type="button" className="text-link" onClick={() => setFormState("idle")}>Send another request <ArrowRight size={15} /></button></div>
          ) : (
            <form className="consultation-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>CONSULTATION REQUEST</span><span className="form-required">* Required</span></div>
              <div className="form-row">
                <label className="field"><span>Your name <b>*</b></span><input name="name" autoComplete="name" maxLength={80} placeholder="How may we address you?" required /></label>
                <label className="field"><span>Email or phone <b>*</b></span><input name="contact" autoComplete="email" maxLength={160} placeholder="A way for us to reach you" required /></label>
              </div>
              <label className="field"><span>What would you like to explore? <b>*</b></span><span className="select-wrap"><select name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{serviceOptions.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select><ChevronDown size={16} /></span></label>
              <div className="form-row">
                <label className="field"><span>Area of focus <small>(optional)</small></span><input name="focus" maxLength={120} placeholder="Love, career, personal growth…" /></label>
                <label className="field"><span>How would you like to connect? <small>(optional)</small></span><span className="select-wrap"><select name="format" defaultValue=""><option value="">I’m open to suggestions</option><option value="Written report">Written report</option><option value="Live session">Live session</option><option value="Telephone call">Telephone call</option><option value="Healing or meditation session">Healing or meditation session</option></select><ChevronDown size={16} /></span></label>
              </div>
              <label className="field"><span>A little more about what you’re seeking <small>(optional)</small></span><textarea name="message" maxLength={1000} rows={3} placeholder="Share only what feels comfortable. Please avoid sensitive personal details." /></label>
              <label className="privacy-check"><input type="checkbox" name="consent" value="yes" required /><span>I agree to be contacted about this request. My details will be used only to respond to this inquiry.</span></label>
              <label className="honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" name="website" /></label>
              <button type="submit" className="button button-primary form-submit" disabled={formState === "sending"}><span>{formState === "sending" ? "Sending your request…" : "Send a consultation request"}</span><Send size={16} /></button>
              {formState === "error" && <p className="form-error" role="alert">We couldn’t send your request just now. Please try again in a moment.</p>}
              <p className="form-footnote">{isStaticPreview ? "This opens a WhatsApp draft. Tap Send to share it; your inquiry does not book or guarantee a session." : "Sending an inquiry does not book or guarantee a session. We’ll follow up with next steps."}</p>
            </form>
          )}
        </div>
      </section>

      <section className="disclaimer"><span className="disclaimer-mark">✦</span><p>Cosmoview offers spiritual and reflective guidance for personal exploration. Readings and predictions are not guarantees and are not a substitute for licensed medical, mental-health, legal, or financial advice. Your choices remain your own.</p></section>
      <footer className="site-footer"><a className="footer-brand" href="#home"><BrandMark light /></a><span className="footer-note">A little light for the path ahead.</span><a href="#consultation" className="footer-link">Make an inquiry <ArrowUpRight size={15} /></a><span className="copyright">© {new Date().getFullYear()} Cosmoview · Anshika Bhadauriya</span></footer>
    </main>
  );
}
