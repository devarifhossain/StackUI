// ─────────────────────────────────────────────────────────────────────────────
// Stack UI catalogue registry
// Every entry = metadata + a live Demo component + the EXACT source file the
// visitor copies (imported with Vite `?raw`, so preview and copy can never drift).
//
// To add a block: drop a self-contained .jsx in src/blocks/<group>/, import it
// here (component + ?raw code), and add one entry below. It instantly gets a
// preview page, a code tab, copy/download buttons and search visibility.
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from 'react';

import AppearOnScroll from '../blocks/reveal/AppearOnScroll.jsx';
import appearCode from '../blocks/reveal/AppearOnScroll.jsx?raw';
import TextFillOnScroll from '../blocks/text/TextFillOnScroll.jsx';
import textFillCode from '../blocks/text/TextFillOnScroll.jsx?raw';
import Marquee from '../blocks/marquee/Marquee.jsx';
import marqueeCode from '../blocks/marquee/Marquee.jsx?raw';
import MagneticButton from '../blocks/buttons/MagneticButton.jsx';
import magneticCode from '../blocks/buttons/MagneticButton.jsx?raw';
import ArrowButton from '../blocks/buttons/ArrowButton.jsx';
import arrowCode from '../blocks/buttons/ArrowButton.jsx?raw';
import ExpandButton from '../blocks/buttons/ExpandButton.jsx';
import expandCode from '../blocks/buttons/ExpandButton.jsx?raw';
import AuroraBackground from '../blocks/backgrounds/AuroraBackground.jsx';
import auroraCode from '../blocks/backgrounds/AuroraBackground.jsx?raw';
import GridLinesBackground from '../blocks/backgrounds/GridLinesBackground.jsx';
import gridCode from '../blocks/backgrounds/GridLinesBackground.jsx?raw';
import FloatingNavbar from '../blocks/navbar/FloatingNavbar.jsx';
import navbarCode from '../blocks/navbar/FloatingNavbar.jsx?raw';
import Accordion from '../blocks/display/Accordion.jsx';
import accordionCode from '../blocks/display/Accordion.jsx?raw';
import PercentLoader from '../blocks/loaders/PercentLoader.jsx';
import percentCode from '../blocks/loaders/PercentLoader.jsx?raw';
import WordsLoader from '../blocks/loaders/WordsLoader.jsx';
import wordsCode from '../blocks/loaders/WordsLoader.jsx?raw';
import HeroSplit from '../blocks/sections/HeroSplit.jsx';
import heroCode from '../blocks/sections/HeroSplit.jsx?raw';
import FeaturesBento from '../blocks/sections/FeaturesBento.jsx';
import bentoCode from '../blocks/sections/FeaturesBento.jsx?raw';
import StickyStackCards from '../blocks/cards/StickyStackCards.jsx';
import stickyCode from '../blocks/cards/StickyStackCards.jsx?raw';
import PricingCards from '../blocks/sections/PricingCards.jsx';
import pricingCode from '../blocks/sections/PricingCards.jsx?raw';
import TestimonialMarquee from '../blocks/sections/TestimonialMarquee.jsx';
import testimonialCode from '../blocks/sections/TestimonialMarquee.jsx?raw';
import CtaPanel from '../blocks/sections/CtaPanel.jsx';
import ctaCode from '../blocks/sections/CtaPanel.jsx?raw';
import SiteFooter from '../blocks/sections/SiteFooter.jsx';
import footerCode from '../blocks/sections/SiteFooter.jsx?raw';
import AboutStatement from '../blocks/sections/AboutStatement.jsx';
import aboutCode from '../blocks/sections/AboutStatement.jsx?raw';
import HeroCentered from '../blocks/sections/HeroCentered.jsx';
import heroCenteredCode from '../blocks/sections/HeroCentered.jsx?raw';
import HeroImageOverlay from '../blocks/sections/HeroImageOverlay.jsx';
import heroOverlayCode from '../blocks/sections/HeroImageOverlay.jsx?raw';
import FeaturesAlternating from '../blocks/sections/FeaturesAlternating.jsx';
import featuresAltCode from '../blocks/sections/FeaturesAlternating.jsx?raw';
import FeaturesIconGrid from '../blocks/sections/FeaturesIconGrid.jsx';
import featuresIconCode from '../blocks/sections/FeaturesIconGrid.jsx?raw';
import AboutSplit from '../blocks/sections/AboutSplit.jsx';
import aboutSplitCode from '../blocks/sections/AboutSplit.jsx?raw';
import TestimonialSpotlight from '../blocks/sections/TestimonialSpotlight.jsx';
import testimonialSpotCode from '../blocks/sections/TestimonialSpotlight.jsx?raw';
import FooterMinimal from '../blocks/sections/FooterMinimal.jsx';
import footerMinCode from '../blocks/sections/FooterMinimal.jsx?raw';
import ContactSplit from '../blocks/sections/ContactSplit.jsx';
import contactSplitCode from '../blocks/sections/ContactSplit.jsx?raw';
import ContactBar from '../blocks/sections/ContactBar.jsx';
import contactBarCode from '../blocks/sections/ContactBar.jsx?raw';
import ProductGrid from '../blocks/sections/ProductGrid.jsx';
import productGridCode from '../blocks/sections/ProductGrid.jsx?raw';
import ProductShowcase from '../blocks/sections/ProductShowcase.jsx';
import productShowCode from '../blocks/sections/ProductShowcase.jsx?raw';
import FaqSplit from '../blocks/sections/FaqSplit.jsx';
import faqSplitCode from '../blocks/sections/FaqSplit.jsx?raw';
import PricingComparison from '../blocks/sections/PricingComparison.jsx';
import pricingCompCode from '../blocks/sections/PricingComparison.jsx?raw';
import TeamGrid from '../blocks/sections/TeamGrid.jsx';
import teamGridCode from '../blocks/sections/TeamGrid.jsx?raw';
import TeamOverlay from '../blocks/sections/TeamOverlay.jsx';
import teamOverlayCode from '../blocks/sections/TeamOverlay.jsx?raw';
import MetricsBand from '../blocks/sections/MetricsBand.jsx';
import metricsCode from '../blocks/sections/MetricsBand.jsx?raw';
import StatementMarquee from '../blocks/sections/StatementMarquee.jsx';
import statementMarqueeCode from '../blocks/sections/StatementMarquee.jsx?raw';
import BlogCards from '../blocks/sections/BlogCards.jsx';
import blogCode from '../blocks/sections/BlogCards.jsx?raw';
import MenuOverlay from '../blocks/sections/MenuOverlay.jsx';
import menuOverlayCode from '../blocks/sections/MenuOverlay.jsx?raw';
import SocialProofBar from '../blocks/sections/SocialProofBar.jsx';
import socialProofCode from '../blocks/sections/SocialProofBar.jsx?raw';
import HeroShowcaseRail from '../blocks/sections/HeroShowcaseRail.jsx';
import heroRailCode from '../blocks/sections/HeroShowcaseRail.jsx?raw';
import FeaturesStickyShowcase from '../blocks/sections/FeaturesStickyShowcase.jsx';
import featuresStickyCode from '../blocks/sections/FeaturesStickyShowcase.jsx?raw';
import FeaturesComparison from '../blocks/sections/FeaturesComparison.jsx';
import featuresCompCode from '../blocks/sections/FeaturesComparison.jsx?raw';
import AboutValues from '../blocks/sections/AboutValues.jsx';
import aboutValuesCode from '../blocks/sections/AboutValues.jsx?raw';
import TestimonialGrid from '../blocks/sections/TestimonialGrid.jsx';
import testimonialGridCode from '../blocks/sections/TestimonialGrid.jsx?raw';
import FooterBrand from '../blocks/sections/FooterBrand.jsx';
import footerBrandCode from '../blocks/sections/FooterBrand.jsx?raw';
import ContactCentered from '../blocks/sections/ContactCentered.jsx';
import contactCenteredCode from '../blocks/sections/ContactCentered.jsx?raw';
import ProductCollection from '../blocks/sections/ProductCollection.jsx';
import productCollCode from '../blocks/sections/ProductCollection.jsx?raw';
import FaqTwoColumn from '../blocks/sections/FaqTwoColumn.jsx';
import faqTwoCode from '../blocks/sections/FaqTwoColumn.jsx?raw';
import PricingSingle from '../blocks/sections/PricingSingle.jsx';
import pricingSingleCode from '../blocks/sections/PricingSingle.jsx?raw';
import TeamList from '../blocks/sections/TeamList.jsx';
import teamListCode from '../blocks/sections/TeamList.jsx?raw';
import MetricsCards from '../blocks/sections/MetricsCards.jsx';
import metricsCardsCode from '../blocks/sections/MetricsCards.jsx?raw';
import BlogList from '../blocks/sections/BlogList.jsx';
import blogListCode from '../blocks/sections/BlogList.jsx?raw';
import StatementSplit from '../blocks/sections/StatementSplit.jsx';
import statementSplitCode from '../blocks/sections/StatementSplit.jsx?raw';
import ButtonBounce from '../blocks/buttons/ButtonBounce.jsx';
import bounceCode from '../blocks/buttons/ButtonBounce.jsx?raw';
import ButtonFill from '../blocks/buttons/ButtonFill.jsx';
import fillCode from '../blocks/buttons/ButtonFill.jsx?raw';
import ButtonTextLink from '../blocks/buttons/ButtonTextLink.jsx';
import textLinkCode from '../blocks/buttons/ButtonTextLink.jsx?raw';
import NavbarCentered from '../blocks/navbar/NavbarCentered.jsx';
import navbarCenteredCode from '../blocks/navbar/NavbarCentered.jsx?raw';
import NavbarDropdown from '../blocks/navbar/NavbarDropdown.jsx';
import navbarDropdownCode from '../blocks/navbar/NavbarDropdown.jsx?raw';
import NoiseOverlay from '../blocks/backgrounds/NoiseOverlay.jsx';
import noiseCode from '../blocks/backgrounds/NoiseOverlay.jsx?raw';
import SpinnerLoader from '../blocks/loaders/SpinnerLoader.jsx';
import spinnerCode from '../blocks/loaders/SpinnerLoader.jsx?raw';
import ProgressLoader from '../blocks/loaders/ProgressLoader.jsx';
import progressCode from '../blocks/loaders/ProgressLoader.jsx?raw';
import HeroBillboard from '../blocks/sections/HeroBillboard.jsx';
import heroBillboardCode from '../blocks/sections/HeroBillboard.jsx?raw';
import HeroTestimonial from '../blocks/sections/HeroTestimonial.jsx';
import heroTestimonialCode from '../blocks/sections/HeroTestimonial.jsx?raw';
import FeaturesMediaGrid from '../blocks/sections/FeaturesMediaGrid.jsx';
import featuresMediaCode from '../blocks/sections/FeaturesMediaGrid.jsx?raw';
import FeaturesTimeline from '../blocks/sections/FeaturesTimeline.jsx';
import featuresTimelineCode from '../blocks/sections/FeaturesTimeline.jsx?raw';
import AboutGallery from '../blocks/sections/AboutGallery.jsx';
import aboutGalleryCode from '../blocks/sections/AboutGallery.jsx?raw';
import TestimonialRatings from '../blocks/sections/TestimonialRatings.jsx';
import testimonialRatingsCode from '../blocks/sections/TestimonialRatings.jsx?raw';
import FooterNewsletter from '../blocks/sections/FooterNewsletter.jsx';
import footerNewsCode from '../blocks/sections/FooterNewsletter.jsx?raw';
import ContactInfoCards from '../blocks/sections/ContactInfoCards.jsx';
import contactInfoCode from '../blocks/sections/ContactInfoCards.jsx?raw';
import ProductRail from '../blocks/sections/ProductRail.jsx';
import productRailCode from '../blocks/sections/ProductRail.jsx?raw';
import FaqHighlight from '../blocks/sections/FaqHighlight.jsx';
import faqHighlightCode from '../blocks/sections/FaqHighlight.jsx?raw';
import WordReveal from '../blocks/text/WordReveal.jsx';
import wordRevealCode from '../blocks/text/WordReveal.jsx?raw';
import HorizontalScroll from '../blocks/scroll/HorizontalScroll.jsx';
import hScrollCode from '../blocks/scroll/HorizontalScroll.jsx?raw';
import CursorTrail from '../blocks/cursor/CursorTrail.jsx';
import cursorTrailCode from '../blocks/cursor/CursorTrail.jsx?raw';
import TiltCard from '../blocks/cards/TiltCard.jsx';
import tiltCode from '../blocks/cards/TiltCard.jsx?raw';
import ShuffleCards from '../blocks/cards/ShuffleCards.jsx';
import shuffleCode from '../blocks/cards/ShuffleCards.jsx?raw';
import ScrollParallaxImage from '../blocks/scroll/ScrollParallaxImage.jsx';
import parallaxCode from '../blocks/scroll/ScrollParallaxImage.jsx?raw';
import AnimatedCounter from '../blocks/micro/AnimatedCounter.jsx';
import counterCode from '../blocks/micro/AnimatedCounter.jsx?raw';
import ConfettiBurst from '../blocks/micro/ConfettiBurst.jsx';
import confettiCode from '../blocks/micro/ConfettiBurst.jsx?raw';

// ── Demo wrappers (preview-only sugar around the real block) ─────────────────
function Replay({ children, height = 320 }) {
  const [key, setKey] = useState(0);
  return (
    <div className="w-full">
      <div key={key} style={{ minHeight: height }}>{children}</div>
      <div className="flex justify-center pb-5">
        <button
          type="button"
          onClick={() => setKey((k) => k + 1)}
          className="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-900 hover:text-neutral-900"
        >
          ↻ Replay
        </button>
      </div>
    </div>
  );
}

const logoNames = ['Northwind', 'Arcadia', 'Helios', 'Kite', 'Mono', 'Vertex'];

function KitDemo({ vars, mode }) {
  const dark = mode === 'dark';
  return (
    <div
      className="grid gap-3 p-6 sm:grid-cols-[1.2fr_1fr]"
      style={{ background: vars['--background'], color: vars['--foreground'] }}
    >
      <div className="rounded-2xl border p-6" style={{ background: vars['--card'], borderColor: vars['--border'] }}>
        <p className="text-xs uppercase tracking-[0.25em] opacity-60">Kit palette · {mode}</p>
        <p className="mt-3 text-2xl font-light tracking-tight">One token set, every block re-skinned.</p>
        <span className="mt-5 inline-block rounded-full px-5 py-2 text-sm font-medium" style={{ background: vars['--primary'], color: vars['--primary-foreground'] }}>
          Primary button
        </span>{' '}
        <span className="inline-block rounded-full px-5 py-2 text-sm font-medium" style={{ background: vars['--accent'], color: vars['--accent-foreground'] }}>
          Accent
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {['--background', '--foreground', '--card', '--primary', '--secondary', '--muted', '--accent', '--deep'].map((k) => (
          <div key={k} className="overflow-hidden rounded-xl border" style={{ borderColor: vars['--border'] }}>
            <div className="h-10" style={{ background: vars[k] }} />
            <p className="truncate bg-white px-1.5 py-1 font-mono text-[9px] text-neutral-600">{k}</p>
          </div>
        ))}
      </div>
      <p className="text-[11px] opacity-70 sm:col-span-2">
        Copy the CSS → paste it on <code className="font-mono">:root</code> in your app → every block that reads these variables updates instantly.
      </p>
    </div>
  );
}

function kitCode(name, vars) {
  const body = Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return `/* ${name} — paste onto :root in your global CSS */
:root {
${body}
}`;
}

// ── Taxonomy (targets mirror the Webild catalogue analysed in WEBILD-ANALYSIS.md) ──
export const SECTION_TYPES = [
  { id: 'hero', title: 'Hero', target: 37 },
  { id: 'features', title: 'Features', target: 33 },
  { id: 'about', title: 'About', target: 18 },
  { id: 'testimonial', title: 'Testimonial', target: 12 },
  { id: 'footer', title: 'Footer', target: 11 },
  { id: 'contact', title: 'Contact', target: 10 },
  { id: 'product', title: 'Product', target: 8 },
  { id: 'faq', title: 'FAQ', target: 6 },
  { id: 'pricing', title: 'Pricing', target: 6 },
  { id: 'team', title: 'Team', target: 5 },
  { id: 'metrics', title: 'Metrics', target: 3 },
  { id: 'statement', title: 'Statement', target: 3 },
  { id: 'blog', title: 'Blog', target: 2 },
  { id: 'menu', title: 'Menu', target: 1 },
  { id: 'social-proof', title: 'Social Proof', target: 1 },
];

export const COMPONENT_GROUPS = [
  { id: 'backgrounds', title: 'Backgrounds', target: 11 },
  { id: 'buttons', title: 'Buttons', target: 12 },
  { id: 'navbars', title: 'Navbars', target: 10 },
  { id: 'display', title: 'Display', target: 6 },
];

export const CATALOGUES = [
  { id: 'sections', title: 'Sections', href: '/catalog/sections', target: 156, blurb: 'Full-page building blocks — hero, features, pricing, footer and everything between.' },
  { id: 'components', title: 'Components', href: '/catalog/components', target: 39, blurb: 'Small, focused primitives: buttons, backgrounds, navbars, accordions and more.' },
  { id: 'animation', title: 'Animation', href: '/catalog/animation', target: 45, blurb: 'Scroll reveals, marquees, sticky stacks and cursor effects. React-only, low perf cost.' },
  { id: 'loaders', title: 'Loaders', href: '/catalog/loaders', target: 16, blurb: 'Intro and loading screens that exit as elegantly as they enter.' },
  { id: 'kits', title: 'Kits & Palettes', href: '/catalog/kits', target: 61, blurb: 'CSS-variable palettes that re-skin every block at once. One copy, whole new look.' },
];

const NO_DEPS = [];
const REACT_ONLY = ['react'];

// ── The catalogue ─────────────────────────────────────────────────────────────
export const ITEMS = [
  // Sections
  {
    id: 'hero-split', name: 'HeroSplit', title: 'Hero — Split with stats & logos', kind: 'section', category: 'hero',
    description: 'Big statement left, visual card right, stats row and a client logo strip. The workhorse hero.',
    tags: ['hero', 'split', 'stats', 'logos', 'reveal'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: heroCode, codeFile: 'HeroSplit.jsx',
    usage: `import HeroSplit from './components/HeroSplit.jsx';\n\n<HeroSplit\n  title="Websites that feel inevitable."\n  highlight="inevitable."\n/>`,
    props: [
      { name: 'title', type: 'string', def: '"Websites that feel inevitable."', desc: 'Headline text. The `highlight` substring renders in italic serif.' },
      { name: 'stats', type: '{ value, label }[]', def: '3 defaults', desc: 'Stats row under the CTAs.' },
      { name: 'logos', type: 'string[]', def: '6 names', desc: 'Logo strip under the hero.' },
      { name: 'image', type: 'string (URL)', def: 'Unsplash photo', desc: 'Right-side visual.' },
    ],
    Demo: () => <HeroSplit />,
  },
  {
    id: 'features-bento', name: 'FeaturesBento', title: 'Features — Bento grid', kind: 'section', category: 'features',
    description: 'Bento grid of capability cards with inline SVG icons and two wide feature slots.',
    tags: ['features', 'bento', 'grid', 'cards'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: bentoCode, codeFile: 'FeaturesBento.jsx',
    usage: `import FeaturesBento from './components/FeaturesBento.jsx';\n\n<FeaturesBento />`,
    props: [
      { name: 'features', type: '{ icon, title, description, span? }[]', def: '6 defaults', desc: '`span: "wide"` stretches a card across two columns. Icons: bolt, shield, chart, sparkles, layers, globe.' },
      { name: 'eyebrow / title / description', type: 'string', def: 'Defaults shown', desc: 'Section heading copy.' },
    ],
    Demo: () => <FeaturesBento />,
  },
  {
    id: 'about-statement', name: 'AboutStatement', title: 'About — Scroll-filled statement', kind: 'section', category: 'about',
    description: 'Manifesto-style statement whose words fill from faint to solid as you scroll. Pure scroll math, no library.',
    tags: ['about', 'statement', 'scroll', 'text-fill'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: aboutCode, codeFile: 'AboutStatement.jsx',
    usage: `import AboutStatement from './components/AboutStatement.jsx';\n\n<AboutStatement text="We build websites the slow way — carefully — so they can move fast for years." />`,
    props: [
      { name: 'text', type: 'string', def: 'Studio manifesto', desc: 'Split on spaces; each word fills in sequence with scroll progress.' },
      { name: 'eyebrow', type: 'string', def: '"About the studio"', desc: 'Small label above the statement.' },
    ],
    Demo: () => <AboutStatement />,
  },
  {
    id: 'pricing-cards', name: 'PricingCards', title: 'Pricing — Cards with billing toggle', kind: 'section', category: 'pricing',
    description: 'Three tiers, highlighted middle plan, monthly/yearly toggle with live price swap.',
    tags: ['pricing', 'cards', 'toggle'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: pricingCode, codeFile: 'PricingCards.jsx',
    usage: `import PricingCards from './components/PricingCards.jsx';\n\n<PricingCards />`,
    props: [
      { name: 'plans', type: '{ name, monthly, yearly, features, highlighted }[]', def: '3 defaults', desc: 'Prices swap when the toggle flips; yearly shows “billed yearly”.' },
    ],
    Demo: () => <PricingCards />,
  },
  {
    id: 'testimonial-marquee', name: 'TestimonialMarquee', title: 'Testimonial — Dual marquee', kind: 'section', category: 'testimonial',
    description: 'Two counter-scrolling rows of quote cards with edge fading and hover-pause.',
    tags: ['testimonials', 'marquee', 'social-proof'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: testimonialCode, codeFile: 'TestimonialMarquee.jsx',
    usage: `import TestimonialMarquee from './components/TestimonialMarquee.jsx';\n\n<TestimonialMarquee />`,
    props: [
      { name: 'testimonials', type: '{ quote, name, role }[]', def: '6 defaults', desc: 'Split across the two rows automatically.' },
    ],
    Demo: () => <TestimonialMarquee />,
  },
  {
    id: 'cta-panel', name: 'CtaPanel', title: 'CTA — Dark panel', kind: 'section', category: 'cta',
    description: 'Rounded dark call-to-action panel with glow accents, giant type and dual buttons.',
    tags: ['cta', 'dark', 'conversion'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: ctaCode, codeFile: 'CtaPanel.jsx',
    usage: `import CtaPanel from './components/CtaPanel.jsx';\n\n<CtaPanel />`,
    props: [
      { name: 'title / highlight', type: 'string', def: '"Let’s build yours."', desc: 'The `highlight` substring renders in italic serif.' },
      { name: 'primaryCta / secondaryCta', type: '{ label, href }', def: 'Defaults shown', desc: 'The two buttons.' },
    ],
    Demo: () => <CtaPanel />,
  },
  {
    id: 'site-footer', name: 'SiteFooter', title: 'Footer — Giant wordmark', kind: 'section', category: 'footer',
    description: 'Link columns, live local-time clock and a screen-filling wordmark.',
    tags: ['footer', 'wordmark', 'clock'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: footerCode, codeFile: 'SiteFooter.jsx',
    usage: `import SiteFooter from './components/SiteFooter.jsx';\n\n<SiteFooter brand="Stack" />`,
    props: [
      { name: 'columns', type: '{ title, links[] }[]', def: '3 columns', desc: 'Footer link groups.' },
      { name: 'brand', type: 'string', def: '"Stack"', desc: 'Brand name and giant wordmark.' },
    ],
    Demo: () => <SiteFooter />,
  },

  // Components — buttons
  {
    id: 'magnetic-button', name: 'MagneticButton', title: 'Magnetic button', kind: 'component', category: 'buttons',
    description: 'The button leans toward the cursor while hovering and springs back on leave.',
    tags: ['button', 'hover', 'magnetic', 'micro'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: magneticCode, codeFile: 'MagneticButton.jsx',
    usage: `import MagneticButton from './components/MagneticButton.jsx';\n\n<MagneticButton strength={0.35}>Get started</MagneticButton>`,
    props: [
      { name: 'strength', type: 'number', def: '0.35', desc: 'How far (0–1) the button follows the cursor.' },
      { name: 'className', type: 'string', def: 'Dark pill', desc: 'Swap in your own button colours.' },
    ],
    Demo: () => (
      <div className="flex flex-wrap items-center justify-center gap-8 py-16">
        <MagneticButton>Get started</MagneticButton>
        <MagneticButton strength={0.55} className="bg-white text-neutral-900 border border-neutral-300 hover:bg-neutral-100">Lean harder</MagneticButton>
      </div>
    ),
  },
  {
    id: 'arrow-button', name: 'ArrowButton', title: 'Arrow button', kind: 'component', category: 'buttons',
    description: 'Pill button with a coin-slot arrow that rotates 45° on hover.',
    tags: ['button', 'arrow', 'hover'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: arrowCode, codeFile: 'ArrowButton.jsx',
    usage: `import ArrowButton from './components/ArrowButton.jsx';\n\n<ArrowButton>Explore the work</ArrowButton>`,
    props: [
      { name: 'children', type: 'node', def: '"Explore"', desc: 'Button label.' },
      { name: 'href', type: 'string', def: '"#"', desc: 'Link target.' },
    ],
    Demo: () => (
      <div className="flex flex-wrap items-center justify-center gap-6 py-16">
        <ArrowButton>Explore</ArrowButton>
        <ArrowButton href="#" className="!bg-blue-600 hover:!bg-blue-500">See pricing</ArrowButton>
      </div>
    ),
  },
  {
    id: 'expand-button', name: 'ExpandButton', title: 'Rolling-label button', kind: 'component', category: 'buttons',
    description: 'Outlined button whose label rolls away and is replaced by a second copy on hover.',
    tags: ['button', 'hover', 'text-roll'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: expandCode, codeFile: 'ExpandButton.jsx',
    usage: `import ExpandButton from './components/ExpandButton.jsx';\n\n<ExpandButton>Learn more</ExpandButton>`,
    props: [
      { name: 'children', type: 'node', def: '"Learn more"', desc: 'Label shown in both positions.' },
    ],
    Demo: () => (
      <div className="flex flex-wrap items-center justify-center gap-6 py-16">
        <ExpandButton>Learn more</ExpandButton>
        <ExpandButton>Book a call</ExpandButton>
      </div>
    ),
  },
  // Components — backgrounds
  {
    id: 'aurora-background', name: 'AuroraBackground', title: 'Aurora background', kind: 'component', category: 'backgrounds',
    description: 'Soft drifting colour blobs. Drop inside any `relative` section as an absolute layer.',
    tags: ['background', 'gradient', 'blur', 'ambient'], deps: REACT_ONLY, perf: 'medium', mobileOk: true,
    code: auroraCode, codeFile: 'AuroraBackground.jsx',
    usage: `import AuroraBackground from './components/AuroraBackground.jsx';\n\n<section className="relative overflow-hidden">\n  <AuroraBackground />\n  {/* your content (give it relative z-10) */}\n</section>`,
    props: [
      { name: 'colors', type: 'string[]', def: "['#93c5fd','#c4b5fd','#f9a8d4']", desc: 'Blob colours.' },
      { name: 'opacity', type: 'number', def: '0.55', desc: 'Blob opacity (0–1).' },
    ],
    notes: 'Needs the `aurora` keyframes in your CSS — the copied file includes them as a comment block at the top.',
    Demo: () => (
      <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden">
        <AuroraBackground />
        <p className="relative text-center text-3xl font-light tracking-tight text-neutral-900">Soft light,<br />zero images.</p>
      </div>
    ),
  },
  {
    id: 'grid-lines-background', name: 'GridLinesBackground', title: 'Grid lines background', kind: 'component', category: 'backgrounds',
    description: 'Hairline blueprint grid that fades out at the edges. Pairs beautifully under heroes.',
    tags: ['background', 'grid', 'lines', 'blueprint'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: gridCode, codeFile: 'GridLinesBackground.jsx',
    usage: `import GridLinesBackground from './components/GridLinesBackground.jsx';\n\n<section className="relative">\n  <GridLinesBackground />\n  {/* content */}\n</section>`,
    props: [
      { name: 'size', type: 'number', def: '56', desc: 'Px between lines.' },
      { name: 'lineColor', type: 'string', def: 'rgba(0,0,0,0.07)', desc: 'Line colour.' },
      { name: 'fade', type: 'boolean', def: 'true', desc: 'Radial mask fade at the edges.' },
    ],
    Demo: () => (
      <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden">
        <GridLinesBackground />
        <p className="relative text-center text-3xl font-light tracking-tight text-neutral-900">Blueprint calm.</p>
      </div>
    ),
  },
  // Components — navbars & display
  {
    id: 'floating-navbar', name: 'FloatingNavbar', title: 'Floating pill navbar', kind: 'component', category: 'navbars',
    description: 'Sticky pill navbar with backdrop blur that firms up as you scroll.',
    tags: ['navbar', 'nav', 'sticky', 'blur'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: navbarCode, codeFile: 'FloatingNavbar.jsx',
    usage: `import FloatingNavbar from './components/FloatingNavbar.jsx';\n\n<FloatingNavbar brand="Stack" />`,
    props: [
      { name: 'links', type: '{ label, href }[]', def: '4 links', desc: 'Centre links (hidden on mobile).' },
      { name: 'cta', type: '{ label, href }', def: '"Start a project"', desc: 'Right-side button.' },
    ],
    Demo: () => (
      <div className="pb-10 pt-2">
        <FloatingNavbar />
        <p className="px-6 pb-8 pt-10 text-center text-sm text-neutral-500">Scroll the page — this demo navbar is live at the top of the preview stage.</p>
      </div>
    ),
  },
  {
    id: 'accordion', name: 'Accordion', title: 'Accordion / FAQ', kind: 'component', category: 'display',
    description: 'Accessible FAQ accordion with smooth height animation and a rotating plus icon.',
    tags: ['accordion', 'faq', 'display'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: accordionCode, codeFile: 'Accordion.jsx',
    usage: `import Accordion from './components/Accordion.jsx';\n\n<Accordion items={[\n  { title: 'Question?', content: 'Answer.' },\n]} />`,
    props: [
      { name: 'items', type: '{ title, content }[]', def: '3 defaults', desc: 'FAQ entries.' },
      { name: 'defaultOpen', type: 'number', def: '0', desc: 'Index opened by default (-1 for none).' },
    ],
    Demo: () => (
      <div className="mx-auto max-w-2xl px-6 py-12"><Accordion /></div>
    ),
  },

  // Animation / effects
  {
    id: 'appear-on-scroll', name: 'AppearOnScroll', title: 'Appear on scroll', kind: 'effect', category: 'animations',
    description: 'The core reveal primitive: rises, unblurs and fades children into view. Wrap anything.',
    tags: ['scroll', 'reveal', 'fade', 'wrapper', 'stagger'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: appearCode, codeFile: 'AppearOnScroll.jsx',
    usage: `import AppearOnScroll from './components/AppearOnScroll.jsx';\n\n<AppearOnScroll delay={100}>\n  <h2>This fades up when scrolled to</h2>\n</AppearOnScroll>`,
    props: [
      { name: 'delay', type: 'number (ms)', def: '0', desc: 'Stagger siblings by increasing the delay.' },
      { name: 'distance', type: 'number (px)', def: '28', desc: 'Rise distance.' },
      { name: 'blur', type: 'boolean', def: 'true', desc: 'Unblur during the reveal.' },
      { name: 'once', type: 'boolean', def: 'true', desc: 'false replays every time it re-enters.' },
    ],
    Demo: () => (
      <div className="mx-auto grid max-w-3xl gap-4 px-6 py-14 sm:grid-cols-3">
        {[0, 120, 240].map((d, i) => (
          <AppearOnScroll key={d} delay={d}>
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <p className="text-2xl font-light text-neutral-900">0{i + 1}</p>
              <p className="mt-2 text-sm text-neutral-600">Staggered by {d}ms — scroll away and back to replay.</p>
            </div>
          </AppearOnScroll>
        ))}
      </div>
    ),
  },
  {
    id: 'text-fill-on-scroll', name: 'TextFillOnScroll', title: 'Text fill on scroll', kind: 'effect', category: 'text',
    description: 'Words illuminate one by one as the block travels through the viewport.',
    tags: ['scroll', 'text', 'scrub', 'statement'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: textFillCode, codeFile: 'TextFillOnScroll.jsx',
    usage: `import TextFillOnScroll from './components/TextFillOnScroll.jsx';\n\n<TextFillOnScroll text="Your manifesto, word by word…" />`,
    props: [
      { name: 'text', type: 'string', def: 'Manifesto sample', desc: 'Split on spaces and filled by scroll progress.' },
    ],
    Demo: () => (
      <div className="mx-auto max-w-4xl px-6 py-20"><TextFillOnScroll /></div>
    ),
  },
  {
    id: 'marquee', name: 'Marquee', title: 'Marquee row', kind: 'effect', category: 'scroll',
    description: 'Seamless infinite row of logos or words. Pauses on hover, reverses on request.',
    tags: ['marquee', 'loop', 'logos', 'scroll'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: marqueeCode, codeFile: 'Marquee.jsx',
    usage: `import Marquee from './components/Marquee.jsx';\n\n<Marquee>\n  {['Northwind', 'Arcadia', 'Helios'].map(n => <span key={n}>{n}</span>)}\n</Marquee>`,
    props: [
      { name: 'speed', type: 'number (s)', def: '32', desc: 'Seconds per loop.' },
      { name: 'reverse', type: 'boolean', def: 'false', desc: 'Scroll the other way.' },
      { name: 'pauseOnHover', type: 'boolean', def: 'true', desc: 'Pause while the pointer is over the row.' },
    ],
    notes: 'Needs the `marquee-horizontal` keyframes — included as a comment block in the copied file.',
    Demo: () => (
      <div className="py-14">
        <Marquee>
          {logoNames.map((n) => (
            <span key={n} className="whitespace-nowrap text-xl font-semibold uppercase tracking-widest text-neutral-800">{n}</span>
          ))}
        </Marquee>
      </div>
    ),
  },
  {
    id: 'sticky-stack-cards', name: 'StickyStackCards', title: 'Sticky stack cards', kind: 'effect', category: 'scroll',
    description: 'Step cards that pin and stack as you scroll — pure CSS `position: sticky`, buttery and free.',
    tags: ['sticky', 'stack', 'scroll', 'cards', 'steps'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: stickyCode, codeFile: 'StickyStackCards.jsx',
    usage: `import StickyStackCards from './components/StickyStackCards.jsx';\n\n<StickyStackCards />`,
    props: [
      { name: 'steps', type: '{ number, title, description, color }[]', def: '3 defaults', desc: 'Each step pins `i * 18px` lower than the last.' },
    ],
    Demo: () => <StickyStackCards />,
  },

  // Loaders
  {
    id: 'percent-loader', name: 'PercentLoader', title: 'Percent loader', kind: 'loader', category: 'loaders',
    description: 'Full-screen 0→100 counter with progress hairline and an easeOutCubic count. Fires onDone at 100.',
    tags: ['loader', 'counter', 'intro', 'progress'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: percentCode, codeFile: 'PercentLoader.jsx',
    usage: `import PercentLoader from './components/PercentLoader.jsx';\n\nconst [ready, setReady] = useState(false);\n{!ready && <PercentLoader onDone={() => setReady(true)} />}`,
    props: [
      { name: 'duration', type: 'number (ms)', def: '1600', desc: 'Time from 0 to 100.' },
      { name: 'onDone', type: '() => void', def: '—', desc: 'Called when the counter completes.' },
    ],
    Demo: () => (
      <Replay><PercentLoader /></Replay>
    ),
  },
  {
    id: 'words-loader', name: 'WordsLoader', title: 'Words loader', kind: 'loader', category: 'loaders',
    description: 'Brand words roll through vertically, then the whole loader exits upward.',
    tags: ['loader', 'words', 'intro', 'exit'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: wordsCode, codeFile: 'WordsLoader.jsx',
    usage: `import WordsLoader from './components/WordsLoader.jsx';\n\n{!ready && <WordsLoader onDone={() => setReady(true)} />}`,
    props: [
      { name: 'words', type: 'string[]', def: "['Design','Motion','Code','Stack']", desc: 'Words rolled through in order.' },
      { name: 'interval', type: 'number (ms)', def: '450', desc: 'Time per word.' },
    ],
    Demo: () => (
      <Replay><WordsLoader /></Replay>
    ),
  },

  // ── Phase 2 sections ────────────────────────────────────────────────────────
  {
    id: 'hero-centered', name: 'HeroCentered', title: 'Hero — Centred statement', kind: 'section', category: 'hero',
    description: 'Centred headline with gradient italic highlight, avatar stack, star rating and logo strip.',
    tags: ['hero', 'centered', 'saas', 'avatars', 'social-proof'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: heroCenteredCode, codeFile: 'HeroCentered.jsx',
    usage: `import HeroCentered from './components/HeroCentered.jsx';\n\n<HeroCentered />`,
    props: [
      { name: 'title / highlight', type: 'string', def: '"…ship faster"', desc: 'The highlight substring gets a gradient italic treatment.' },
      { name: 'avatars / rating', type: 'string[] / string', def: 'Defaults', desc: 'Trust row under the CTAs.' },
    ],
    Demo: () => <HeroCentered />,
  },
  {
    id: 'hero-image-overlay', name: 'HeroImageOverlay', title: 'Hero — Full-bleed image overlay', kind: 'section', category: 'hero',
    description: 'Full-screen photo hero with slow zoom on scroll, scrim and bottom-anchored statement.',
    tags: ['hero', 'image', 'overlay', 'full-screen', 'parallax'], deps: REACT_ONLY, perf: 'medium', mobileOk: true,
    code: heroOverlayCode, codeFile: 'HeroImageOverlay.jsx',
    usage: `import HeroImageOverlay from './components/HeroImageOverlay.jsx';\n\n<HeroImageOverlay image="/hero.jpg" />`,
    props: [
      { name: 'image', type: 'string (URL)', def: 'Unsplash villa', desc: 'Full-bleed background photo.' },
      { name: 'title / description', type: 'string', def: 'Defaults', desc: 'Statement copy anchored bottom-left.' },
    ],
    Demo: () => <HeroImageOverlay />,
  },
  {
    id: 'features-alternating', name: 'FeaturesAlternating', title: 'Features — Alternating splits', kind: 'section', category: 'features',
    description: 'Alternating media/copy rows with checkmark proof points. The classic storytelling layout.',
    tags: ['features', 'alternating', 'split', 'storytelling'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: featuresAltCode, codeFile: 'FeaturesAlternating.jsx',
    usage: `import FeaturesAlternating from './components/FeaturesAlternating.jsx';\n\n<FeaturesAlternating />`,
    props: [
      { name: 'rows', type: '{ eyebrow, title, description, points[], image }[]', def: '2 defaults', desc: 'Odd rows flip media to the other side automatically.' },
    ],
    Demo: () => <FeaturesAlternating />,
  },
  {
    id: 'features-icon-grid', name: 'FeaturesIconGrid', title: 'Features — Icon grid (invert hover)', kind: 'section', category: 'features',
    description: 'Hairline-divider 3×2 icon grid; cards invert to black on hover with numbered corners.',
    tags: ['features', 'grid', 'icons', 'services', 'hover'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: featuresIconCode, codeFile: 'FeaturesIconGrid.jsx',
    usage: `import FeaturesIconGrid from './components/FeaturesIconGrid.jsx';\n\n<FeaturesIconGrid />`,
    props: [
      { name: 'features', type: '{ icon, title, description }[]', def: '6 defaults', desc: 'Icons: compass, pen, code, rocket, heart, refresh.' },
    ],
    Demo: () => <FeaturesIconGrid />,
  },
  {
    id: 'about-split', name: 'AboutSplit', title: 'About — Sticky portrait story', kind: 'section', category: 'about',
    description: 'Sticky heading + photo on the left, numbered story chapters scrolling on the right.',
    tags: ['about', 'story', 'sticky', 'split'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: aboutSplitCode, codeFile: 'AboutSplit.jsx',
    usage: `import AboutSplit from './components/AboutSplit.jsx';\n\n<AboutSplit />`,
    props: [
      { name: 'blocks', type: '{ heading, body }[]', def: '3 chapters', desc: 'Story chapters with auto numbering.' },
      { name: 'image / caption', type: 'string', def: 'Defaults', desc: 'Sticky portrait and its caption.' },
    ],
    Demo: () => <AboutSplit />,
  },
  {
    id: 'testimonial-spotlight', name: 'TestimonialSpotlight', title: 'Testimonial — Dark spotlight', kind: 'section', category: 'testimonial',
    description: 'One giant quote at a time on black, with result metric pill and dot switcher.',
    tags: ['testimonial', 'dark', 'spotlight', 'quote'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: testimonialSpotCode, codeFile: 'TestimonialSpotlight.jsx',
    usage: `import TestimonialSpotlight from './components/TestimonialSpotlight.jsx';\n\n<TestimonialSpotlight />`,
    props: [
      { name: 'testimonials', type: '{ quote, name, role, metric, initials }[]', def: '3 defaults', desc: 'Switched via the dots under the quote.' },
    ],
    Demo: () => <TestimonialSpotlight />,
  },
  {
    id: 'footer-minimal', name: 'FooterMinimal', title: 'Footer — Minimal centred', kind: 'section', category: 'footer',
    description: 'Quiet centred footer: brand, nav row, email and legal line. For pages that end politely.',
    tags: ['footer', 'minimal', 'centered'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: footerMinCode, codeFile: 'FooterMinimal.jsx',
    usage: `import FooterMinimal from './components/FooterMinimal.jsx';\n\n<FooterMinimal />`,
    props: [
      { name: 'links', type: 'string[]', def: '5 links', desc: 'Centred nav row.' },
    ],
    Demo: () => <FooterMinimal />,
  },
  {
    id: 'contact-split', name: 'ContactSplit', title: 'Contact — Split form', kind: 'section', category: 'contact',
    description: 'Contact details left, full form right with budget selector and sent state. Wire onSubmit to your API.',
    tags: ['contact', 'form', 'split', 'lead-gen'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: contactSplitCode, codeFile: 'ContactSplit.jsx',
    usage: `import ContactSplit from './components/ContactSplit.jsx';\n\n<ContactSplit\n  onSubmit={(fd) => fetch('/api/contact', { method: 'POST', body: fd })}\n/>`,
    props: [
      { name: 'details', type: '{ label, value, href? }[]', def: '3 items', desc: 'Contact detail rows.' },
      { name: 'budgets', type: 'string[]', def: '4 ranges', desc: 'Pill selector; value rides the FormData.' },
      { name: 'onSubmit', type: '(FormData) => void', def: '—', desc: 'Called on submit; sent state shows regardless.' },
    ],
    Demo: () => <ContactSplit />,
  },
  {
    id: 'contact-bar', name: 'ContactBar', title: 'Contact — Email bar', kind: 'section', category: 'contact',
    description: 'Slim capture band: headline left, inline email form right, success state included.',
    tags: ['contact', 'newsletter', 'email', 'bar', 'capture'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: contactBarCode, codeFile: 'ContactBar.jsx',
    usage: `import ContactBar from './components/ContactBar.jsx';\n\n<ContactBar onSubmit={(email) => subscribe(email)} />`,
    props: [
      { name: 'dark', type: 'boolean', def: 'true', desc: 'Dark band vs light bordered band.' },
      { name: 'onSubmit', type: '(email) => void', def: '—', desc: 'Called with the entered email.' },
    ],
    Demo: () => <ContactBar />,
  },
  {
    id: 'product-grid', name: 'ProductGrid', title: 'Product — Card grid', kind: 'section', category: 'product',
    description: 'Shop grid with sale/compare pricing, ratings, tags and add-to-cart micro-feedback.',
    tags: ['product', 'shop', 'grid', 'ecommerce', 'cards'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: productGridCode, codeFile: 'ProductGrid.jsx',
    usage: `import ProductGrid from './components/ProductGrid.jsx';\n\n<ProductGrid onAdd={(p) => cart.add(p)} />`,
    props: [
      { name: 'products', type: '{ id, name, category, price, compareAt?, rating, reviews, tag?, image }[]', def: '4 defaults', desc: 'Cards render rating + optional compare-at price.' },
      { name: 'onAdd', type: '(product) => void', def: '—', desc: 'Fired when a card’s Add button is pressed.' },
    ],
    Demo: () => <ProductGrid />,
  },
  {
    id: 'product-showcase', name: 'ProductShowcase', title: 'Product — Variant showcase', kind: 'section', category: 'product',
    description: 'Featured product with swatch variants that swap the photo, quantity stepper and live total.',
    tags: ['product', 'showcase', 'variants', 'shop'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: productShowCode, codeFile: 'ProductShowcase.jsx',
    usage: `import ProductShowcase from './components/ProductShowcase.jsx';\n\n<ProductShowcase onAdd={(item) => cart.add(item)} />`,
    props: [
      { name: 'variants', type: '{ label, swatch, image }[]', def: '3 straps', desc: 'Swatch click swaps the hero image.' },
      { name: 'price / compareAt', type: 'number', def: '289 / 340', desc: 'Button total updates with quantity.' },
    ],
    Demo: () => <ProductShowcase />,
  },
  {
    id: 'faq-split', name: 'FaqSplit', title: 'FAQ — Split with sticky intro', kind: 'section', category: 'faq',
    description: 'Sticky heading + CTA left, self-contained accordion right. No separate accordion import needed.',
    tags: ['faq', 'accordion', 'split', 'sticky'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: faqSplitCode, codeFile: 'FaqSplit.jsx',
    usage: `import FaqSplit from './components/FaqSplit.jsx';\n\n<FaqSplit />`,
    props: [
      { name: 'items', type: '{ title, content }[]', def: '5 defaults', desc: 'Questions; first one open by default.' },
    ],
    Demo: () => <FaqSplit />,
  },
  {
    id: 'pricing-comparison', name: 'PricingComparison', title: 'Pricing — Comparison table', kind: 'section', category: 'pricing',
    description: 'Feature-by-plan table with highlighted middle column, checks/dashes and per-plan CTAs.',
    tags: ['pricing', 'comparison', 'table', 'features'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: pricingCompCode, codeFile: 'PricingComparison.jsx',
    usage: `import PricingComparison from './components/PricingComparison.jsx';\n\n<PricingComparison />`,
    props: [
      { name: 'rows', type: '{ label, values[] }[]', def: '8 rows', desc: 'true = check, false = dash, string = text.' },
      { name: 'plans', type: '{ name, price, highlighted }[]', def: '3 plans', desc: 'Highlighted plan gets the dark column.' },
    ],
    Demo: () => <PricingComparison />,
  },
  {
    id: 'team-grid', name: 'TeamGrid', title: 'Team — Portrait cards', kind: 'section', category: 'team',
    description: 'Portrait cards (grayscale → colour on hover) with role and a one-line bio.',
    tags: ['team', 'people', 'cards', 'portraits'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: teamGridCode, codeFile: 'TeamGrid.jsx',
    usage: `import TeamGrid from './components/TeamGrid.jsx';\n\n<TeamGrid />`,
    props: [
      { name: 'people', type: '{ name, role, bio, image }[]', def: '4 defaults', desc: 'Team members.' },
    ],
    Demo: () => <TeamGrid />,
  },
  {
    id: 'team-overlay', name: 'TeamOverlay', title: 'Team — Overlay portraits', kind: 'section', category: 'team',
    description: 'Tall portrait cards on black with name/role overlaid and an expanding rule on hover.',
    tags: ['team', 'dark', 'overlay', 'portraits'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: teamOverlayCode, codeFile: 'TeamOverlay.jsx',
    usage: `import TeamOverlay from './components/TeamOverlay.jsx';\n\n<TeamOverlay />`,
    props: [
      { name: 'people', type: '{ name, role, image }[]', def: '4 defaults', desc: 'Members shown over their photo.' },
    ],
    Demo: () => <TeamOverlay />,
  },
  {
    id: 'metrics-band', name: 'MetricsBand', title: 'Metrics — Count-up band', kind: 'section', category: 'metrics',
    description: 'Dark stat band; numbers count up with easeOutCubic when scrolled into view.',
    tags: ['metrics', 'stats', 'counter', 'countup', 'dark'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: metricsCode, codeFile: 'MetricsBand.jsx',
    usage: `import MetricsBand from './components/MetricsBand.jsx';\n\n<MetricsBand />`,
    props: [
      { name: 'metrics', type: '{ to, prefix?, suffix?, label }[]', def: '4 defaults', desc: 'Numbers animate once, on first view.' },
    ],
    Demo: () => <MetricsBand />,
  },
  {
    id: 'statement-marquee', name: 'StatementMarquee', title: 'Statement — Giant word marquee', kind: 'section', category: 'statement',
    description: 'Screen-wide scrolling words alternating solid and outlined. Pauses on hover.',
    tags: ['statement', 'marquee', 'giant-type', 'band'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: statementMarqueeCode, codeFile: 'StatementMarquee.jsx',
    usage: `import StatementMarquee from './components/StatementMarquee.jsx';\n\n<StatementMarquee words={['Design', 'Motion', 'Code']} />`,
    props: [
      { name: 'words', type: 'string[]', def: '5 words', desc: 'Alternating solid / outlined treatment.' },
      { name: 'dark', type: 'boolean', def: 'false', desc: 'Dark band variant.' },
    ],
    notes: 'Needs the `marquee-horizontal` keyframes — included as a comment block in the copied file.',
    Demo: () => <StatementMarquee />,
  },
  {
    id: 'blog-cards', name: 'BlogCards', title: 'Blog — Featured + list', kind: 'section', category: 'blog',
    description: 'Large featured article overlaid on its photo, three recent posts stacked beside it.',
    tags: ['blog', 'journal', 'cards', 'featured'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: blogCode, codeFile: 'BlogCards.jsx',
    usage: `import BlogCards from './components/BlogCards.jsx';\n\n<BlogCards />`,
    props: [
      { name: 'posts', type: '{ title, excerpt?, category, date, read, image }[]', def: '4 defaults', desc: 'First post is featured; the rest list beside it.' },
    ],
    Demo: () => <BlogCards />,
  },
  {
    id: 'menu-overlay', name: 'MenuOverlay', title: 'Menu — Full-screen overlay', kind: 'section', category: 'menu',
    description: 'Menu button opens a clip-path dark overlay with staggered oversized links. Esc closes.',
    tags: ['menu', 'overlay', 'fullscreen', 'navigation'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: menuOverlayCode, codeFile: 'MenuOverlay.jsx',
    usage: `import MenuOverlay from './components/MenuOverlay.jsx';\n\n<MenuOverlay />`,
    props: [
      { name: 'links', type: '{ label, href, note }[]', def: '5 links', desc: 'Numbered rows stagger in on open.' },
    ],
    Demo: () => <MenuOverlay />,
  },
  {
    id: 'social-proof-bar', name: 'SocialProofBar', title: 'Social proof — Trust strip', kind: 'section', category: 'social-proof',
    description: 'Avatar stack, star rating and client logo row compressed into one trust band.',
    tags: ['social-proof', 'trust', 'logos', 'rating', 'avatars'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: socialProofCode, codeFile: 'SocialProofBar.jsx',
    usage: `import SocialProofBar from './components/SocialProofBar.jsx';\n\n<SocialProofBar />`,
    props: [
      { name: 'avatars / logos', type: 'string[]', def: 'Defaults', desc: 'Initials stack and logo wordmarks.' },
    ],
    Demo: () => <SocialProofBar />,
  },

  // ── Phase 2 · Batch 2: second variants + more components/loaders ───────────
  {
    id: 'hero-showcase-rail', name: 'HeroShowcaseRail', title: 'Hero — Showcase rail', kind: 'section', category: 'hero',
    description: 'Centred intro over an infinite rail of tilted project cards. Hover pauses the rail.',
    tags: ['hero', 'rail', 'marquee', 'portfolio', 'work'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: heroRailCode, codeFile: 'HeroShowcaseRail.jsx',
    usage: `import HeroShowcaseRail from './components/HeroShowcaseRail.jsx';\n\n<HeroShowcaseRail />`,
    props: [{ name: 'cards', type: '{ title, tag, image }[]', def: '5 defaults', desc: 'Rail cards, looped seamlessly.' }],
    notes: 'Needs the `marquee-horizontal` keyframes — included as a comment block in the copied file.',
    Demo: () => <HeroShowcaseRail />,
  },
  {
    id: 'features-sticky-showcase', name: 'FeaturesStickyShowcase', title: 'Features — Sticky cards with stats', kind: 'section', category: 'features',
    description: 'Sticky pitch left; feature cards stack-pin on the right, each with a proof stat.',
    tags: ['features', 'sticky', 'stack', 'stats'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: featuresStickyCode, codeFile: 'FeaturesStickyShowcase.jsx',
    usage: `import FeaturesStickyShowcase from './components/FeaturesStickyShowcase.jsx';\n\n<FeaturesStickyShowcase />`,
    props: [{ name: 'features', type: '{ title, description, stat, statLabel }[]', def: '4 defaults', desc: 'Cards pin with a 14px offset each.' }],
    Demo: () => <FeaturesStickyShowcase />,
  },
  {
    id: 'features-comparison-us', name: 'FeaturesComparison', title: 'Features — Us vs them', kind: 'section', category: 'features',
    description: 'Two-column check/X comparison card: your offer vs the typical alternative.',
    tags: ['features', 'comparison', 'us-vs-them', 'table'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: featuresCompCode, codeFile: 'FeaturesComparison.jsx',
    usage: `import FeaturesComparison from './components/FeaturesComparison.jsx';\n\n<FeaturesComparison />`,
    props: [{ name: 'rows', type: '{ label, us, them }[]', def: '7 rows', desc: 'true = check, false = X, string = muted text.' }],
    Demo: () => <FeaturesComparison />,
  },
  {
    id: 'about-values', name: 'AboutValues', title: 'About — Values list', kind: 'section', category: 'about',
    description: 'Numbered editorial values beside a studio photo. Principles, not platitudes.',
    tags: ['about', 'values', 'editorial', 'list'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: aboutValuesCode, codeFile: 'AboutValues.jsx',
    usage: `import AboutValues from './components/AboutValues.jsx';\n\n<AboutValues />`,
    props: [{ name: 'values', type: '{ title, description }[]', def: '4 defaults', desc: 'Numbered rows, auto-indexed.' }],
    Demo: () => <AboutValues />,
  },
  {
    id: 'testimonial-grid', name: 'TestimonialGrid', title: 'Testimonial — Quote wall', kind: 'section', category: 'testimonial',
    description: 'Masonry quote wall with two dark featured cards. Short, specific, unscripted.',
    tags: ['testimonial', 'grid', 'masonry', 'quotes'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: testimonialGridCode, codeFile: 'TestimonialGrid.jsx',
    usage: `import TestimonialGrid from './components/TestimonialGrid.jsx';\n\n<TestimonialGrid />`,
    props: [{ name: 'quotes', type: '{ quote, name, role, initials, featured? }[]', def: '6 defaults', desc: 'featured cards render dark.' }],
    Demo: () => <TestimonialGrid />,
  },
  {
    id: 'footer-brand', name: 'FooterBrand', title: 'Footer — Dark brand outline', kind: 'section', category: 'footer',
    description: 'Dark footer with columns, email pill and a giant outlined wordmark.',
    tags: ['footer', 'dark', 'wordmark', 'brand'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: footerBrandCode, codeFile: 'FooterBrand.jsx',
    usage: `import FooterBrand from './components/FooterBrand.jsx';\n\n<FooterBrand />`,
    props: [{ name: 'columns', type: '{ title, links[] }[]', def: '3 columns', desc: 'Link groups above the wordmark.' }],
    Demo: () => <FooterBrand />,
  },
  {
    id: 'contact-centered', name: 'ContactCentered', title: 'Contact — Centred card with topics', kind: 'section', category: 'contact',
    description: 'Centred form card with topic chips that personalise the message placeholder.',
    tags: ['contact', 'form', 'centered', 'chips'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: contactCenteredCode, codeFile: 'ContactCentered.jsx',
    usage: `import ContactCentered from './components/ContactCentered.jsx';\n\n<ContactCentered onSubmit={(fd) => send(fd)} />`,
    props: [{ name: 'quickReplies', type: 'string[]', def: '4 topics', desc: 'Chips; selected topic rides FormData.' }, { name: 'onSubmit', type: '(FormData) => void', def: '—', desc: 'Called on submit.' }],
    Demo: () => <ContactCentered />,
  },
  {
    id: 'product-collection', name: 'ProductCollection', title: 'Product — Shop by collection', kind: 'section', category: 'product',
    description: 'Category tiles with counts; first tile spans large. Hover zooms and rotates the arrow.',
    tags: ['product', 'collection', 'categories', 'tiles', 'shop'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: productCollCode, codeFile: 'ProductCollection.jsx',
    usage: `import ProductCollection from './components/ProductCollection.jsx';\n\n<ProductCollection onSelect={(c) => go(c.name)} />`,
    props: [{ name: 'categories', type: '{ name, count, image }[]', def: '4 defaults', desc: 'First category spans 2×2 on desktop.' }, { name: 'onSelect', type: '(category) => void', def: '—', desc: 'Fired on tile click.' }],
    Demo: () => <ProductCollection />,
  },
  {
    id: 'faq-two-column', name: 'FaqTwoColumn', title: 'FAQ — Two-column grid', kind: 'section', category: 'faq',
    description: 'Six questions in bordered cards across two columns. Self-contained accordion logic.',
    tags: ['faq', 'two-column', 'grid', 'accordion'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: faqTwoCode, codeFile: 'FaqTwoColumn.jsx',
    usage: `import FaqTwoColumn from './components/FaqTwoColumn.jsx';\n\n<FaqTwoColumn />`,
    props: [{ name: 'items', type: '{ title, content }[]', def: '6 defaults', desc: 'One open at a time.' }],
    Demo: () => <FaqTwoColumn />,
  },
  {
    id: 'pricing-single', name: 'PricingSingle', title: 'Pricing — Single plan', kind: 'section', category: 'pricing',
    description: 'One centred plan card with gradient top rule, feature ticks and guarantee row.',
    tags: ['pricing', 'single', 'simple', 'guarantee'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: pricingSingleCode, codeFile: 'PricingSingle.jsx',
    usage: `import PricingSingle from './components/PricingSingle.jsx';\n\n<PricingSingle />`,
    props: [{ name: 'plan', type: '{ name, price, blurb, features[], cta }', def: 'Studio $49', desc: 'The single offer.' }, { name: 'guarantees', type: 'string[]', def: '3 items', desc: 'Under-card reassurances.' }],
    Demo: () => <PricingSingle />,
  },
  {
    id: 'team-list', name: 'TeamList', title: 'Team — Editorial rows', kind: 'section', category: 'team',
    description: 'Indexed people rows that invert to black on hover. Avatars go from grayscale to colour.',
    tags: ['team', 'list', 'rows', 'editorial', 'hover'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: teamListCode, codeFile: 'TeamList.jsx',
    usage: `import TeamList from './components/TeamList.jsx';\n\n<TeamList />`,
    props: [{ name: 'people', type: '{ name, role, image }[]', def: '5 defaults', desc: 'Rows auto-numbered.' }],
    Demo: () => <TeamList />,
  },
  {
    id: 'metrics-cards', name: 'MetricsCards', title: 'Metrics — Stat cards', kind: 'section', category: 'metrics',
    description: 'Light metric cards with icons; numbers count up when the row scrolls into view.',
    tags: ['metrics', 'cards', 'counter', 'stats'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: metricsCardsCode, codeFile: 'MetricsCards.jsx',
    usage: `import MetricsCards from './components/MetricsCards.jsx';\n\n<MetricsCards />`,
    props: [{ name: 'metrics', type: '{ icon, to, prefix?, suffix?, label, note }[]', def: '4 defaults', desc: 'Icons: up, bolt, users, star.' }],
    Demo: () => <MetricsCards />,
  },
  {
    id: 'blog-list', name: 'BlogList', title: 'Blog — Indexed rows', kind: 'section', category: 'blog',
    description: 'Editorial article index: number, category, title, date and arrow per row.',
    tags: ['blog', 'list', 'index', 'rows', 'editorial'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: blogListCode, codeFile: 'BlogList.jsx',
    usage: `import BlogList from './components/BlogList.jsx';\n\n<BlogList />`,
    props: [{ name: 'posts', type: '{ title, category, date, read }[]', def: '5 defaults', desc: 'Newest first, auto-numbered.' }],
    Demo: () => <BlogList />,
  },
  {
    id: 'statement-split', name: 'StatementSplit', title: 'Statement — Split position', kind: 'section', category: 'statement',
    description: 'Oversized position statement left; supporting copy, mini-stats and CTA right of a hairline.',
    tags: ['statement', 'split', 'position', 'manifesto'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: statementSplitCode, codeFile: 'StatementSplit.jsx',
    usage: `import StatementSplit from './components/StatementSplit.jsx';\n\n<StatementSplit />`,
    props: [{ name: 'statement / highlight', type: 'string', def: 'Defaults', desc: 'Highlight renders in italic serif.' }, { name: 'meta', type: '{ value, label }[]', def: '2 stats', desc: 'Mini-stats under the body copy.' }],
    Demo: () => <StatementSplit />,
  },

  // Buttons (batch 2)
  {
    id: 'button-bounce', name: 'ButtonBounce', title: 'Bounce press button', kind: 'component', category: 'buttons',
    description: 'Springy press feedback: compresses on pointer-down, overshoots back on release.',
    tags: ['button', 'bounce', 'press', 'spring', 'micro'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: bounceCode, codeFile: 'ButtonBounce.jsx',
    usage: `import ButtonBounce from './components/ButtonBounce.jsx';\n\n<ButtonBounce>Press me</ButtonBounce>`,
    props: [{ name: 'children', type: 'node', def: '"Press me"', desc: 'Label.' }],
    Demo: () => (<div className="flex flex-wrap items-center justify-center gap-6 py-16"><ButtonBounce>Press me</ButtonBounce><ButtonBounce className="!bg-blue-600 hover:!bg-blue-500">Try the spring</ButtonBounce></div>),
  },
  {
    id: 'button-fill', name: 'ButtonFill', title: 'Fill-sweep button', kind: 'component', category: 'buttons',
    description: 'Outlined button that floods with colour from the left on hover; label flips white.',
    tags: ['button', 'fill', 'hover', 'sweep'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: fillCode, codeFile: 'ButtonFill.jsx',
    usage: `import ButtonFill from './components/ButtonFill.jsx';\n\n<ButtonFill fill="#2563eb">Hover to fill</ButtonFill>`,
    props: [{ name: 'fill', type: 'string (colour)', def: '"#171717"', desc: 'The flood colour.' }],
    Demo: () => (<div className="flex flex-wrap items-center justify-center gap-6 py-16"><ButtonFill>Hover to fill</ButtonFill><ButtonFill fill="#2563eb">Blue flood</ButtonFill></div>),
  },
  {
    id: 'button-text-link', name: 'ButtonTextLink', title: 'Text link button', kind: 'component', category: 'buttons',
    description: 'Inline link with a double-layer underline sweep and a sliding arrow.',
    tags: ['button', 'link', 'underline', 'text'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: textLinkCode, codeFile: 'ButtonTextLink.jsx',
    usage: `import ButtonTextLink from './components/ButtonTextLink.jsx';\n\n<ButtonTextLink>Read the docs</ButtonTextLink>`,
    props: [{ name: 'children', type: 'node', def: '"Read the docs"', desc: 'Link label.' }],
    Demo: () => (<div className="flex flex-wrap items-center justify-center gap-10 py-16"><ButtonTextLink>Read the docs</ButtonTextLink><ButtonTextLink>View case study</ButtonTextLink></div>),
  },

  // Navbars (batch 2)
  {
    id: 'navbar-centered', name: 'NavbarCentered', title: 'Centred-logo navbar', kind: 'component', category: 'navbars',
    description: 'Logo centred with links split left/right under a frosted hairline bar.',
    tags: ['navbar', 'centered', 'nav', 'sticky'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: navbarCenteredCode, codeFile: 'NavbarCentered.jsx',
    usage: `import NavbarCentered from './components/NavbarCentered.jsx';\n\n<NavbarCentered />`,
    props: [{ name: 'leftLinks / rightLinks', type: '{ label, href }[]', def: '2 + 2', desc: 'Links flanking the logo.' }],
    Demo: () => (<div className="pb-8"><NavbarCentered /><p className="px-6 pt-10 text-center text-sm text-neutral-500">Live navbar — scroll the page to see it stick.</p></div>),
  },
  {
    id: 'navbar-dropdown', name: 'NavbarDropdown', title: 'Dropdown navbar', kind: 'component', category: 'navbars',
    description: 'Hover/focus dropdown panels with rotating chevrons and sliding item arrows.',
    tags: ['navbar', 'dropdown', 'nav', 'menu'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: navbarDropdownCode, codeFile: 'NavbarDropdown.jsx',
    usage: `import NavbarDropdown from './components/NavbarDropdown.jsx';\n\n<NavbarDropdown />`,
    props: [{ name: 'menus', type: '{ label, links[] }[]', def: '3 menus', desc: 'Each opens a frosted panel on hover/focus.' }],
    Demo: () => (<div className="pb-10"><NavbarDropdown /><p className="px-6 pt-8 text-center text-sm text-neutral-500">Hover or tab into Work, Services or Studio.</p></div>),
  },

  // Backgrounds (batch 2)
  {
    id: 'noise-overlay', name: 'NoiseOverlay', title: 'Film grain overlay', kind: 'component', category: 'backgrounds',
    description: 'SVG-turbulence film grain layer — texture with zero image assets. Drop on any section.',
    tags: ['background', 'noise', 'grain', 'texture', 'svg'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: noiseCode, codeFile: 'NoiseOverlay.jsx',
    usage: `import NoiseOverlay from './components/NoiseOverlay.jsx';\n\n<section className="relative">\n  <NoiseOverlay opacity={0.08} />\n  {/* content */}\n</section>`,
    props: [{ name: 'opacity', type: 'number', def: '0.06', desc: 'Grain strength 0–1.' }, { name: 'size', type: 'number (px)', def: '180', desc: 'Noise tile size.' }],
    Demo: () => (<div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-neutral-200"><NoiseOverlay opacity={0.14} /><p className="relative text-center text-3xl font-light tracking-tight text-neutral-800">Grain, no assets.</p></div>),
  },

  // Loaders (batch 2)
  {
    id: 'spinner-loader', name: 'SpinnerLoader', title: 'Double-ring spinner loader', kind: 'loader', category: 'loaders',
    description: 'Counter-rotating double ring with pulsing core and cycling status words.',
    tags: ['loader', 'spinner', 'ring', 'status'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: spinnerCode, codeFile: 'SpinnerLoader.jsx',
    usage: `import SpinnerLoader from './components/SpinnerLoader.jsx';\n\n<SpinnerLoader />`,
    props: [{ name: 'words', type: 'string[]', def: '3 phrases', desc: 'Cycled under the spinner.' }, { name: 'interval', type: 'number (ms)', def: '900', desc: 'Time per phrase.' }],
    Demo: () => (<Replay><SpinnerLoader /></Replay>),
  },
  {
    id: 'progress-loader', name: 'ProgressLoader', title: 'Checklist progress loader', kind: 'loader', category: 'loaders',
    description: 'Startup checklist ticks off as an ease-in-out bar fills; fires onDone at 100%.',
    tags: ['loader', 'progress', 'checklist', 'steps'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: progressCode, codeFile: 'ProgressLoader.jsx',
    usage: `import ProgressLoader from './components/ProgressLoader.jsx';\n\n{!ready && <ProgressLoader onDone={() => setReady(true)} />}`,
    props: [{ name: 'steps', type: 'string[]', def: '3 steps', desc: 'Each ticks off at its slice of the bar.' }, { name: 'duration', type: 'number (ms)', def: '2000', desc: 'Total load time.' }],
    Demo: () => (<Replay><ProgressLoader /></Replay>),
  },

  // ── Batch 3: third section variants ─────────────────────────────────────────
  {
    id: 'hero-billboard', name: 'HeroBillboard', title: 'Hero — Billboard type', kind: 'section', category: 'hero',
    description: 'Screen-wide typography hero: eyebrow row, giant headline and a three-column meta strip.',
    tags: ['hero', 'billboard', 'type', 'statement'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: heroBillboardCode, codeFile: 'HeroBillboard.jsx',
    usage: `import HeroBillboard from './components/HeroBillboard.jsx';\n\n<HeroBillboard />`,
    props: [{ name: 'meta', type: '{ label, value }[]', def: '3 items', desc: 'Bottom strip (booking, response, from-price).' }, { name: 'highlight', type: 'string', def: '"impossible"', desc: 'Italic serif word inside the headline.' }],
    Demo: () => <HeroBillboard />,
  },
  {
    id: 'hero-testimonial', name: 'HeroTestimonial', title: 'Hero — With proof card', kind: 'section', category: 'hero',
    description: 'Case-study hero: outcome headline left, dashboard visual right with a floating quote card.',
    tags: ['hero', 'testimonial', 'case-study', 'proof'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: heroTestimonialCode, codeFile: 'HeroTestimonial.jsx',
    usage: `import HeroTestimonial from './components/HeroTestimonial.jsx';\n\n<HeroTestimonial />`,
    props: [{ name: 'quote', type: '{ text, name, role, initials }', def: 'Northwind quote', desc: 'Floating proof card over the visual.' }],
    Demo: () => <HeroTestimonial />,
  },
  {
    id: 'features-media-grid', name: 'FeaturesMediaGrid', title: 'Features — Media grid (dark)', kind: 'section', category: 'features',
    description: 'Dark section of four image-led capability cards with overlaid titles and hover zoom.',
    tags: ['features', 'media', 'image', 'dark', 'grid'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: featuresMediaCode, codeFile: 'FeaturesMediaGrid.jsx',
    usage: `import FeaturesMediaGrid from './components/FeaturesMediaGrid.jsx';\n\n<FeaturesMediaGrid />`,
    props: [{ name: 'features', type: '{ title, description, image }[]', def: '4 defaults', desc: 'Numbered image cards.' }],
    Demo: () => <FeaturesMediaGrid />,
  },
  {
    id: 'features-timeline', name: 'FeaturesTimeline', title: 'Features — Process timeline', kind: 'section', category: 'features',
    description: 'Vertical spine timeline with week markers — how the engagement actually runs.',
    tags: ['features', 'process', 'timeline', 'steps'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: featuresTimelineCode, codeFile: 'FeaturesTimeline.jsx',
    usage: `import FeaturesTimeline from './components/FeaturesTimeline.jsx';\n\n<FeaturesTimeline />`,
    props: [{ name: 'steps', type: '{ when, title, description }[]', def: '4 steps', desc: 'Timeline rows with dots on the spine.' }],
    Demo: () => <FeaturesTimeline />,
  },
  {
    id: 'about-gallery', name: 'AboutGallery', title: 'About — Photo collage', kind: 'section', category: 'about',
    description: 'Studio story beside tilted polaroid photos with handwritten-style captions.',
    tags: ['about', 'gallery', 'photos', 'collage'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: aboutGalleryCode, codeFile: 'AboutGallery.jsx',
    usage: `import AboutGallery from './components/AboutGallery.jsx';\n\n<AboutGallery />`,
    props: [{ name: 'photos', type: '{ src, caption, rotate }[]', def: '3 photos', desc: 'Polaroids straighten on hover.' }, { name: 'stats', type: '{ value, label }[]', def: '3 stats', desc: 'People / cities / plants row.' }],
    Demo: () => <AboutGallery />,
  },
  {
    id: 'testimonial-ratings', name: 'TestimonialRatings', title: 'Testimonial — Score breakdown', kind: 'section', category: 'testimonial',
    description: 'Big average score with star-distribution bars beside verified quote cards.',
    tags: ['testimonial', 'ratings', 'score', 'breakdown'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: testimonialRatingsCode, codeFile: 'TestimonialRatings.jsx',
    usage: `import TestimonialRatings from './components/TestimonialRatings.jsx';\n\n<TestimonialRatings />`,
    props: [{ name: 'breakdown', type: '{ stars, pct }[]', def: '5 rows', desc: 'Distribution bars under the score.' }, { name: 'score / totalReviews', type: 'number', def: '4.9 / 2400', desc: 'Headline score block.' }],
    Demo: () => <TestimonialRatings />,
  },
  {
    id: 'footer-newsletter', name: 'FooterNewsletter', title: 'Footer — Newsletter band', kind: 'section', category: 'footer',
    description: 'Newsletter signup band on top of a classic column footer. Wire onSubscribe to your provider.',
    tags: ['footer', 'newsletter', 'subscribe', 'email'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: footerNewsCode, codeFile: 'FooterNewsletter.jsx',
    usage: `import FooterNewsletter from './components/FooterNewsletter.jsx';\n\n<FooterNewsletter onSubscribe={(email) => list.add(email)} />`,
    props: [{ name: 'onSubscribe', type: '(email) => void', def: '—', desc: 'Called with the entered email; success state shows.' }],
    Demo: () => <FooterNewsletter />,
  },
  {
    id: 'contact-info-cards', name: 'ContactInfoCards', title: 'Contact — Channel cards', kind: 'section', category: 'contact',
    description: 'Four contact-method cards (email, phone, studios, book a call) — no form at all.',
    tags: ['contact', 'cards', 'channels', 'info'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: contactInfoCode, codeFile: 'ContactInfoCards.jsx',
    usage: `import ContactInfoCards from './components/ContactInfoCards.jsx';\n\n<ContactInfoCards />`,
    props: [{ name: 'cards', type: '{ icon, title, value, note, href }[]', def: '4 defaults', desc: 'Icons: mail, phone, pin, chat.' }],
    Demo: () => <ContactInfoCards />,
  },
  {
    id: 'product-rail', name: 'ProductRail', title: 'Product — Scrolling rail', kind: 'section', category: 'product',
    description: 'Snap-scrolling product rail with edge-aligned arrows and quick-add buttons.',
    tags: ['product', 'rail', 'horizontal', 'scroll', 'shop'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: productRailCode, codeFile: 'ProductRail.jsx',
    usage: `import ProductRail from './components/ProductRail.jsx';\n\n<ProductRail onAdd={(p) => cart.add(p)} />`,
    props: [{ name: 'products', type: '{ name, category, price, image }[]', def: '6 defaults', desc: 'Rail scrolls one card per arrow click.' }],
    Demo: () => <ProductRail />,
  },
  {
    id: 'faq-highlight', name: 'FaqHighlight', title: 'FAQ — Highlight panel', kind: 'section', category: 'faq',
    description: 'Dark section: question list left, selected answer displayed large on the right.',
    tags: ['faq', 'dark', 'highlight', 'selector'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: faqHighlightCode, codeFile: 'FaqHighlight.jsx',
    usage: `import FaqHighlight from './components/FaqHighlight.jsx';\n\n<FaqHighlight />`,
    props: [{ name: 'items', type: '{ title, content, meta }[]', def: '5 defaults', desc: 'Selecting a question swaps the panel.' }],
    Demo: () => <FaqHighlight />,
  },

  // ── Batch 3: animation depth (Phase 3) ──────────────────────────────────────
  {
    id: 'word-reveal', name: 'WordReveal', title: 'Word-by-word reveal', kind: 'effect', category: 'text',
    description: 'Each word rises out of an overflow mask and unblurs, staggered, when scrolled into view.',
    tags: ['animation', 'text', 'words', 'reveal', 'stagger', 'scroll'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: wordRevealCode, codeFile: 'WordReveal.jsx',
    usage: `import WordReveal from './components/WordReveal.jsx';\n\n<WordReveal\n  text="Your headline, argued word by word."\n  className="text-4xl font-light tracking-tight"\n/>`,
    props: [{ name: 'text', type: 'string', def: 'Manifesto sample', desc: 'Split on spaces, animated per word.' }, { name: 'stagger', type: 'number (ms)', def: '60', desc: 'Delay between words.' }],
    Demo: () => (<div className="mx-auto max-w-3xl px-6 py-20"><WordReveal className="text-4xl font-light leading-snug tracking-tight text-neutral-900 lg:text-5xl" /></div>),
  },
  {
    id: 'horizontal-scroll', name: 'HorizontalScroll', title: 'Horizontal scroll section', kind: 'effect', category: 'scroll',
    description: 'Sticky scrub: vertical scrolling drives a horizontal gallery rail with progress bar.',
    tags: ['animation', 'horizontal', 'scroll', 'pinned', 'scrub', 'gallery'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: hScrollCode, codeFile: 'HorizontalScroll.jsx',
    usage: `import HorizontalScroll from './components/HorizontalScroll.jsx';\n\n<HorizontalScroll />`,
    props: [{ name: 'panels', type: '{ title, tag, image }[]', def: '4 panels', desc: 'Rail panels, translated by scroll progress.' }, { name: 'panelHeight', type: 'string (CSS)', def: '"70vh"', desc: 'Panel image height.' }],
    notes: 'The section is 320vh tall with a sticky viewport — scroll the page to drive it. On the live site the preview is tall by design.',
    Demo: () => <HorizontalScroll />,
  },
  {
    id: 'cursor-trail', name: 'CursorTrail', title: 'Cursor trail', kind: 'effect', category: 'cursor',
    description: 'Soft dots spawn under the cursor inside the block and fade away. Move around to paint.',
    tags: ['animation', 'cursor', 'trail', 'hover', 'micro'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: cursorTrailCode, codeFile: 'CursorTrail.jsx',
    usage: `import CursorTrail from './components/CursorTrail.jsx';\n\n<CursorTrail color="#2563eb">\n  <div className="py-24 text-center">Move your cursor here</div>\n</CursorTrail>`,
    props: [{ name: 'color', type: 'string (colour)', def: '"#171717"', desc: 'Dot colour.' }, { name: 'size', type: 'number (px)', def: '14', desc: 'Dot diameter.' }, { name: 'throttle', type: 'number (ms)', def: '32', desc: 'Minimum time between dots.' }],
    Demo: () => (<CursorTrail color="#2563eb"><div className="flex min-h-[280px] flex-col items-center justify-center bg-blue-50 px-6 text-center"><p className="text-3xl font-light tracking-tight text-neutral-900">Move your cursor here</p><p className="mt-2 text-sm text-neutral-600">Dots trail, shrink and vanish behind you.</p></div></CursorTrail>),
  },
  {
    id: 'tilt-card', name: 'TiltCard', title: '3D tilt card with glare', kind: 'effect', category: 'hover',
    description: 'Card leans in 3D toward the cursor with a moving glare highlight; springs back on leave.',
    tags: ['animation', 'hover', '3d', 'tilt', 'glare', 'card'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: tiltCode, codeFile: 'TiltCard.jsx',
    usage: `import TiltCard from './components/TiltCard.jsx';\n\n<TiltCard title="Tilt me" maxTilt={12} />`,
    props: [{ name: 'maxTilt', type: 'number (deg)', def: '10', desc: 'Maximum lean in each axis.' }, { name: 'image / title / description', type: 'string', def: 'Defaults', desc: 'Card content.' }],
    Demo: () => (<div className="mx-auto max-w-md px-6 py-14"><TiltCard /></div>),
  },
  {
    id: 'shuffle-cards', name: 'ShuffleCards', title: 'Shuffle card deck', kind: 'effect', category: 'animations',
    description: 'Endless deck: the top card shuffles to the back on an interval — or click it.',
    tags: ['animation', 'cards', 'deck', 'shuffle', 'loop'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: shuffleCode, codeFile: 'ShuffleCards.jsx',
    usage: `import ShuffleCards from './components/ShuffleCards.jsx';\n\n<ShuffleCards interval={2200} />`,
    props: [{ name: 'cards', type: '{ title, note, color }[]', def: '4 cards', desc: 'Deck faces, bottom-first.' }, { name: 'interval', type: 'number (ms)', def: '2200', desc: 'Auto-shuffle period; 0 = manual only.' }],
    Demo: () => (<div className="py-14"><ShuffleCards /></div>),
  },
  {
    id: 'scroll-parallax-image', name: 'ScrollParallaxImage', title: 'Parallax image (scrub)', kind: 'effect', category: 'scroll',
    description: 'The image drifts vertically inside its frame as you scroll past — classic scrub parallax.',
    tags: ['animation', 'parallax', 'scroll', 'scrub', 'image'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: parallaxCode, codeFile: 'ScrollParallaxImage.jsx',
    usage: `import ScrollParallaxImage from './components/ScrollParallaxImage.jsx';\n\n<ScrollParallaxImage src="/hero.jpg" speed={0.22} caption="Dolomites, shot on film" />`,
    props: [{ name: 'speed', type: 'number', def: '0.18', desc: 'Travel distance as a fraction of frame height.' }, { name: 'caption', type: 'string', def: '—', desc: 'Optional glass caption pill.' }],
    Demo: () => (<div className="mx-auto max-w-4xl px-6 py-16"><ScrollParallaxImage caption="Scroll — the image drifts inside its frame" speed={0.22} /></div>),
  },
  {
    id: 'animated-counter', name: 'AnimatedCounter', title: 'Animated counter', kind: 'effect', category: 'micro',
    description: 'Standalone count-up number: triggers on view, supports prefix, suffix and decimals.',
    tags: ['animation', 'counter', 'number', 'micro', 'scroll'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: counterCode, codeFile: 'AnimatedCounter.jsx',
    usage: `import AnimatedCounter from './components/AnimatedCounter.jsx';\n\n<p><AnimatedCounter to={212} prefix="+" suffix="%" /> bookings</p>`,
    props: [{ name: 'to', type: 'number', def: '212', desc: 'Target value.' }, { name: 'decimals', type: 'number', def: '0', desc: 'Fraction digits (e.g. 4.9).' }, { name: 'duration', type: 'number (ms)', def: '1500', desc: 'Count duration.' }],
    Demo: () => (<div className="flex flex-wrap items-center justify-center gap-14 py-16 text-center"><div><p className="text-5xl font-light text-neutral-900"><AnimatedCounter to={212} prefix="+" suffix="%" /></p><p className="mt-2 text-xs uppercase tracking-widest text-neutral-500">Bookings lift</p></div><div><p className="text-5xl font-light text-neutral-900"><AnimatedCounter to={4.9} decimals={1} suffix="/5" /></p><p className="mt-2 text-xs uppercase tracking-widest text-neutral-500">Client rating</p></div><div><p className="text-5xl font-light text-neutral-900"><AnimatedCounter to={120} suffix="+" /></p><p className="mt-2 text-xs uppercase tracking-widest text-neutral-500">Sites shipped</p></div></div>),
  },
  {
    id: 'confetti-burst', name: 'ConfettiBurst', title: 'Confetti burst button', kind: 'effect', category: 'micro',
    description: 'Click fires a radial burst of randomised confetti pieces from the button.',
    tags: ['animation', 'confetti', 'burst', 'button', 'micro', 'playful'], deps: REACT_ONLY, perf: 'low', mobileOk: true,
    code: confettiCode, codeFile: 'ConfettiBurst.jsx',
    usage: `import ConfettiBurst from './components/ConfettiBurst.jsx';\n\n<ConfettiBurst onBurst={() => toast('Done!')}>Celebrate</ConfettiBurst>`,
    props: [{ name: 'pieces', type: 'number', def: '26', desc: 'Particles per burst.' }, { name: 'onBurst', type: '() => void', def: '—', desc: 'Called on click.' }],
    Demo: () => (<div className="flex flex-wrap items-center justify-center gap-10 py-20"><ConfettiBurst>Celebrate</ConfettiBurst><ConfettiBurst pieces={40}>Bigger party</ConfettiBurst></div>),
  },
];

// Kits — palette entries (code is CSS, not JSX)
const zenithVars = {
  '--background': '#faf8f5', '--foreground': '#1a1a1a', '--card': '#ffffff', '--card-foreground': '#1a1a1a',
  '--primary': '#1a1a1a', '--primary-foreground': '#faf8f5', '--secondary': '#f0ece6', '--secondary-foreground': '#1a1a1a',
  '--muted': '#efeae4', '--muted-foreground': '#6f6a63', '--accent': '#b07d4f', '--accent-foreground': '#ffffff',
  '--deep': '#1a1a1a', '--border': '#e3ddd3', '--ring': '#1a1a1a',
};
const cobaltVars = {
  '--background': '#f7f9fc', '--foreground': '#0f1e33', '--card': '#ffffff', '--card-foreground': '#0f1e33',
  '--primary': '#0f1e33', '--primary-foreground': '#ffffff', '--secondary': '#e8eff7', '--secondary-foreground': '#0f1e33',
  '--muted': '#e8eff7', '--muted-foreground': '#5b6b82', '--accent': '#2563eb', '--accent-foreground': '#ffffff',
  '--deep': '#0b1524', '--border': '#d7e1ee', '--ring': '#2563eb',
};
const nightVars = {
  '--background': '#0b0b0f', '--foreground': '#f4f4f5', '--card': '#141419', '--card-foreground': '#f4f4f5',
  '--primary': '#f4f4f5', '--primary-foreground': '#0b0b0f', '--secondary': '#1c1c22', '--secondary-foreground': '#f4f4f5',
  '--muted': '#1c1c22', '--muted-foreground': '#a1a1aa', '--accent': '#a78bfa', '--accent-foreground': '#0b0b0f',
  '--deep': '#000000', '--border': '#27272a', '--ring': '#a78bfa',
};

export const KITS = [
  {
    id: 'kit-zenith', name: 'zenith.css', title: 'Kit — Zenith (warm light)', kind: 'kit', category: 'kits',
    description: 'Warm stone light palette from the real-estate Zenith kit: cream background, bronze accent.',
    tags: ['kit', 'palette', 'light', 'warm', 'css-variables'], deps: NO_DEPS, perf: 'low', mobileOk: true,
    code: kitCode('Zenith', zenithVars), codeFile: 'zenith.css', vars: zenithVars, mode: 'light',
    usage: `/* Paste into your global CSS, replacing the :root tokens */\n${kitCode('Zenith', zenithVars)}`,
    props: [{ name: 'tokens', type: '15 CSS variables', def: '—', desc: '--background … --ring. Blocks read these automatically.' }],
    Demo: () => <KitDemo vars={zenithVars} mode="light" />,
  },
  {
    id: 'kit-cobalt', name: 'cobalt.css', title: 'Kit — Cobalt (cool light)', kind: 'kit', category: 'kits',
    description: 'Cool blue-grey light palette with a strong cobalt accent. Built for finance & SaaS.',
    tags: ['kit', 'palette', 'light', 'blue', 'css-variables'], deps: NO_DEPS, perf: 'low', mobileOk: true,
    code: kitCode('Cobalt', cobaltVars), codeFile: 'cobalt.css', vars: cobaltVars, mode: 'light',
    usage: `/* Paste into your global CSS, replacing the :root tokens */\n${kitCode('Cobalt', cobaltVars)}`,
    props: [{ name: 'tokens', type: '15 CSS variables', def: '—', desc: '--background … --ring. Blocks read these automatically.' }],
    Demo: () => <KitDemo vars={cobaltVars} mode="light" />,
  },
  {
    id: 'kit-night', name: 'night.css', title: 'Kit — Night (dark)', kind: 'kit', category: 'kits',
    description: 'Near-black dark palette with a violet accent. Set this on :root and the whole docs site goes dark.',
    tags: ['kit', 'palette', 'dark', 'violet', 'css-variables'], deps: NO_DEPS, perf: 'low', mobileOk: true,
    code: kitCode('Night', nightVars), codeFile: 'night.css', vars: nightVars, mode: 'dark',
    usage: `/* Paste into your global CSS, replacing the :root tokens */\n${kitCode('Night', nightVars)}`,
    props: [{ name: 'tokens', type: '15 CSS variables', def: '—', desc: '--background … --ring. Blocks read these automatically.' }],
    Demo: () => <KitDemo vars={nightVars} mode="dark" />,
  },
];

export const ALL_ITEMS = [...ITEMS, ...KITS];

export function getItem(id) {
  return ALL_ITEMS.find((i) => i.id === id);
}

export function itemsForCatalogue(id) {
  if (id === 'sections') return ITEMS.filter((i) => i.kind === 'section');
  if (id === 'components') return ITEMS.filter((i) => i.kind === 'component');
  if (id === 'animation') return ITEMS.filter((i) => i.kind === 'effect');
  if (id === 'loaders') return ITEMS.filter((i) => i.kind === 'loader');
  if (id === 'kits') return KITS;
  return [];
}

export function relatedTo(item, count = 3) {
  return ALL_ITEMS.filter((i) => i.id !== item.id && (i.category === item.category || i.kind === item.kind))
    .slice(0, count);
}
