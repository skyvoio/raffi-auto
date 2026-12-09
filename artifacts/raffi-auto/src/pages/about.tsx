import { ArrowRight } from 'lucide-react';
import { CallStrip, PageHero, Reveal, SectionHead } from '@/components/site';

const PROMISES = [
  { n: '01', title: 'Free and accurate estimates', body: 'Estimates are completed by appointment.' },
  { n: '02', title: 'Lifetime written warranty', body: 'Raffi Auto says repairs are guaranteed for as long as you own your vehicle.' },
  { n: '03', title: 'Authorized collision repair', body: 'Authorized Collision Repair Company by the Insurance Industry and Auto Dealers.' },
  { n: '04', title: 'All makes and models', body: 'Collision repair and painting services for vehicles across the auto industry.' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        image="./assets/gallery/facility-01.jpg"
        title={<>Family-owned.<br /><span className="text-[var(--signal)]">Since 1998.</span></>}
        intro="Raffi Auto Corp. is an automotive collision repair company in Ajax, Ontario, repairing all makes and models."
      />

      <section className="bg-[#FBF9F4] py-28 md:py-36">
        <div className="wrap grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
            <SectionHead num="01" eyebrow="The customer promise" title="Careful work. Honest advice." />
          </div>
          <Reveal className="space-y-6 text-lg leading-relaxed text-[#2B3540] md:col-span-7 md:col-start-6">
            <p className="font-display text-2xl font-extrabold leading-snug text-[#1E262E] md:text-3xl">Family-owned automotive collision repair in Ajax since 1998.</p>
            <p>Raffi Auto says its work is guided by attention to detail, honest advice, and support for customers from start to finish.</p>
            <p>The company’s customer promise is to make the repair process as clear and worry-free as possible.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#1E262E] py-28 text-[#F4F1EA] md:py-36">
        <div className="wrap">
          <SectionHead light num="02" eyebrow="Services and guarantees" title={<>Repair work, backed by <span className="text-[var(--signal)]">a clear promise.</span></>} />
          <ol className="mt-20 grid gap-px bg-white/10 md:grid-cols-4">
            {PROMISES.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 100} className="bg-[#1E262E] p-8 md:pt-12">
                <p className="font-wide text-3xl font-black text-[var(--signal)]">{s.n}</p>
                <h3 className="mt-6 font-display text-xl font-extrabold">{s.title}</h3>
                <p className="mt-3 text-sm text-[#F4F1EA]/70">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-20 max-w-3xl text-lg text-[#F4F1EA]/80">
            The company also states that it uses state-of-the-art equipment and products. Contact Raffi Auto to discuss your vehicle and arrange an estimate appointment.
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F4F1EA] py-28 md:py-36">
        <div className="wrap grid gap-16 md:grid-cols-12 md:items-center">
          <Reveal className="relative md:col-span-6">
            <img src="./assets/gallery/paint-02.jpg" alt="Illustrative automotive painting-service image" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <span className="ph-tag left-3 top-3">Illustrative</span>
            <div className="absolute -bottom-6 -right-2 bg-[var(--signal)] px-6 py-5 text-[#FBF9F4] md:-right-8">
              <p className="font-display text-2xl font-black leading-tight">A written<br />lifetime warranty.</p>
            </div>
          </Reveal>
          <div className="md:col-span-5 md:col-start-8">
            <SectionHead num="03" eyebrow="Repair and painting services" title="All makes and models." />
            <Reveal className="mt-8 space-y-5 text-lg text-[#2B3540]">
              <p>Raffi Auto provides auto body repair and painting services. Its official site describes a lifetime written warranty for as long as you own your vehicle.</p>
              <p>All estimates are completed by appointment. The company says an appointment can include minor disassembly to assess visible damage and, in most cases, costs are known before repairs begin.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF9F4] py-28 md:py-36">
        <div className="wrap grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionHead num="04" eyebrow="Visit Raffi Auto" title={<>Questions about a repair?</>} />
          </div>
          <Reveal className="space-y-6 text-lg text-[#2B3540] md:col-span-5 md:col-start-8">
            <p>Call or visit the shop at 170 Fuller Rd., Unit 10, Ajax, Ontario. Estimates are free and arranged by appointment.</p>
            <a href="./estimates.html" className="btn btn-signal" data-testid="link-about-estimate">Request an Estimate <ArrowRight className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </section>
      <CallStrip />
    </>
  );
}
