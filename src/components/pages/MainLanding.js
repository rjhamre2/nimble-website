import React, { useState } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Truck,
  Check,
  ShoppingCart,
  MessageSquare,
  ChevronDown,
} from 'lucide-react';
import WaitlistForm from '../WaitlistForm';
import WhatsAppMockup from '../WhatsAppMockup';
import RtoCalculator from '../RtoCalculator';

const STATS = [
  { value: '34% → 14%', label: 'Average RTO drop' },
  { value: '22%', label: 'COD orders converted to UPI' },
  { value: '80%+', label: 'Support queries auto-resolved' },
  { value: '0%', label: 'Markup on Meta message rates' },
];

const INTEGRATIONS = [
  'Shopify',
  'Meta Cloud API',
  'Shiprocket',
  'Razorpay',
  'Delhivery',
  'Bluedart',
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Confirm COD & convert to UPI',
    description:
      'Checks delivery addresses on WhatsApp before dispatch and offers a quick UPI discount so cash buyers pay upfront.',
    highlight: '22% COD → UPI conversion',
  },
  {
    icon: ShoppingCart,
    title: 'Recover abandoned carts',
    description:
      'Messages shoppers within 15 minutes of drop-off, answers product or sizing questions from your catalog, and shares a 1-tap checkout link.',
    highlight: '+26.8% carts recovered',
  },
  {
    icon: Truck,
    title: 'Automate order tracking',
    description:
      'Pulls live Shiprocket updates to answer "Where is my order?" and exchange requests in under 2 seconds, 24/7.',
    highlight: '80%+ tickets resolved',
  },
  {
    icon: MessageSquare,
    title: 'Send targeted broadcasts',
    description:
      'Groups customers by purchase history and COD reliability to send clean product cards—without paying per-message markups.',
    highlight: '0% Meta markup',
  },
];

const COMPARISON = [
  {
    feature: 'Built for Indian D2C',
    basic: 'Generic keyword trees',
    enterprise: 'Broad marketing suites',
    nimble: 'Purpose-built for COD, Hinglish & UPI',
  },
  {
    feature: 'Address & COD verification',
    basic: 'Not included',
    enterprise: 'Static templates only',
    nimble: 'AI address check + pin-code risk scoring',
  },
  {
    feature: 'COD to UPI conversion',
    basic: 'Not included',
    enterprise: 'Manual payment links',
    nimble: 'Automated 1-tap UPI incentive flow',
  },
  {
    feature: 'Order tracking (WISMO)',
    basic: 'Keyword auto-replies',
    enterprise: 'Often needs human agents',
    nimble: 'Live Shiprocket sync, 80%+ automated',
  },
  {
    feature: 'Meta API markup',
    basic: '10%–25% markup',
    enterprise: 'Retainer + message markup',
    nimble: '0% markup (pay Meta directly)',
  },
];

const PLANS = [
  {
    name: 'Starter',
    audience: 'For stores up to 50 orders/day',
    price: '₹1,999',
    note: 'Pays for itself by preventing ~13 RTOs/mo',
    features: [
      'Up to 1,500 orders / month',
      '1,500 AI support resolutions / month',
      '10,000 broadcast recipients / month',
      'COD confirmation & 1-tap UPI links',
      'Abandoned cart recovery',
    ],
    cta: 'Start 14-day pilot',
    featured: false,
  },
  {
    name: 'Growth',
    audience: 'For scaling brands (50–200 orders/day)',
    price: '₹2,999',
    note: 'Pays for itself by preventing ~19 RTOs/mo',
    features: [
      'Up to 6,000 orders / month',
      '6,000 AI support resolutions / month',
      '50,000 broadcast recipients / month',
      'Catalog carousel broadcasts & segmentation',
      'Live Shiprocket & Delhivery tracking',
    ],
    cta: 'Start 14-day pilot',
    featured: true,
  },
  {
    name: 'Scale',
    audience: 'For high-volume brands (200–500+ orders/day)',
    price: '₹6,999',
    note: 'Custom pricing above 500 orders/day',
    features: [
      '15,000+ orders / month',
      '15,000 AI support resolutions / month',
      '2,00,000 broadcast recipients / month',
      'Custom NDR & doorstep exchange flows',
      'Custom webhooks, ERP sync & dedicated support',
    ],
    cta: 'Talk to our team',
    featured: false,
  },
];

const FAQS = [
  {
    q: 'How long does it take to set up nimbleAI?',
    a: 'About 5 minutes. You connect your Shopify store and official WhatsApp Business account through Meta Embedded Signup—no developer or custom code needed.',
  },
  {
    q: 'Do you charge a markup on WhatsApp messages?',
    a: 'No. You pay Meta directly at their official India rates (₹0.8631 for marketing and ₹0.1150 for utility messages) via your own card or a Razorpay wallet.',
  },
  {
    q: 'How does COD-to-UPI conversion work for customers?',
    a: 'Right after a customer places a Cash on Delivery order, nimbleAI messages them on WhatsApp to confirm their address and offers a small instant discount if they switch to UPI via Razorpay.',
  },
  {
    q: 'Which courier partners are supported for order tracking?',
    a: 'nimbleAI integrates directly with Shiprocket, giving real-time tracking updates across Delhivery, Bluedart, Shadowfax, and other major Indian couriers.',
  },
  {
    q: 'What happens during the 14-day pilot?',
    a: 'You run nimbleAI live on your store for 14 days so you can measure confirmed COD orders, UPI conversions, and automated support replies before your paid plan begins.',
  },
];

export default function MainLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-trust-600 selection:text-white">

      {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">

            {/* Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-medium text-slate-700">
                Built for Indian Shopify D2C brands
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-slate-900 leading-[1.1]">
                Cut COD returns.{' '}
                <span className="text-trust-600">Turn WhatsApp into revenue.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                nimbleAI confirms COD orders on WhatsApp, converts cash buyers to UPI before dispatch, recovers abandoned carts, and answers delivery questions automatically.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="#waitlist"
                  className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Start 14-day pilot</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#rto-calculator"
                  className="px-6 py-3.5 border border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900 text-sm rounded-xl text-center font-medium transition-colors bg-white"
                >
                  Estimate your savings
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  5-minute Shopify setup
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  Official Meta Cloud API
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  Live Shiprocket tracking
                </span>
              </div>
            </div>

            {/* Interactive WhatsApp Preview */}
            <div className="lg:col-span-5">
              <WhatsAppMockup />
            </div>
          </div>

          {/* Key Outcomes Strip */}
          <div className="mt-16 pt-10 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-finops">
                  {s.value}
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. INTEGRATIONS STRIP ────────────────────────────────────────────── */}
      <section className="py-10 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider shrink-0">
            Connects in under 5 minutes with
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
            {INTEGRATIONS.map((name) => (
              <span
                key={name}
                className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. CORE FEATURES ─────────────────────────────────────────────────── */}
      <section id="features" className="py-20 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-trust-600">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Everything your WhatsApp channel needs
            </h2>
            <p className="text-base text-slate-600">
              Four automated workflows built around how Indian shoppers actually buy, ask questions, and pay on Shopify.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-2xl p-7 hover:border-slate-300 transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-trust-50 text-trust-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100">
                    <span className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                      {item.highlight}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. SAVINGS CALCULATOR ────────────────────────────────────────────── */}
      <RtoCalculator />

      {/* ── 5. COMPARISON TABLE ──────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-trust-600">
              Comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Built for Indian D2C, not generic support
            </h2>
            <p className="text-base text-slate-600">
              Handle COD verification, Hinglish replies, and courier tracking without enterprise retainers or message markups.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-5 font-semibold text-slate-700">Capability</th>
                  <th className="py-4 px-5 font-semibold">Basic chatbots</th>
                  <th className="py-4 px-5 font-semibold">Enterprise tools</th>
                  <th className="py-4 px-5 font-semibold text-trust-700 bg-trust-50/70">nimbleAI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 px-5 font-medium text-slate-900">{row.feature}</td>
                    <td className="py-4 px-5 text-slate-500">{row.basic}</td>
                    <td className="py-4 px-5 text-slate-500">{row.enterprise}</td>
                    <td className="py-4 px-5 text-slate-900 font-medium bg-trust-50/40">{row.nimble}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 6. PRICING ───────────────────────────────────────────────────────── */}
      <section id="pricing" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-trust-600">
              Pricing
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Simple pricing that scales with your orders
            </h2>
            <p className="text-base text-slate-600">
              Start with a 14-day live pilot on your store. No setup fee, and 0% markup on Meta messaging rates.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-7 bg-white flex flex-col justify-between space-y-6 ${
                  plan.featured
                    ? 'border-2 border-trust-600 shadow-lg relative'
                    : 'border border-slate-200'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-trust-600 text-white text-[11px] font-semibold">
                    Most popular
                  </span>
                )}

                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{plan.audience}</p>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-slate-900 tabular-finops">{plan.price}</span>
                      <span className="text-sm text-slate-500">/ month</span>
                    </div>
                    <p className="text-xs text-emerald-700 font-medium mt-1.5">
                      {plan.note}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-sm text-slate-600">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#waitlist"
                  className={`w-full py-3 rounded-xl text-sm font-semibold text-center transition-colors block ${
                    plan.featured
                      ? 'bg-trust-600 hover:bg-trust-700 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>

          {/* 0% Markup Note */}
          <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-slate-900">
                0% markup on Meta WhatsApp rates
              </h4>
              <p className="text-sm text-slate-600 max-w-3xl">
                Connect your own card via Meta Embedded Signup or top up a Razorpay wallet. You pay Meta&apos;s exact India rates (₹0.8631 per marketing message and ₹0.1150 per utility message)—nothing extra added on top.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. FAQ ───────────────────────────────────────────────────────────── */}
      <section id="faq" className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-trust-600">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Common questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 8. GET STARTED / WAITLIST ────────────────────────────────────────── */}
      <section id="waitlist" className="py-20 sm:py-24 bg-slate-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Start your 14-day pilot
            </h2>
            <p className="text-base text-slate-600">
              Share your store details below. Our team will help you connect Shopify and WhatsApp in minutes.
            </p>
          </div>

          <WaitlistForm />
        </div>
      </section>

    </div>
  );
}
