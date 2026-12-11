// StickyStackCards — cards stick and stack as you scroll. Pure CSS sticky, no library.
// Copy-paste ready: React only, no dependencies.
export default function StickyStackCards({
  eyebrow = 'How it works',
  title = 'Three steps, zero friction',
  steps = [
    { number: '01', title: 'Pick your blocks', description: 'Browse the catalogue and copy any section, component or animation into your project.', color: '#171717' },
    { number: '02', title: 'Make it yours', description: 'Every block is a plain React file. Restyle it with Tailwind or CSS variables — no lock-in.', color: '#404040' },
    { number: '03', title: 'Ship it', description: 'Compose the blocks into pages, deploy anywhere. The code you copied is the code you own.', color: '#737373' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>

        <div className="mt-14">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="sticky mb-6 flex min-h-[300px] flex-col justify-between rounded-3xl p-8 text-white shadow-2xl lg:p-12"
              style={{
                background: step.color,
                top: `calc(96px + ${i * 18}px)`,
              }}
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-medium uppercase tracking-[0.25em] text-white/60">
                  Step {step.number}
                </span>
                <span className="text-6xl font-light text-white/20 lg:text-8xl">{step.number}</span>
              </div>
              <div className="mt-16 max-w-xl">
                <h3 className="text-3xl font-light tracking-tight lg:text-4xl">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/75">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
