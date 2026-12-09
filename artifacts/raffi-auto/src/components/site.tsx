import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BIZ, NAV, config, type PageKey } from '@/lib/site';

/* ---------- Raffi Auto logo lockup ---------- */
export function Logo({ tone = 'dark', compact = false }: { tone?: 'dark' | 'light'; compact?: boolean }) {
  const fg = tone === 'dark' ? 'var(--ink)' : 'var(--paper)';
  return (
    <span className={`inline-flex ${compact ? 'items-center gap-3' : 'flex-col items-start'}`} data-testid="img-logo">
      {compact ? (
        <>
            <span className="block h-11 w-[4.25rem] shrink-0 overflow-hidden rounded-sm bg-[#0B1017]">
            <img src="./assets/logo/raffi-auto-emblem.png" alt="" className="h-full w-full object-cover" />
          </span>
          <span className="leading-none" style={{ color: fg }}>
            <span className="block font-wide text-[1.05rem] font-extrabold uppercase tracking-[.06em]">
              Raffi Auto<span style={{ color: 'var(--ra-gold)' }}>.</span>
            </span>
          </span>
          <span className="sr-only">Raffi Auto Corp.</span>
        </>
      ) : (
        <img src="./assets/logo/raffi-auto-corp.png" alt="Raffi Auto Corp." className="h-auto w-40 max-w-full rounded-sm" />
      )}
    </span>
  );
}

/* ---------- Reveal on scroll ---------- */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'section' | 'li' }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/* ---------- Header ---------- */
export function Header({ page }: { page: PageKey; overlay: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const first = panelRef.current?.querySelector<HTMLElement>('a,button');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
      if (e.key === 'Tab' && panelRef.current) {
        const els = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a,button'));
        const a = els[0], z = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-[#243042] bg-[#0B1017]/95 text-white backdrop-blur-md transition-colors duration-500"
    >
      <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? 'h-16' : 'h-20'}`}>
        <a href="./index.html" aria-label="Raffi Auto Corp. home" data-testid="link-home-logo">
          <Logo tone="light" compact />
        </a>
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {NAV.map((n) => (
              <li key={n.key}>
                <a
                  href={n.href}
                  aria-current={page === n.key ? 'page' : undefined}
                  data-testid={`link-nav-${n.key}`}
                   className="group relative py-2 text-[.9rem] font-medium text-white transition-colors hover:text-[#F2C21A]"
                >
                  {n.label}
                  <span className={`absolute -bottom-0.5 left-0 h-[2px] bg-[var(--ra-gold)] transition-all duration-300 ${page === n.key ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href={BIZ.tel} data-testid="link-header-phone" className="hidden items-center gap-2 font-mono text-sm text-white transition-colors hover:text-[#F2C21A] xl:flex">
            <Phone className="h-4 w-4 text-[var(--ra-gold)]" aria-hidden /> {BIZ.phone}
          </a>
          <a href="./estimates.html" className="btn btn-signal !hidden whitespace-nowrap !px-4 !py-2.5 xl:!inline-flex" data-testid="link-header-estimate">
            Request an Estimate
          </a>
          <button
            ref={btnRef}
            type="button"
            className="grid h-11 w-11 place-items-center text-white transition-colors hover:text-[#F2C21A] xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            data-testid="button-menu-open"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col bg-[#141C27] text-white animate-in fade-in duration-300"
        >
          <div className="wrap flex h-20 items-center justify-between">
            <Logo tone="light" compact />
            <button type="button" aria-label="Close menu" className="grid h-11 w-11 place-items-center" onClick={() => { setOpen(false); btnRef.current?.focus(); }} data-testid="button-menu-close">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex-1 overflow-y-auto pt-6">
            <ul>
              {NAV.map((n, i) => (
                <li key={n.key} className="border-b border-white/10 rise" style={{ animationDelay: `${i * 50}ms` }}>
                  <a href={n.href} aria-current={page === n.key ? 'page' : undefined} className="flex items-baseline justify-between py-4 font-display text-3xl font-extrabold" data-testid={`link-mobile-${n.key}`}>
                    <span className={page === n.key ? 'text-[var(--ra-gold)]' : ''}>{n.label}</span>
                    <span className="font-mono text-xs opacity-50">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="wrap grid gap-3 pb-8 pt-6">
            <a href={BIZ.tel} className="btn btn-ghost-light justify-center" data-testid="link-mobile-phone"><Phone className="h-4 w-4" /> Call {BIZ.phone}</a>
            <a href="./estimates.html" className="btn btn-signal justify-center" data-testid="link-mobile-estimate">Request an Estimate</a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  const hours = config().hours ?? [];
  return (
    <footer className="relative overflow-hidden bg-[#0B1017] text-white">
      <div className="wrap py-12 md:py-14">
        <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-white/70">
              {BIZ.tagline}. Located at 170 Fuller Rd., Unit 10, Ajax.
            </p>
            <a href="./estimates.html" className="btn btn-signal mt-6" data-testid="link-footer-estimate">
              Request an Estimate <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-[#B9C8D6]">Visit the shop</p>
            <address className="mt-4 not-italic leading-relaxed text-white/85">{BIZ.street}<br />{BIZ.city}</address>
            <p className="mt-3 text-sm text-white/60">{hours.length ? hours.map((h) => `${h.days}: ${h.time}`).join(' · ') : 'Mon–Fri: 8:00 AM – 5:00 PM · Sat: 9:00 AM – 3:00 PM · Sun: Closed'}</p>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-[#B9C8D6]">Reach us</p>
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              <li><a className="font-display text-xl font-extrabold hover:text-[var(--signal)]" href={BIZ.tel} data-testid="link-footer-phone">{BIZ.phone}</a></li>
              <li><a className="underline decoration-[var(--signal)] underline-offset-4 hover:text-[var(--signal)]" href={`mailto:${BIZ.email}`} data-testid="link-footer-email">{BIZ.email}</a></li>
            </ul>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-[#B9C8D6]">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-white/80">
              {NAV.map((n) => <li key={n.key}><a className="hover:text-[var(--signal)]" href={n.href}>{n.label}</a></li>)}
            </ul>
          </nav>
        </div>
        <div className="mt-6 flex flex-col justify-between gap-3 font-mono text-[.68rem] uppercase tracking-[.12em] text-white/55 md:flex-row">
          <span>&copy; {new Date().getFullYear()} {BIZ.full}</span>
          <span>Photos marked "Illustrative" are placeholders</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page hero (inner pages) ---------- */
export function PageHero({ eyebrow, title, intro, image, imageTag = 'Illustrative image', children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; image: string; imageTag?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate flex min-h-[72dvh] items-end overflow-hidden bg-[#1E262E] text-[#F4F1EA]">
      <img src={image} alt="" aria-hidden className="slowzoom absolute inset-0 -z-20 h-full w-full object-cover opacity-55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1E262E] via-[#1E262E]/60 to-[#1E262E]/30" />
      <span className="ph-tag right-4 top-24">{imageTag}</span>
      <div className="wrap pb-16 pt-36 md:pb-24">
        <p className="eyebrow rise flex items-center gap-3 text-[var(--signal)]"><span className="h-px w-10 bg-current" />{eyebrow}</p>
        <h1 className="rise mt-6 max-w-5xl font-display text-[clamp(2.6rem,7vw,6.2rem)] font-black leading-[.92]" style={{ animationDelay: '120ms' }}>
          {title}
        </h1>
        {intro && <div className="rise mt-8 max-w-2xl text-lg text-[#F4F1EA]/80" style={{ animationDelay: '240ms' }}>{intro}</div>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ num, eyebrow, title, light = false, className = '' }: { num: string; eyebrow: string; title: ReactNode; light?: boolean; className?: string }) {
  return (
    <Reveal className={className}>
      <p className={`eyebrow flex items-center gap-3 ${light ? 'text-[#9AA6B2]' : 'text-[#38434F]'}`}>
        <span className={light ? 'text-[var(--chrome)]' : 'text-[var(--signal)]'}>{num}</span><span className="h-px w-8 bg-current opacity-50" />{eyebrow}
      </p>
      <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.9rem)] font-black leading-[.98]">{title}</h2>
    </Reveal>
  );
}

export function CallStrip() {
  return (
    <section className="bg-[#0B1017] text-white">
      <div className="wrap flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
        <h2 className="max-w-2xl font-display text-[clamp(1.8rem,3.6vw,3rem)] font-black leading-none">
          Collision repair for all makes and models.
        </h2>
        <div className="flex flex-wrap gap-3">
          <a href={BIZ.tel} className="btn border border-white/40 text-white hover:bg-white hover:text-[var(--ra-ink)]" data-testid="link-strip-phone"><Phone className="h-4 w-4" /> {BIZ.phone}</a>
          <a href="./estimates.html" className="btn btn-signal" data-testid="link-strip-estimate">Request an Estimate</a>
        </div>
      </div>
    </section>
  );
}
