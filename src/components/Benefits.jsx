import Icon from './Icon.jsx';
import { Eyebrow, H2 } from './SectionHeading.jsx';

const DOCTORS = [
  'Your full queue stays visible, so your demand shows',
  'Reception freed from "how long?" calls',
  'Fewer no-shows, fuller sessions',
  'Run late without angry patients',
  'A daily report on your practice',
];
const PATIENTS = [
  'Book with one WhatsApp message',
  'See their turn move, live',
  'Wait at home, not unwell in a crowded hall',
  'Know right away if the doctor is delayed',
  'Walk in right on time',
];

function Card({ tone, badge, badgeClass, title, items, checkClass = '' }) {
  return (
    <article className={`rounded-xl ${tone} p-6 md:p-8 flex flex-col gap-gutter-lg`}>
      <span className={`self-start font-label text-label-sm uppercase tracking-wider px-3 py-1 rounded-full ${badgeClass}`}>{badge}</span>
      <h3 className="font-headline text-headline-sm md:text-headline-md">{title}</h3>
      <ul className="flex flex-col gap-gutter-md">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-gutter-sm">
            <Icon name="check" className={`text-[18px] md:text-[20px] shrink-0 mt-0.5 ${checkClass}`} />
            <span className="font-body text-body-sm md:text-body-md">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Benefits() {
  return (
    <section id="benefits" className="py-12 md:py-20 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-page-margin md:px-8 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-gutter-sm md:gap-gutter-xs">
          <Eyebrow>Built for both sides of the queue</Eyebrow>
          <H2>
            Doctors stay in demand. <em className="italic text-light-primary">Patients stay comfortable.</em>
          </H2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-gutter-lg items-stretch">
          <Card
            tone="bg-light-primary-container text-light-on-primary-container"
            badge="For doctors"
            badgeClass="bg-light-secondary-container text-light-on-secondary-container"
            title="A packed practice that runs like clockwork."
            items={DOCTORS}
          />
          <Card
            tone="bg-light-secondary-container text-light-on-secondary-container"
            badge="For patients"
            badgeClass="bg-light-surface-container-lowest text-light-primary border border-light-outline-variant md:bg-light-primary md:text-light-on-primary md:border-transparent"
            title="Their time, finally respected."
            items={PATIENTS}
            checkClass="text-light-primary"
          />
        </div>
      </div>
    </section>
  );
}
