// ScrollParallaxImage — image drifts inside its frame as you scroll (scrubbed parallax).
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef } from 'react';

export default function ScrollParallaxImage({
  src = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1800&q=80',
  alt = '',
  speed = 0.18,           // fraction of frame height the image travels
  caption,
  className = '',
  style,
}) {
  const frameRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    let raf;
    const update = () => {
      const el = frameRef.current;
      const img = imgRef.current;
      if (!el || !img) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh - rect.top) / (vh + rect.height); // 0 → 1 through the viewport
      const clamped = Math.min(Math.max(p, 0), 1);
      const shift = (clamped - 0.5) * speed * 100;
      img.style.transform = `translateY(${shift}%) scale(1.25)`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [speed]);

  return (
    <figure ref={frameRef} className={`relative overflow-hidden rounded-[2rem] ${className}`} style={style}>
      <img ref={imgRef} src={src} alt={alt} loading="lazy" className="aspect-[16/9] w-full object-cover will-change-transform" />
      {caption && (
        <figcaption className="absolute bottom-5 left-5 rounded-full bg-black/55 px-4 py-2 text-sm text-white backdrop-blur">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
