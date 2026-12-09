import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Heart, Lightbulb, Pause, Phone, Play, Star } from 'lucide-react';
import { CallStrip, Reveal, SectionHead } from '@/components/site';
import { BIZ, config } from '@/lib/site';

function useReducedMotion() {
  const [r, setR] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setR(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return r;
}

function youtubeVideoId(raw: string | undefined): string | null {
  if (!raw?.trim() || raw.includes('YOUR_YOUTUBE') || raw.includes('VIDEO_ID')) return null;
  try {
    const url = new URL(raw.trim());
    const host = url.hostname.toLowerCase();
    const allowed = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtu.be'].includes(host);
    if (!allowed || !['https:', 'http:'].includes(url.protocol)) return null;
    let id = '';
    if (host === 'youtu.be' || host === 'www.youtu.be') id = url.pathname.split('/').filter(Boolean)[0] ?? '';
    else if (url.pathname === '/watch') id = url.searchParams.get('v') ?? '';
    else {
      const parts = url.pathname.split('/').filter(Boolean);
      if (['embed', 'shorts', 'live'].includes(parts[0] ?? '')) id = parts[1] ?? '';
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

function HeroMedia() {
  const reduced = useReducedMotion();
  const c = config();
  const v = c.heroVideo;
  const youtubeId = youtubeVideoId(c.youtubeUrl);
  const useYoutube = !!youtubeId && !reduced;
  const useLocalVideo = !useYoutube && !!v?.enabled && !!v.mp4 && !reduced;
  const ref = useRef<HTMLVideoElement>(null);
  const youtubeFrame = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(true);
  const [youtubeLoaded, setYoutubeLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const poster = './assets/drone/hero-poster.jpg';
  const showLocalVideo = useLocalVideo && !failed;
  const showPoster = !useYoutube && !showLocalVideo;
  const showVideoControl = useYoutube || showLocalVideo;
  const youtubeParams = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    playsinline: '1',
    controls: '0',
    loop: '1',
    playlist: youtubeId ?? '',
    rel: '0',
    modestbranding: '1',
    enablejsapi: '1',
    origin: window.location.origin,
  });

  function toggleVideo() {
    if (useYoutube) {
      const command = playing ? 'pauseVideo' : 'playVideo';
      youtubeFrame.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: command, args: [] }),
        'https://www.youtube-nocookie.com',
      );
    } else {
      const el = ref.current;
      if (!el) return;
      if (el.paused) void el.play();
      else el.pause();
    }
    setPlaying((current) => !current);
  }

  return (
    <>
      {useYoutube && youtubeId && (
        <div className="youtube-hero-media absolute inset-0 -z-20 overflow-hidden" aria-hidden="true" data-testid="youtube-hero-background">
          <img src={poster} alt="" className="youtube-hero-poster" />
          <iframe
            ref={youtubeFrame}
            className="youtube-hero-iframe"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${youtubeParams}`}
            title="Raffi Auto homepage background video"
            tabIndex={-1}
            onLoad={() => setYoutubeLoaded(true)}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            data-testid="iframe-hero-youtube"
          />
        </div>
      )}
      {showLocalVideo ? (
        <video
          ref={ref}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden
          onError={() => setFailed(true)}
          data-testid="video-hero"
        >
          {v?.webm && <source src={v.webm} type="video/webm" />}
          <source src={v!.mp4} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      ) : showPoster && (
        <img src={poster} alt="" aria-hidden className="slowzoom absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" data-testid="img-hero-poster" />
      )}
      {showVideoControl && (
        <button
          type="button"
          onClick={toggleVideo}
          disabled={useYoutube && !youtubeLoaded}
          className="absolute bottom-6 right-6 z-10 grid h-11 w-11 place-items-center border border-white/30 text-[#F4F1EA] hover:bg-white/10"
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          data-testid="button-hero-video"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      )}
      {showPoster && (
        <span className="ph-tag bottom-6 right-6">
          {youtubeId && reduced ? 'Background video disabled by reduced-motion preference' : 'Illustrative aerial · video coming soon'}
        </span>
      )}
    </>
  );
}

const BENEFITS = [
  { icon: Heart, title: 'Family-owned since 1998', body: 'A family-owned automotive collision repair company serving customers in Ajax.' },
  { icon: Lightbulb, title: 'Free, accurate estimates', body: 'Estimates are completed by appointment, so the team can assess the vehicle before repairs begin.' },
  { icon: Star, title: 'Written lifetime warranty', body: 'Raffi Auto states that repairs are guaranteed for as long as you own your vehicle.' },
];

const METRICS = [
  { k: '1998', v: 'Family-owned since' },
  { k: 'All', v: 'Makes and models' },
  { k: 'Free', v: 'Accurate estimates by appointment' },
  { k: 'Lifetime', v: 'Written repair warranty' },
];

const GOOGLE_PROFILE = 'https://www.google.com/maps/place?q=place_id:ChIJK9jlOM3f1IkRJ3KEUGg8MKc';
const GOOGLE_REVIEWS = [
  {
    name: 'Lynn Child',
    date: 'Oct 20, 2026',
    quote: 'I have a 2007 PT Cruiser that was starting to show some rust. I called and went in for an estimate then booked an appointment. The price was right, the service great and the body work outstanding. Thank you Brandon and Raffi.',
  },
  {
    name: 'Julius Grimaldi',
    date: '5 months ago',
    quote: "Raffi and Brandon are the real deal. I've had my van's back bumper fixed 3 times here as we keep backing it up into frozen snow banks (don't ask). Each and every time Raffi and team make it look brand new at a reasonable cost.",
  },
  {
    name: 'Amedeo Popescu',
    date: '4 months ago',
    quote: 'I have attended Raffi Auto, I\'ve dealt with Brandon. I had my bumper and tailgate fixed. Very professional, and work was done in a timely manner. Great prices compared to other places. I would recommend this shop to anyone looking for bodywork. Support your local business.',
  },
];

function Voices() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const paused = hovered || manuallyPaused;
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % GOOGLE_REVIEWS.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused]);
  const review = GOOGLE_REVIEWS[active];
  const previous = () => setActive((current) => (current - 1 + GOOGLE_REVIEWS.length) % GOOGLE_REVIEWS.length);
  const next = () => setActive((current) => (current + 1) % GOOGLE_REVIEWS.length);
  return (
    <section id="google-review" className="bg-[#F4F1EA] py-20 md:py-28" aria-label="Google customer reviews">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1E262E]/15 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-[var(--signal-ink)]">Local voices</p>
            <h2 className="mt-3 font-display text-3xl font-black text-[var(--ink)] md:text-4xl">Good work travels.</h2>
            <p className="mt-3 font-semibold text-[var(--ink-3)]" data-testid="text-google-rating">4.7 ★ · 97 Google Reviews</p>
          </div>
          <a href={GOOGLE_PROFILE} target="_blank" rel="noreferrer" className="font-semibold underline decoration-[var(--signal)] underline-offset-4">View on Google <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
        </div>
        <div
          className="review-card mt-8"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovered(false); }}
          onTouchStart={(event) => {
            if (!(event.target instanceof Element) || !event.target.closest('[data-review-pause-toggle]')) {
              setManuallyPaused(true);
            }
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews from Google"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-[var(--signal)]">Verified customer review</p>
            <div className="review-stars flex gap-1" role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />)}
            </div>
          </div>
          <blockquote key={review.name} className="mt-7 font-display text-[clamp(1.35rem,2.8vw,2.25rem)] font-bold leading-tight text-[var(--ink)]" aria-live="polite">
            &ldquo;{review.quote}&rdquo;
          </blockquote>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-5 border-t border-[#1E262E]/15 pt-5">
            <div className="text-sm text-[var(--ink-3)]">
              <span className="block font-bold text-[var(--ink)]">{review.name}</span>
              <span>Google review · {review.date}</span>
              <a href={GOOGLE_PROFILE} target="_blank" rel="noreferrer" className="mt-1 block font-semibold text-[var(--signal-ink)] underline underline-offset-2" aria-label={`Read ${review.name}'s review on Google`}>Read review on Google</a>
            </div>
            <div className="flex items-center gap-2">
              <span className="mr-2 font-mono text-xs text-[var(--ink-3)]">{active + 1} / {GOOGLE_REVIEWS.length}</span>
              <button type="button" onClick={previous} aria-label="Previous Google review" className="grid h-11 w-11 place-items-center border border-[#142d4b]/25 transition-colors hover:bg-[#142d4b] hover:text-white" data-testid="button-review-prev"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={next} aria-label="Next Google review" className="grid h-11 w-11 place-items-center bg-[#142d4b] text-white transition-colors hover:bg-[var(--signal)]" data-testid="button-review-next"><ChevronRight className="h-5 w-5" /></button>
              <button
                type="button"
                onClick={() => setManuallyPaused((current) => !current)}
                aria-label={manuallyPaused ? 'Resume automatic review rotation' : 'Pause automatic review rotation'}
                aria-pressed={manuallyPaused}
                className="grid h-11 w-11 place-items-center border border-[#142d4b]/25 transition-colors hover:bg-[#142d4b] hover:text-white"
                data-review-pause-toggle
                data-testid="button-review-pause"
              >
                {manuallyPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div className="flex gap-2" role="group" aria-label="Choose a review">
            {GOOGLE_REVIEWS.map((item, index) => (
              <button key={item.name} type="button" onClick={() => setActive(index)} aria-label={`Show review by ${item.name}`} aria-current={active === index ? 'true' : undefined} className={`h-2 transition-all ${active === index ? 'w-8 bg-[var(--signal)]' : 'w-2 bg-[#142d4b]/30 hover:bg-[#142d4b]/60'}`} data-testid={`button-review-dot-${index}`} />
            ))}
          </div>
          <a href="./feedback.html" className="text-sm font-semibold underline decoration-[var(--signal)] underline-offset-4">Share your comments</a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="home-hero relative isolate flex overflow-hidden bg-[#0B1017] text-white">
        <HeroMedia />
        <div className="home-bluewash absolute inset-0 -z-10" />
        <div className="wrap">
          <p className="eyebrow rise flex items-center justify-center gap-3 text-white/85"><span className="h-px w-8 bg-[var(--signal)]" />Ajax, Ontario · Family-owned since 1998<span className="h-px w-8 bg-[var(--signal)]" /></p>
          <h1 className="rise mt-6 font-display font-black">
            Collision Repair.<br />
            <span className="text-white/85">All Makes and Models.</span>
          </h1>
          <div className="home-hero-copy mt-7">
            <p className="rise text-lg text-white/85" style={{ animationDelay: '240ms' }}>
              Family-owned in Ajax since 1998. Raffi Auto provides collision repair and painting services for all makes and models.
            </p>
            <div className="home-hero-actions rise mt-7 flex flex-wrap gap-3" style={{ animationDelay: '340ms' }}>
              <a href="./estimates.html" className="btn btn-signal" data-testid="link-hero-estimate">Request an Estimate <ArrowRight className="h-4 w-4" /></a>
              <a href={BIZ.tel} className="btn btn-ghost-light" data-testid="link-hero-phone"><Phone className="h-4 w-4" /> Call {BIZ.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-section py-16 md:py-24" aria-labelledby="intro-heading">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-[var(--signal-ink)]">Raffi Auto Corp.</p>
            <h2 id="intro-heading" className="mt-3 font-display text-3xl font-black leading-tight text-[var(--ink)] md:text-4xl">A family-owned collision repair shop since 1998.</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-[var(--ink-3)]">Raffi Auto repairs all makes and models in Ajax, Ontario. Estimates are free and completed by appointment.</p>
          </div>
          <ul className="mx-auto mt-12 grid max-w-5xl gap-x-10 gap-y-6 md:grid-cols-3">
            {BENEFITS.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 80} className="benefit-item">
                <b.icon className="h-8 w-8" strokeWidth={1.7} aria-hidden />
                <h3 className="font-display font-extrabold text-[var(--ink)]">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--ink-3)]">{b.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Our track record" className="border-y border-[#2B3E52]/10 bg-[#F4F7FA]">
        <dl className="wrap grid grid-cols-2 md:grid-cols-4">
          {METRICS.map((m, i) => (
            <Reveal key={m.v} delay={i * 70} className={`py-8 md:py-10 ${i % 2 ? 'pl-6' : ''} ${i > 0 ? 'md:border-l md:border-[#2B3E52]/10 md:pl-8' : ''} ${i > 1 ? 'border-t border-[#2B3E52]/10 md:border-t-0' : ''}`}>
              <dt className="sr-only">{m.v}</dt>
              <dd className="font-wide text-[clamp(2rem,4vw,3.3rem)] font-black leading-none text-[var(--ink)]">
                {m.k}
              </dd>
              <dd className="mt-3 max-w-[14rem] text-sm text-[var(--ink-3)]">{m.v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="portfolio-section relative overflow-hidden py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="eyebrow text-[var(--signal-ink)]">Repair, with care</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.8rem)] font-black leading-[.96] text-[var(--ink)]">Good work is in the details.</h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-lg leading-relaxed text-[var(--ink-3)]">From a careful estimate to the final finish, Raffi Auto keeps the repair process clear and personal. Family-owned in Ajax since 1998, serving every make and model.</p>
            <a href="./gallery.html" className="mt-7 inline-flex items-center gap-2 font-semibold text-[var(--ink)] underline decoration-[var(--signal)] underline-offset-4" data-testid="link-featured-gallery">Explore the Shop Archive <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
        <div aria-hidden="true" className="mt-16 border-y border-[#142d4b]/15 bg-[#e1e8ef] py-5">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[.16em] text-[#142d4b]/75">
            <span>Free estimates by appointment</span><span>All makes &amp; models</span><span>Written lifetime warranty</span><span>Ajax, Ontario</span>
          </div>
        </div>
      </section>

      <section className="home-cta py-14 md:py-20">
        <div className="wrap flex">
          <h2 className="font-display text-3xl font-black text-[var(--ink)] md:text-4xl">Need a hand with your vehicle?</h2>
          <p className="mt-3 max-w-xl text-[var(--ink-3)]">Request a free, accurate estimate for collision repair. Estimates are completed by appointment.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="./estimates.html" className="btn btn-signal" data-testid="link-home-cta-estimate">Request an Estimate <ArrowRight className="h-4 w-4" /></a>
            <a href="./gallery.html" className="btn btn-ghost-dark" data-testid="link-featured-gallery">See the full gallery <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#FBF9F4] py-28 md:py-40">
        <span aria-hidden className="pointer-events-none absolute -right-8 top-6 select-none font-wide text-[clamp(8rem,26vw,24rem)] font-black leading-none text-[#1E262E]/[.04]">9PM</span>
        <div className="wrap grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead num="03" eyebrow="The Raffi story" title={<>It started after the kids were asleep.</>} />
          </div>
          <Reveal className="space-y-6 text-lg text-[#2B3540] md:col-span-6 md:col-start-7">
            <p>Raffi Auto is a family-owned automotive collision repair company in Ajax. The company’s official About Us page states that it has been family-owned since 1998.</p>
            <p>The shop describes its customer promise as careful work, honest advice, attention to detail and support from start to finish.</p>
            <p className="font-display text-2xl font-extrabold text-[#1E262E]">Repairs to all makes and models.</p>
            <a href="./about.html" className="btn btn-ghost-dark" data-testid="link-story-about">Read the full story <ArrowRight className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </section>

      {/* FACILITY */}
      <section className="relative isolate min-h-[80dvh] overflow-hidden bg-[#1E262E] text-[#F4F1EA]">
        <img src="./assets/drone/raffi-aerial.jpg" alt="Drone view of the commercial properties and Fuller Road area in Ajax, Ontario" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1E262E] via-[#1E262E]/75 to-transparent" />
        <span className="ph-tag right-4 top-4">Drone photo · Ajax, Ontario</span>
        <div className="wrap flex min-h-[80dvh] items-center py-24">
          <div className="max-w-xl">
            <SectionHead light num="04" eyebrow="Find the shop" title={<>170 Fuller Rd.<br /><span className="text-[var(--signal)]">Unit 10.</span></>} />
            <Reveal className="mt-8 space-y-6 text-[#F4F1EA]/80">
              <p>Raffi Auto is located at 170 Fuller Rd., Unit 10, Ajax, Ontario L1S 7G8. Call ahead to arrange an estimate appointment.</p>
              <div className="flex flex-wrap gap-3">
                <a href="./contact.html" className="btn btn-signal" data-testid="link-facility-directions">Directions & map <ArrowRight className="h-4 w-4" /></a>
                <a href={BIZ.tel} className="btn btn-ghost-light"><Phone className="h-4 w-4" /> {BIZ.phone}</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Voices />
      <CallStrip />
    </>
  );
}
