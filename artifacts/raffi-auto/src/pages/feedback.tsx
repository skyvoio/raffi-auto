import { PageHero, Reveal, SectionHead } from '@/components/site';
import { StaticForm, type FieldDef } from '@/components/static-form';

const FIELDS: FieldDef[] = [
  { name: 'category', label: 'What would you like to send?', type: 'select', options: ['Suggestion', 'Praise', 'Complaint', 'Problem'], required: true, span: 2 },
  { name: 'comments', label: 'Your comments', type: 'textarea', required: true },
  { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Telephone', type: 'tel', autoComplete: 'tel' },
  { name: 'fax', label: 'Fax' },
];

export default function Feedback() {
  return (
    <>
      <PageHero
        eyebrow="Feedback"
        image="./assets/gallery/paint-03.jpg"
        title={<>Your comments<br /><span className="text-[var(--signal)]">are welcome.</span></>}
        intro="Please tell Raffi Auto what you think about its service. Suggestions, praise, complaints and problems are all welcome."
      />
      <section className="bg-[#FBF9F4] py-24 md:py-32">
        <div className="wrap">
          <SectionHead num="01" eyebrow="Feedback" title={<>Suggestions. Praise. Complaints. Problems.</>} />
          <Reveal className="mt-6 max-w-2xl text-[#38434F]">Choose the kind of comment you want to send, then include your contact information so the team can get in touch.</Reveal>
        </div>
      </section>
      <section className="bg-[#F4F1EA] py-24 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead num="02" eyebrow="Send a message" title="Tell us what you think." />
            <Reveal className="mt-6 text-[#38434F]">Leave your name and the best way to contact you if you would like a reply.</Reveal>
          </div>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <StaticForm formKey="feedback" fields={FIELDS} subject="Customer feedback from raffiauto.com" submitLabel="Send feedback" successTitle="Feedback received." />
          </Reveal>
        </div>
      </section>
    </>
  );
}
