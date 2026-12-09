import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/lib/site';

export function Lightbox({ items, index, onIndex, onClose }: { items: GalleryItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const item = items[index];
  const n = items.length;
  const prev = () => onIndex((index - 1 + n) % n);
  const next = () => onIndex((index + 1) % n);
  const navRef = useRef({ prev, next });
  navRef.current = { prev, next };

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
      else if (e.key === 'ArrowLeft') navRef.current.prev();
      else if (e.key === 'ArrowRight') navRef.current.next();
      else if (e.key === 'Tab' && ref.current) {
        const els = Array.from(ref.current.querySelectorAll<HTMLElement>('button'));
        const a = els[0], z = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      opener?.focus();
    };
  }, []);

  if (!item) return null;
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lb-title"
      aria-describedby="lb-cap"
      className="fixed inset-0 z-[90] flex flex-col bg-[#141a20]/97 text-[#F4F1EA] animate-in fade-in duration-300"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      data-testid="dialog-lightbox"
    >
      <div className="wrap flex h-16 shrink-0 items-center justify-between">
        <span className="font-mono text-xs tracking-[.2em]" aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery (Esc)" className="grid h-11 w-11 place-items-center hover:text-[var(--signal)]" data-testid="button-lightbox-close">
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <figure key={item.src} className="relative max-h-full animate-in fade-in zoom-in-95 duration-300">
          <img src={item.src} alt={item.title} className="max-h-[68dvh] w-auto max-w-full object-contain" />
          <span className="ph-tag left-3 top-3">Shop Archive · original photo</span>
        </figure>
        <button type="button" onClick={prev} aria-label="Previous photo" className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/20 bg-[#1E262E]/70 hover:bg-[var(--signal)] md:left-6" data-testid="button-lightbox-prev">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button type="button" onClick={next} aria-label="Next photo" className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/20 bg-[#1E262E]/70 hover:bg-[var(--signal)] md:right-6" data-testid="button-lightbox-next">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
      <div className="wrap shrink-0 py-6">
        <h2 id="lb-title" className="font-display text-2xl font-extrabold">{item.title}</h2>
        <p id="lb-cap" className="mt-2 max-w-2xl text-sm text-[#F4F1EA]/70">{item.caption}</p>
        <p className="mt-3 font-mono text-[.65rem] uppercase tracking-[.18em] text-[#F4F1EA]/40">Arrow keys to browse, Esc to close</p>
      </div>
    </div>
  );
}
