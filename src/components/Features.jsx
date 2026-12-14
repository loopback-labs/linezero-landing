import Icon from './Icon.jsx';
import { Eyebrow, H2 } from './SectionHeading.jsx';

const FEATURES = [
  ['chat', 'WhatsApp-native', 'No app and no sign-up for patients. They book and track their turn in the chat they already open fifty times a day. Grandparents included.', true],
  ['near_me', 'Leave-now alerts', 'Queue position plus live traffic tells patients exactly when to step out.'],
  ['format_list_bulleted', 'One-tap queue', "Next patient, no-show, add walk-in. That's the whole training."],
  ['schedule', 'Running late, handled', 'Stuck in surgery? One tap, and every waiting patient is told.'],
  ['bar_chart', 'Daily report', 'Patients seen, average wait, no-shows and your busiest hour.'],
];

export default function Features() {
  return (
    <section id="features" className="py-12 md:py-20 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-page-margin md:px-8 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-gutter-sm md:gap-gutter-xs">
          <Eyebrow>Features</Eyebrow>
          <H2>
            Everything your front desk does. <em className="italic text-light-primary">Quietly.</em>
          </H2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg">
          {FEATURES.map(([icon, title, body, wide]) => (
            <article
              key={title}
              className={`${wide ? 'md:col-span-2' : ''} rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-gutter-xl flex flex-col gap-gutter-sm md:gap-gutter-md`}
            >
              <span className="w-10 h-10 md:w-11 md:h-11 rounded-lg bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center">
                <Icon name={icon} className="text-[20px] md:text-[22px]" />
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">{title}</h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
