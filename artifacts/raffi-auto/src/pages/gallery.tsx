import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { CallStrip, PageHero, Reveal } from '@/components/site';
import { Lightbox } from '@/components/lightbox';
import { CATEGORIES, GALLERY, type Category } from '@/lib/site';

export default function Gallery() {
  const [tab, setTab] = useState<'archive' | 'notes'>('archive');
  const [filter, setFilter] = useState<'all' | Category>('all');
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === filter)), [filter]);
  const count = (k: 'all' | Category) => (k === 'all' ? GALLERY.length : GALLERY.filter((g) => g.cat === k).length);

  return (
    <>
      <PageHero
        eyebrow="Photo Gallery"
        image="./assets/gallery/facility-01.jpg"
        imageTag="Illustrative image"
        title={<>Before. After.<br /><span className="text-[var(--signal)]">And everything between.</span></>}
        intro="A record of Raffi Auto's original shop, its people, and repair work. Browse the archive or learn about the collection."
      />
      <section className="bg-[#F4F1EA] py-20 md:py-28">
        <div className="wrap">
          <div role="group" aria-label="Photo gallery collections" className="flex flex-wrap gap-2 border-b border-[#1E262E]/15 pb-6">
            <button type="button" aria-pressed={tab === 'archive'} onClick={() => setTab('archive')} className={`px-5 py-3 text-sm font-semibold transition-colors ${tab === 'archive' ? 'bg-[#1E262E] text-[#F4F1EA]' : 'text-[#2B3540] hover:bg-[#EAE5DA]'}`} data-testid="tab-shop-archive">
              Shop Archive <span className="ml-2 font-mono text-xs opacity-60">{GALLERY.length}</span>
            </button>
            <button type="button" aria-pressed={tab === 'notes'} onClick={() => setTab('notes')} className={`px-5 py-3 text-sm font-semibold transition-colors ${tab === 'notes' ? 'bg-[#1E262E] text-[#F4F1EA]' : 'text-[#2B3540] hover:bg-[#EAE5DA]'}`} data-testid="tab-archive-notes">About the collection</button>
          </div>
          {tab === 'notes' ? (
            <div className="grid min-h-[22rem] gap-10 py-12 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <p className="eyebrow text-[var(--signal-ink)]">Preserved, not polished away</p>
                <h2 className="mt-4 font-display text-4xl font-black leading-tight text-[var(--ink)]">A little history from the shop.</h2>
              </div>
              <p className="text-lg leading-relaxed text-[var(--ink-3)] md:col-span-6 md:col-start-7">These 19 photographs were carried over from Raffi Auto's original gallery. They document the shop, technicians, and repair examples. Their original character remains intact; open any photo to view it larger.</p>
            </div>
          ) : (
            <>
          <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2 border-b border-[#1E262E]/15 pb-6">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-pressed={filter === c.key}
                onClick={() => setFilter(c.key)}
                className={`px-4 py-2.5 text-sm font-semibold transition-colors ${filter === c.key ? 'bg-[#1E262E] text-[#F4F1EA]' : 'text-[#2B3540] hover:bg-[#EAE5DA]'}`}
                data-testid={`button-filter-${c.key}`}
              >
                {c.label} <span className="ml-1 font-mono text-xs opacity-60">{count(c.key)}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{items.length} archive photos shown</p>
          <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {items.map((g, i) => (
              <li key={g.src} className="mb-4 break-inside-avoid animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${i * 50}ms` }}>
                <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden text-left" aria-label={`Open ${g.title}`} data-testid={`button-gallery-${i}`}>
                  <img src={g.src} alt={g.title} loading="lazy" className={`archive-photo w-full object-cover transition-transform duration-[1.1s] group-hover:scale-105 ${g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`} />
                  <span className="ph-tag left-3 top-3">Shop Archive</span>
                  <span className="absolute inset-0 bg-[#1E262E]/0 transition-colors duration-500 group-hover:bg-[#1E262E]/40" />
                  <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center bg-[var(--signal)] text-[#FBF9F4] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Expand className="h-4 w-4" /></span>
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E262E]/90 to-transparent p-4 pt-14 text-[#F4F1EA]">
                    <span className="eyebrow block text-[#F4F1EA]/60">{CATEGORIES.find((c) => c.key === g.cat)?.label}</span>
                    <span className="mt-1 block font-display text-lg font-extrabold">{g.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
            </>
          )}
        </div>
      </section>

      <CallStrip />
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
