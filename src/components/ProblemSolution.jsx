import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { Eyebrow, H2, Lead } from './SectionHeading.jsx';

const ROWS = [
  {
    problem: 'The phone never stops.',
    detail: '"Is the doctor in?" "How long will it take?" Your receptionist answers the same questions all day.',
    fix: 'Patients see their turn live on WhatsApp, so they stop calling to ask.',
  },
  {
    problem: 'The hall turns into chaos.',
    detail: "Patients come early because they can't tell when their turn is, then sit for an hour, unwell and frustrated.",
    fix: '"Leave now" alerts, based on live traffic, bring each patient in just before their turn.',
  },
  {
    problem: 'Slots go to waste.',
    detail: "Booked patients don't show up, and nobody knows in time to fill the gap.",
    fix: 'No-shows are flagged instantly, and walk-ins fill the gap from the same queue.',
  },
];

export default function ProblemSolution() {
  const [dimmed, setDimmed] = useState([false, false, false]);
  const timers = useRef([]);

  const replay = () => {
    timers.current.forEach(clearTimeout);
    setDimmed([true, true, true]);
    timers.current = ROWS.map((_, i) =>
      setTimeout(() => setDimmed((d) => d.map((v, j) => (j === i ? false : v))), 160 * (i + 1)),
    );
  };

  return (
    <section id="problem-solution" className="py-12 md:py-20 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-page-margin md:px-8 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-gutter-sm">
          <Eyebrow>Problem, meet solution</Eyebrow>
          <H2>
            Every clinic has the same <em className="italic text-light-primary">three</em> headaches.
          </H2>
          <div className="flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md pt-1">
            <Lead>Watch LineZero fix each one.</Lead>
            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-1 md:gap-1.5 px-3 md:px-3.5 py-1 md:py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
            >
              <Icon name="replay" className="text-[14px] md:text-[16px]" />
              <span className="font-label text-label-sm">Replay</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col divide-y divide-light-outline-variant">
          {ROWS.map((row, i) => (
            <div
              key={row.problem}
              style={{ opacity: dimmed[i] ? 0.2 : 1 }}
              className={`${i === ROWS.length - 1 ? 'pt-6' : 'py-6'} flex flex-col gap-gutter-md md:grid md:grid-cols-12 md:gap-6 md:items-center transition-opacity duration-surface-enter`}
            >
              <div className="md:col-span-5 flex flex-col gap-gutter-xs">
                <span className="font-headline italic text-title-md md:text-headline-sm text-light-on-surface-variant">0{i + 1}</span>
                <h3 className="font-title text-title-md text-light-on-surface line-through decoration-light-tertiary decoration-2">{row.problem}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{row.detail}</p>
              </div>
              <div className="hidden md:col-span-2 md:flex justify-center">
                <span className="w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant inline-flex items-center justify-center" aria-hidden="true">
                  <Icon name="arrow_forward" className="text-[18px]" />
                </span>
              </div>
              <div className="md:col-span-5 rounded-xl bg-light-secondary-container text-light-on-secondary-container p-gutter-lg flex flex-col gap-gutter-xs">
                <div className="inline-flex items-center gap-1">
                  <Icon name="check" className="text-[14px] md:text-[15px]" />
                  <span className="font-label text-label-sm uppercase tracking-wider">Solved</span>
                </div>
                <p className="font-body text-body-sm md:text-body-md">{row.fix}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
