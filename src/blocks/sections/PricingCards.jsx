// PricingCards — three tiers with a highlighted middle plan and monthly/yearly toggle.
// Copy-paste ready: React only, no dependencies.
import { useState } from 'react';

export default function PricingCards({
  eyebrow = 'Pricing',
  title = 'Simple, honest pricing',
  plans = [
    { name: 'Starter', monthly: 0, yearly: 0, description: 'For side projects and first launches.', features: ['3 pages', 'Community support', 'stack-ui attribution'], highlighted: false },
    { name: 'Studio', monthly: 49, yearly: 39, description: 'For freelancers and small studios shipping client work.', features: ['Unlimited pages', 'All 800+ blocks', 'Priority support', 'Commercial license'], highlighted: true },
    { name: 'Agency', monthly: 149, yearly: 119, description: 'For teams building at scale.', features: ['Everything in Studio', 'Team seats (10)', 'Custom kits & palettes', 'Slack support'], highlighted: false },
  ],
  className = '',
  style,
}) {
  const [yearlyBilling, setYearlyBilling] = useState(true);

  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 text-center lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mx-auto mt-4 max-w-xl text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>

        <div className="mt-8 inline-flex items-center rounded-full border border-neutral-200 bg-white p-1 text-sm">
          {['Monthly', 'Yearly'].map((label) => {
            const active = (label === 'Yearly') === yearlyBilling;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setYearlyBilling(label === 'Yearly')}
                className={`rounded-full px-4 py-1.5 font-medium transition-colors ${
                  active ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {label}
                {label === 'Yearly' && <span className="ml-1 text-xs opacity-70">−20%</span>}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-4 text-left lg:grid-cols-3">
          {plans.map((plan) => {
            const price = yearlyBilling ? plan.yearly : plan.monthly;
            return (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  plan.highlighted
                    ? 'border-neutral-900 bg-neutral-900 text-white shadow-2xl lg:-my-3 lg:py-11'
                    : 'border-neutral-200 bg-white'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-8 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-neutral-900">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-medium">{plan.name}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${plan.highlighted ? 'text-neutral-300' : 'text-neutral-600'}`}>
                  {plan.description}
                </p>
                <p className="mt-6">
                  <span className="text-5xl font-light tracking-tight">${price}</span>
                  <span className={`ml-2 text-sm ${plan.highlighted ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    / month{yearlyBilling && price > 0 ? ', billed yearly' : ''}
                  </span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 shrink-0 ${plan.highlighted ? 'text-emerald-400' : 'text-emerald-600'}`} aria-hidden="true">
                        <path d="M4 12.5l5 5L20 6.5" />
                      </svg>
                      <span className={plan.highlighted ? 'text-neutral-200' : 'text-neutral-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`mt-8 rounded-full py-3 text-center text-sm font-medium transition-colors ${
                    plan.highlighted
                      ? 'bg-white text-neutral-900 hover:bg-neutral-200'
                      : 'bg-neutral-900 text-white hover:bg-neutral-700'
                  }`}
                >
                  Choose {plan.name}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
