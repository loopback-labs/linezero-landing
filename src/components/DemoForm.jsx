import { useState } from 'react';
import Icon from './Icon.jsx';
import { Eyebrow, H2, Lead } from './SectionHeading.jsx';
import { WHATSAPP_NUMBER } from '../config.js';

const SIZES = [
  ['Solo', 'Solo doctor'],
  ['2–5', '2–5 doctors'],
  ['6+', '6+ doctors'],
];

const PERKS = ['Personal onboarding by our team', 'Live in a single evening', 'Includes free printable QR poster'];

const SIZE_ACTIVE = 'border-light-primary bg-light-secondary-container text-light-on-secondary-container';
const SIZE_IDLE = 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low';

function whatsappLink({ clinic, phone, size }) {
  const text = [
    'Hi LineZero, I would like to book a free demo.',
    `Clinic: ${clinic}`,
    `Phone: +91 ${phone}`,
    `Doctors: ${size}`,
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function DemoForm() {
  const [clinic, setClinic] = useState('');
  const [phone, setPhone] = useState('');
  const [size, setSize] = useState('2–5 doctors');
  const [sentLink, setSentLink] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const link = whatsappLink({ clinic: clinic.trim() || 'your clinic', phone: phone.trim(), size });
    window.open(link, '_blank', 'noopener');
    setSentLink(link);
  };

  return (
    <section className="py-12 md:py-20 bg-light-surface-container-low">
      <div className="max-w-5xl mx-auto px-page-margin md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <Eyebrow>Book a demo</Eyebrow>
          <H2>
            See it running in <em className="italic text-light-primary">your clinic.</em>
          </H2>
          <Lead>A 15-minute call. We set up your live queue with you, using your own clinic&#39;s details.</Lead>
          <ul className="flex flex-col gap-gutter-sm pt-2">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-gutter-sm">
                <span className="w-6 h-6 rounded-full bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
                  <Icon name="check" className="text-[15px]" />
                </span>
                <span className="font-body text-body-sm md:text-body-md text-light-on-surface">{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div id="demo-form" className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-8 flex flex-col gap-5 md:gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">Book your free demo</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">Walkthrough tailored to your doctors.</p>
              </div>
              <span className="font-label text-label-sm px-2.5 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container whitespace-nowrap">₹0 setup</span>
            </div>

            {sentLink ? (
              <div role="status" className="rounded-lg bg-success-container text-on-success-container p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <Icon name="verified" className="text-[22px]" />
                  <h3 className="font-title text-title-md">Almost done: send it on WhatsApp</h3>
                </div>
                <p className="font-body text-body-md">
                  We opened WhatsApp with your details for {clinic.trim() || 'your clinic'} ({size}). Hit send and our onboarding specialist
                  will reply within 15 minutes.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-md">
                  <a href={sentLink} target="_blank" rel="noopener noreferrer" className="underline font-label text-label-md">
                    WhatsApp didn&#39;t open? Tap here
                  </a>
                  <button type="button" onClick={() => setSentLink(null)} className="underline font-label text-label-md">
                    Edit clinic details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Doctor or clinic name</span>
                  <input
                    type="text"
                    required
                    autoComplete="organization"
                    value={clinic}
                    onChange={(e) => setClinic(e.target.value)}
                    placeholder="e.g. Apex Care Clinic"
                    className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md md:px-gutter-lg py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">WhatsApp / mobile number</span>
                  <div className="flex items-center rounded-md bg-light-surface-container-lowest border border-light-outline-variant focus-within:border-light-primary focus-within:ring-1 focus-within:ring-light-primary overflow-hidden">
                    <span className="font-token text-token-md text-light-on-surface-variant px-3 py-2.5 bg-light-surface-container-low border-r border-light-outline-variant">+91</span>
                    <input
                      type="tel"
                      required
                      inputMode="numeric"
                      autoComplete="tel-national"
                      pattern="[0-9\s]{10,12}"
                      title="10-digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full min-w-0 border-0 bg-transparent px-3 py-2.5 font-token text-token-md text-light-on-surface placeholder:text-light-outline focus:ring-0"
                    />
                  </div>
                </label>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Number of doctors</span>
                  <div className="grid grid-cols-3 gap-gutter-sm" role="radiogroup" aria-label="Number of doctors">
                    {SIZES.map(([label, value]) => (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={size === value}
                        onClick={() => setSize(value)}
                        className={`py-2 px-2 md:px-3 rounded-md border transition-colors duration-state-change ${size === value ? SIZE_ACTIVE : SIZE_IDLE}`}
                      >
                        <span className="font-label text-label-sm md:text-label-md">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg md:px-gutter-xl py-3.5 rounded-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.99] transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg">Get a callback in 15 mins</span>
                  <Icon name="arrow_forward" className="text-[18px]" />
                </button>

                <p className="font-body text-body-sm text-light-on-surface-variant text-center">We&#39;ll only use your number to arrange the demo.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
