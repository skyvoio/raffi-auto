import { MapPin, Phone } from 'lucide-react';
import { PageHero, Reveal } from '@/components/site';
import { StaticForm, type FieldDef } from '@/components/static-form';
import { BIZ, config } from '@/lib/site';

const year = new Date().getFullYear() + 1;
const FIELDS: FieldDef[] = [
  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', pattern: '^\\(?\\d{3}\\)?[\\s.\\-]?\\d{3}[\\s.\\-]?\\d{4}$', placeholder: '905-555-0123' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', span: 2 },
  { name: 'vehicle_year', label: 'Vehicle year', type: 'number', required: true, min: 1950, max: year, placeholder: '2019' },
  { name: 'vehicle_make', label: 'Make', required: true, placeholder: 'Honda' },
  { name: 'vehicle_model', label: 'Model', required: true, placeholder: 'Civic', span: 2 },
  { name: 'damage', label: 'Brief description of damage', type: 'textarea', required: true, placeholder: 'What happened, and where on the car?' },
  { name: 'comments', label: 'Additional comments', type: 'textarea', placeholder: 'Anything else Raffi Auto should know?' },
];

export default function Estimates() {
  const uploads = !!config().estimatePhotoUploads;
  return (
    <>
      <PageHero
        eyebrow="Estimates"
        image="./assets/gallery/collision-01.jpg"
        title={<>Free estimate.<br /><span className="text-[var(--signal)]">By appointment.</span></>}
        intro="Raffi Auto provides free, accurate estimates for collision repairs. All estimates are completed by appointment."
      />
      <section className="bg-[#F4F1EA] py-24 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-4xl font-black">Request an estimate appointment</h2>
            <p className="mb-10 mt-3 text-[#38434F]">Share your vehicle details and describe the visible damage. An appointment allows the team to assess the vehicle; in most cases, you will know the costs before repairs begin.</p>
            <StaticForm formKey="estimate" fields={FIELDS} subject="Estimate appointment request from raffiauto.com" submitLabel="Send appointment request" photos={uploads} successTitle="Appointment request received.">
              {!uploads && (
                <p className="mt-6 border border-dashed border-[#1E262E]/25 p-4 text-sm text-[#38434F]">
                  Have photos? Email them to <a className="font-semibold underline decoration-[var(--signal)]" href={`mailto:${BIZ.email}?subject=Estimate photos`}>{BIZ.email}</a> with your name and vehicle. A wide shot plus a close-up of the damage helps most.
                </p>
              )}
            </StaticForm>
          </Reveal>
          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal className="sticky top-28 bg-[#1E262E] p-8 text-[#F4F1EA] md:p-10">
              <p className="eyebrow text-[var(--signal)]">Arrange a visit</p>
              <h3 className="mt-4 font-display text-3xl font-black leading-tight">All estimates are by appointment.</h3>
              <p className="mt-4 text-[#F4F1EA]/75">Call Raffi Auto to arrange a time. The shop says a minor disassembly may be done to assess visible damage.</p>
              <a href={BIZ.tel} className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6 font-display text-2xl font-extrabold hover:text-[var(--signal)]" data-testid="link-estimate-phone">
                <Phone className="h-5 w-5 text-[var(--signal)]" /> {BIZ.phone}
              </a>
              <a href="./contact.html" className="mt-4 flex items-start gap-3 text-[#F4F1EA]/85 hover:text-[var(--signal)]" data-testid="link-estimate-visit">
                <MapPin className="mt-1 h-5 w-5 text-[var(--signal)]" /> <span>{BIZ.street}<br />{BIZ.city}</span>
              </a>
              <ol className="mt-10 space-y-4 border-t border-white/10 pt-6 text-sm text-[#F4F1EA]/75">
                <li><span className="font-mono text-[var(--signal)]">01</span> &nbsp;Call or send your vehicle details.</li>
                <li><span className="font-mono text-[var(--signal)]">02</span> &nbsp;Arrange an estimate appointment.</li>
                <li><span className="font-mono text-[var(--signal)]">03</span> &nbsp;In most cases, costs are known before repairs begin.</li>
              </ol>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
