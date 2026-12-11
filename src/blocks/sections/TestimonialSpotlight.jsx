// TestimonialSpotlight — one giant quote, switchable between featured clients.
// Copy-paste ready: React only, no dependencies.
import { useState } from 'react';

export default function TestimonialSpotlight({
  eyebrow = 'Client words',
  testimonials = [
    { quote: 'Stack rebuilt our site and bookings doubled in a quarter. It’s the first redesign our ops team didn’t have to apologise for.', name: 'Maya Chen', role: 'Head of Growth, Northwind', metric: '+212% bookings', initials: 'MC' },
    { quote: 'They said no to three of our ideas — and were right every time. The site finally sounds like us.', name: 'Jonas Weber', role: 'Founder, Studio Weber', metric: '3× qualified leads', initials: 'JW' },
    { quote: 'Senior hands on every call, live previews every week. The calmest launch we’ve ever run.', name: 'Priya Nair', role: 'Frontend Lead, Helios', metric: '0.4s LCP', initials: 'PN' },
  ],
  className = '',
  style,
}) {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  return (
    <section className={`bg-neutral-950 text-white ${className}`} style={style}>
      <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">{eyebrow}</p>
        <div className="mt-6 flex justify-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (<svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>))}
        </div>
        <blockquote key={index} className="mx-auto mt-8 min-h-[10rem] max-w-3xl text-3xl font-light leading-snug tracking-tight lg:text-4xl" style={{ animation: 'fadeInOpacity .6s ease both' }}>
          “{t.quote}”
        </blockquote>
        <p className="mt-8 inline-flex rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-emerald-300">{t.metric}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-xs font-semibold text-neutral-900">{t.initials}</span>
          <span className="text-left">
            <span className="block text-sm font-medium">{t.name}</span>
            <span className="block text-xs text-neutral-400">{t.role}</span>
          </span>
        </div>
        <div className="mt-10 flex items-center justify-center gap-2">
          {testimonials.map((item, i) => (
            <button key={item.name} type="button" onClick={() => setIndex(i)} aria-label={`Show testimonial from ${item.name}`} aria-current={i === index} className="h-2 rounded-full transition-all duration-500" style={{ width: i === index ? 28 : 8, background: i === index ? '#fff' : 'rgba(255,255,255,.3)' }} />
          ))}
        </div>
      </div>
      <style>{`@keyframes fadeInOpacity { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }`}</style>
    </section>
  );
}
