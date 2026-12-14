import Icon from './Icon.jsx';
import { H2, Lead } from './SectionHeading.jsx';

function Perks({ items }) {
  return (
    <ul className="flex flex-col gap-gutter-sm">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-gutter-sm">
          <Icon name="check" className="text-[18px] text-success shrink-0" />
          <span className="font-body text-body-sm md:text-body-md text-light-on-surface">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-12 md:py-20 bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-4xl mx-auto px-page-margin md:px-8 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-gutter-xs">
          <H2>Simple pricing</H2>
          <Lead>Free for single clinics. Custom plans only for multi-branch polyclinics.</Lead>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg md:gap-8 items-stretch">
          <article className="h-full rounded-xl bg-light-surface-container-lowest border-2 border-light-primary p-6 md:p-8 flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-light-on-surface">Standard Clinic</h3>
                <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container">Free</span>
              </div>
              <div className="flex items-baseline gap-gutter-sm">
                <span className="font-token text-token-xl-mobile md:text-token-xl text-light-primary tabular-nums">₹0</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">/ month</span>
              </div>
              <Perks items={['Unlimited doctors & reception staff', 'WhatsApp alerts & printable QR poster', 'Patients pay ₹15 UPI only for online slots']} />
            </div>
            <a
              href="#demo-form"
              className="w-full inline-flex items-center justify-center py-3 px-gutter-lg rounded-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">Book a free setup demo</span>
            </a>
          </article>

          <article className="h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-8 flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm text-light-on-surface">Multi-Branch Polyclinic</h3>
              <div className="flex items-baseline gap-gutter-sm">
                <span className="font-headline text-headline-md md:text-headline-lg text-light-on-surface">Custom</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">per branch</span>
              </div>
              <Perks items={['Dedicated staff onboarding & training', 'Verified clinic WhatsApp sender', 'Cross-branch wait time analytics']} />
            </div>
            <a
              href="#demo-form"
              className="w-full inline-flex items-center justify-center py-3 px-gutter-lg rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">Talk to onboarding</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
