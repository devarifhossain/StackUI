// ShuffleCards — a deck that endlessly shuffles its top card to the back. Click to shuffle now.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useState } from 'react';

export default function ShuffleCards({
  cards = [
    { title: 'Design', note: 'Tokens first, pixels second.', color: '#171717' },
    { title: 'Motion', note: 'Meaningful, budgeted, gone in 600ms.', color: '#404040' },
    { title: 'Code', note: 'Semantic, typed, boring on purpose.', color: '#2563eb' },
    { title: 'Ship', note: 'Friday deploys welcome here.', color: '#b07d4f' },
  ],
  interval = 2200,        // ms per auto-shuffle (0 disables)
  className = '',
  style,
}) {
  const [order, setOrder] = useState(cards.map((_, i) => i));

  useEffect(() => {
    if (!interval) return;
    const t = setInterval(() => setOrder((o) => [...o.slice(1), o[0]]), interval);
    return () => clearInterval(t);
  }, [interval]);

  function shuffleNow() {
    setOrder((o) => [...o.slice(1), o[0]]);
  }

  return (
    <div className={`flex flex-col items-center ${className}`} style={style}>
      <div className="relative h-[300px] w-[min(88vw,380px)]">
        {order.map((cardIndex, position) => {
          const card = cards[cardIndex];
          const depth = order.length - 1 - position;
          return (
            <button
              key={card.title}
              type="button"
              onClick={position === 0 ? shuffleNow : undefined}
              aria-label={position === 0 ? `Shuffle ${card.title} to the back` : undefined}
              className="absolute inset-0 flex flex-col justify-between rounded-3xl p-8 text-left text-white shadow-2xl transition-all duration-700"
              style={{
                background: card.color,
                transform: `translateY(${depth * 14}px) scale(${1 - depth * 0.045}) rotate(${depth * -1.2}deg)`,
                zIndex: order.length - depth,
                opacity: position === 0 ? 1 : 0.92,
              }}
            >
              <span className="flex items-start justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-white/60">Card 0{cardIndex + 1}</span>
                <span className="text-xs text-white/60">{position === 0 ? 'Click to shuffle' : ''}</span>
              </span>
              <span>
                <span className="block text-4xl font-light tracking-tight">{card.title}</span>
                <span className="mt-2 block text-white/75">{card.note}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-12 flex gap-2" aria-hidden="true">
        {cards.map((c, i) => (
          <span key={c.title} className="h-2 rounded-full transition-all duration-500" style={{ width: order[0] === i ? 26 : 8, background: order[0] === i ? '#171717' : '#d4d4d8' }} />
        ))}
      </div>
    </div>
  );
}
