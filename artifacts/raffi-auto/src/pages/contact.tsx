import { Clock, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { PageHero, Reveal, SectionHead } from '@/components/site';
import { StaticForm, type FieldDef } from '@/components/static-form';
import { BIZ, config } from '@/lib/site';

const FIELDS: FieldDef[] = [
  { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', pattern: '^\\(?\\d{3}\\)?[\\s.\\-]?\\d{3}[\\s.\\-]?\\d{4}$' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', span: 2 },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
];

export default function Contact() {
  const hours = config().hours ?? [];
  const rows = [
    { icon: MapPin, label: 'Address', value: <>{BIZ.street}<br />{BIZ.city}</>, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BIZ.mapQuery)}` },
    { icon: Phone, label: 'Phone', value: BIZ.phone, href: BIZ.tel },
    { icon: Printer, label: 'Fax', value: BIZ.fax },
    { icon: Mail, label: 'Email', value: BIZ.email, href: `mailto:${BIZ.email}` },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        image="./assets/drone/facility-aerial.jpg"
        title={<>Unit 10.<br /><span className="text-[var(--signal)]">Come say hello.</span></>}
        intro="Call or email Raffi Auto, or visit the shop at 170 Fuller Rd., Unit 10 in Ajax."
      />
      <section className="bg-[#FBF9F4]">
        <div className="wrap grid gap-px bg-[#1E262E]/10 py-px sm:grid-cols-2 lg:grid-cols-5">
          {rows.map((r, i) => (
            <Reveal key={r.label} delay={i * 70} className="bg-[#FBF9F4] p-8">
              <r.icon className="h-5 w-5 text-[var(--signal)]" aria-hidden />
              <p className="eyebrow mt-5 text-[#38434F]">{r.label}</p>
              {r.href ? (
                <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="mt-2 block break-words font-display text-lg font-extrabold hover:text-[var(--signal-ink)]" data-testid={`link-contact-${r.label.toLowerCase()}`}>{r.value}</a>
              ) : (
                <p className="mt-2 font-display text-lg font-extrabold">{r.value}</p>
              )}
            </Reveal>
          ))}
          <Reveal delay={280} className="bg-[#FBF9F4] p-8">
            <Clock className="h-5 w-5 text-[var(--signal)]" aria-hidden />
            <p className="eyebrow mt-5 text-[#38434F]">Hours</p>
            {hours.length ? (
              <ul className="mt-2 space-y-1 text-sm font-semibold">{hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}</ul>
            ) : (
              <p className="mt-2 text-sm text-[#38434F]" data-testid="text-hours">Mon–Fri: 8:00 AM – 5:00 PM<br />Sat: 9:00 AM – 3:00 PM<br />Sun: Closed</p>
            )}
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F4F1EA] py-24 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead num="01" eyebrow="Send a message" title="Questions are free." />
            <Reveal className="mt-10">
              <StaticForm formKey="contact" fields={FIELDS} subject="Message from raffiauto.com" submitLabel="Send message" successTitle="Message received." />
            </Reveal>
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <figure className="relative">
              <img src="./assets/drone/plaza-aerial.jpg" alt="Aerial view of the plaza at 170 Fuller Rd. (illustrative placeholder)" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <span className="ph-tag left-3 top-3">Illustrative aerial</span>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E262E] to-transparent p-6 pt-16 text-[#F4F1EA]">
                <p className="eyebrow text-[var(--signal)]">First visit?</p>
                <p className="mt-2 font-display text-xl font-extrabold">Visit Raffi Auto at 170 Fuller Rd., Unit 10, Ajax, Ontario.</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section aria-label="Map" className="relative h-[60dvh] min-h-[380px] bg-[#2B3540]">
        <iframe
          title="Map to Raffi Auto Corp., 170 Fuller Rd. Unit 10, Ajax"
          src={`https://www.google.com/maps?q=${encodeURIComponent(BIZ.mapQuery)}&output=embed`}
          className="h-full w-full grayscale-[60%] contrast-[1.05]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          data-testid="iframe-map"
        />
      </section>
    </>
  );
}
