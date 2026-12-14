import Icon from './Icon.jsx';
import { H2, Lead } from './SectionHeading.jsx';

const STEPS = [
  ['medical_services', 'Set doctors & hours', 'Add consultation pace per doctor and mix slots with walk-ins.'],
  ['qr_code_2', 'Print your QR poster', 'Patients scan at reception or book from home right inside WhatsApp.'],
  ['notifications_active', 'Tap "Next patient"', 'LineZero checks road traffic and alerts the next patient when to leave.'],
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 md:py-20 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-page-margin md:px-8 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-gutter-xs">
          <H2>Go live in 3 steps</H2>
          <Lead>No hardware to buy and no changes to how your doctors consult.</Lead>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-10">
          {STEPS.map(([icon, title, body]) => (
            <div key={title} className="flex items-start md:flex-col gap-gutter-md md:gap-gutter-sm">
              <span className="w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
                <Icon name={icon} className="text-[20px] md:text-[22px]" />
              </span>
              <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                <h3 className="font-title text-title-md text-light-on-surface">{title}</h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant md:text-balance">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
