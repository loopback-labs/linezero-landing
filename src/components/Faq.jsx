import Icon from './Icon.jsx';
import { H2, Lead } from './SectionHeading.jsx';
import { QUESTIONS } from '../content/faq.js';


export default function Faq() {
  return (
    <section id="faq" className="py-12 md:py-20 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-4xl mx-auto px-page-margin md:px-8 flex flex-col gap-5 md:gap-8">
        <div className="flex flex-col gap-gutter-xs">
          <H2>Questions</H2>
          <Lead>Everything clinics ask before getting started.</Lead>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-start">
          {QUESTIONS.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
              <summary className="cursor-pointer font-title text-title-md text-light-on-surface list-none flex items-center justify-between gap-gutter-sm">
                <span>{q}</span>
                <Icon name="expand_more" className="text-[20px] text-light-on-surface-variant shrink-0 transition-transform duration-state-change group-open:rotate-180" />
              </summary>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant pt-3">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
