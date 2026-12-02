import type { Metadata } from "next";
import Image from "next/image";
import CopyHex from "@/components/CopyHex";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { DownloadIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { brandColors, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Brand guidelines",
  description: "How to use the Tooranto logo, colours, type and tagline.",
};

const logos = [
  { base: "tooranto-lockup-blue", name: "Primary lockup", use: "Default. Use on white or very light backgrounds.", w: 1389, h: 450, bg: "light" },
  { base: "tooranto-lockup-graphite", name: "Graphite lockup", use: "For one-colour print and serious, formal layouts.", w: 1389, h: 450, bg: "light" },
  { base: "tooranto-lockup-white", name: "Reversed lockup", use: "For Graphite or dark photo backgrounds.", w: 1389, h: 450, bg: "dark" },
  { base: "tooranto-mark-blue", name: "Circle mark", use: "App icon, social avatars, favicons and small spaces.", w: 508, h: 508, bg: "light" },
  { base: "tooranto-mark-graphite", name: "Graphite mark", use: "Avatar or stamp where blue would clash.", w: 508, h: 508, bg: "light" },
  { base: "tooranto-wordmark", name: "Wordmark", use: "Only where the mark already appears nearby.", w: 837, h: 156, bg: "light" },
] as const;

const typeScale = [
  { label: "Display", spec: "Archivo · Width 125 · Black 900 Italic · caps", sample: "Patna, get set.", cls: "ts-display" },
  { label: "Heading", spec: "Archivo · Width 118 · ExtraBold 800", sample: "Six ways to move.", cls: "ts-accent" },
  { label: "Subheading", spec: "Archivo · Width 112 · ExtraBold 800", sample: "Pick your ride", cls: "ts-h2" },
  { label: "Body", spec: "Archivo · Width 100 · Regular 400 · 16–18 px", sample: "Bike, auto and cab rides at fair prices, all in one app.", cls: "ts-body" },
  { label: "Label", spec: "Archivo · Width 100 · Bold 700 · 13 px", sample: "Launching soon in Patna", cls: "ts-caption" },
];

const voice = [
  { trait: "Friendly", do: "Your captain is 2 minutes away.", dont: "Driver allocation has been completed." },
  { trait: "Local", do: "Patna, get set.", dont: "Revolutionising urban mobility in Tier-2 India." },
  { trait: "Straight", do: "Fare shown before you book.", dont: "Transparent, dynamic pricing solutions*" },
];

const donts = [
  "Stretch, squash or tilt the logo",
  "Recolour the “t” or the circle",
  "Add shadows, outlines or glows",
  "Put the blue lockup on a blue background",
  "Rearrange the mark and the wordmark",
  "Place the logo over busy photos",
];

export default function BrandPage() {
  return (
    <>
      <Header startLight />
      <main id="main" className="brand-page">
        <section className="brand-hero">
          <div className="container">
            <p className="mono-label is-accent">● Brand guidelines · v1.0 · December 2026</p>
            <h1 className="brand-title">
              The Tooranto <em className="accent">brand.</em>
            </h1>
            <p className="section-sub">
              Everything you need to use our logo, colours, type and voice the right way. Clear, quick and made for{" "}
              {site.city}.
            </p>
            <nav className="brand-toc" aria-label="On this page">
              <a href="#logo">Logo</a>
              <a href="#colour">Colour</a>
              <a href="#type">Typography</a>
              <a href="#tagline">Tagline</a>
              <a href="#voice">Voice</a>
              <a href="#ui">UI elements</a>
            </nav>
          </div>
        </section>

        {/* Logo */}
        <section className="brand-section" id="logo">
          <div className="container">
            <Reveal className="brand-head">
              <span className="brand-num">01</span>
              <div>
                <h2 className="h2">Logo</h2>
                <p className="section-sub">
                  The circle mark pairs an orange “t” with a forward arrow and a white “o” with a motion arc. It
                  stands for getting going. Always use the supplied files, never redraw them.
                </p>
              </div>
            </Reveal>
            <div className="logo-grid">
              {logos.map((l, i) => (
                <Reveal key={l.base} delay={i * 60} className="logo-card" as="article">
                  <div className={`logo-stage ${l.bg === "dark" ? "is-dark" : ""}`}>
                    <Image
                      src={`/brand/${l.base}.svg`}
                      alt={l.name}
                      width={l.w}
                      height={l.h}
                      unoptimized
                      className={l.w === l.h ? "logo-img-square" : "logo-img-wide"}
                    />
                  </div>
                  <div className="logo-meta">
                    <div>
                      <h3 className="logo-name">{l.name}</h3>
                      <p className="logo-use">{l.use}</p>
                    </div>
                    <div className="logo-actions">
                      <a href={`/brand/${l.base}.svg`} download className="dl-pill" aria-label={`Download ${l.name} SVG`}>
                        <DownloadIcon size={14} /> SVG
                      </a>
                      <a href={`/brand/${l.base}.png`} download className="dl-pill" aria-label={`Download ${l.name} PNG`}>
                        <DownloadIcon size={14} /> PNG
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="rules-grid">
              <Reveal className="rule-card" as="article">
                <h3 className="rule-title">Clear space</h3>
                <div className="clearspace" aria-hidden="true">
                  <span className="clearspace-box">
                    <Image src="/brand/tooranto-mark-blue.svg" alt="" width={508} height={508} unoptimized className="clearspace-img" />
                  </span>
                </div>
                <p className="rule-text">
                  Keep space around the logo equal to half the circle&apos;s height. Nothing enters that zone: no text,
                  edges or other logos.
                </p>
              </Reveal>
              <Reveal className="rule-card" as="article" delay={80}>
                <h3 className="rule-title">Minimum size</h3>
                <div className="minsize" aria-hidden="true">
                  <div>
                    <Image src="/brand/tooranto-mark-blue.svg" alt="" width={24} height={24} unoptimized />
                    <span>24 px</span>
                  </div>
                  <div>
                    <Image src="/brand/tooranto-lockup-blue.svg" alt="" width={120} height={39} unoptimized />
                    <span>120 px</span>
                  </div>
                </div>
                <p className="rule-text">
                  Circle mark no smaller than 24 px on screen (8 mm in print). Lockup no narrower than 120 px (30 mm).
                </p>
              </Reveal>
              <Reveal className="rule-card is-dont" as="article" delay={160}>
                <h3 className="rule-title">Please don&apos;t</h3>
                <ul className="dont-list">
                  {donts.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Colour */}
        <section className="brand-section is-alt" id="colour">
          <div className="container">
            <Reveal className="brand-head">
              <span className="brand-num">02</span>
              <div>
                <h2 className="h2">Colour</h2>
                <p className="section-sub">
                  Blue carries the brand, Orange calls for action and Graphite keeps things readable. Click any value to
                  copy it.
                </p>
              </div>
            </Reveal>
            <div className="swatch-grid">
              {brandColors.map((c, i) => (
                <Reveal key={c.hex} delay={i * 60} className="swatch" as="article">
                  <div className="swatch-chip" style={{ background: c.hex }} />
                  <div className="swatch-body">
                    <h3 className="swatch-name">{c.name}</h3>
                    <div className="swatch-values">
                      <CopyHex value={c.hex} />
                      <span className="swatch-rgb">RGB {c.rgb}</span>
                    </div>
                    <p className="swatch-role">{c.role}</p>
                    <p className="swatch-note">{c.note}</p>
                    <code className="swatch-token">var({c.token})</code>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="ratio">
              <p className="ratio-title">Balance on a page</p>
              <div className="ratio-bar" aria-label="White 60%, Blue 25%, Navy 10%, Orange 5%">
                <span style={{ flex: 60 }} className="r-white">White 60%</span>
                <span style={{ flex: 25 }} className="r-blue">Blue 25%</span>
                <span style={{ flex: 10 }} className="r-graphite">Navy 10%</span>
                <span style={{ flex: 5 }} className="r-orange">5%</span>
              </div>
              <p className="rule-text">Orange works best in small doses: a button, a price, the “t”. Too much and it stops standing out.</p>
            </Reveal>
          </div>
        </section>

        {/* Typography */}
        <section className="brand-section" id="type">
          <div className="container">
            <Reveal className="brand-head">
              <span className="brand-num">03</span>
              <div>
                <h2 className="h2">Typography</h2>
                <p className="section-sub">
                  One variable family, Archivo, does everything. Stretch it wide and italic for headlines that feel like
                  speed, keep it normal width for reading. Noto Sans Devanagari for Hindi. Both are free on Google Fonts.
                </p>
              </div>
            </Reveal>
            <div className="type-specimen">
              <Reveal className="type-hero">
                <p className="type-aa" aria-label="Aa">
                  <span>A</span>
                  <span>a</span>
                </p>
                <div>
                  <p className="type-family">Archivo, wide and fast</p>
                  <p className="type-weights">Width 62–125 · Weight 100–900 · Roman &amp; Italic</p>
                  <p className="type-hindi" lang="hi">नोटो सान्स देवनागरी · पटना, तैयार हो जाइए।</p>
                </div>
              </Reveal>
              <div className="type-scale">
                {typeScale.map((t, i) => (
                  <Reveal key={t.label} delay={i * 50} className="type-row">
                    <div className="type-row-meta">
                      <span className="type-row-label">{t.label}</span>
                      <span className="type-row-spec">{t.spec}</span>
                    </div>
                    <p className={t.cls}>{t.sample}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tagline */}
        <section className="brand-section is-alt" id="tagline">
          <div className="container">
            <Reveal className="brand-head">
              <span className="brand-num">04</span>
              <div>
                <h2 className="h2">Tagline</h2>
                <p className="section-sub">
                  “GET • SET • GO” is how every Tooranto trip feels: get your pickup, set your ride, go. Always set in
                  capitals, bold italic, with orange dots between the words.
                </p>
              </div>
            </Reveal>
            <div className="tagline-demos">
              <Reveal className="tagline-demo">
                <p className="tagline tagline-xl">
                  GET <span>•</span> SET <span>•</span> GO
                </p>
                <p className="rule-text">On light: Blue words, Orange dots.</p>
              </Reveal>
              <Reveal className="tagline-demo is-dark" delay={100}>
                <p className="tagline tagline-xl tagline-on-dark">
                  GET <span>•</span> SET <span>•</span> GO
                </p>
                <p className="rule-text is-light">On dark: White words, Orange dots.</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Voice */}
        <section className="brand-section" id="voice">
          <div className="container">
            <Reveal className="brand-head">
              <span className="brand-num">05</span>
              <div>
                <h2 className="h2">Voice</h2>
                <p className="section-sub">
                  We talk like a helpful friend from Patna: warm, short and clear. If a rider can&apos;t understand it in
                  one glance at a traffic signal, rewrite it.
                </p>
              </div>
            </Reveal>
            <div className="voice-grid">
              {voice.map((v, i) => (
                <Reveal key={v.trait} delay={i * 80} className="voice-card" as="article">
                  <h3 className="voice-trait">{v.trait}</h3>
                  <p className="voice-do">
                    <span>Say</span>“{v.do}”
                  </p>
                  <p className="voice-dont">
                    <span>Not</span>“{v.dont}”
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* UI */}
        <section className="brand-section is-alt" id="ui">
          <div className="container">
            <Reveal className="brand-head">
              <span className="brand-num">06</span>
              <div>
                <h2 className="h2">UI elements</h2>
                <p className="section-sub">Bright and open by day, deep navy by night. Rounded panels, pills for every action.</p>
              </div>
            </Reveal>
            <Reveal className="ui-demo">
              <div className="ui-row">
                <span className="pill pill-accent pill-lg">Book ride</span>
                <span className="pill pill-ink">Join waitlist</span>
                <span className="pill pill-outline">Learn more</span>
              </div>
              <div className="ui-specs">
                <div><strong>Primary button</strong><span>Signal Orange with Navy text (5.6:1), full pill</span></div>
                <div><strong>Secondary button</strong><span>Navy or white, full pill</span></div>
                <div><strong>Card radius</strong><span>32 px panels · 22 px cards · 999 px pills</span></div>
                <div><strong>Spacing</strong><span>4 px base grid: 8, 12, 16, 24, 32, 48, 72</span></div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
