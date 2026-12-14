import { useState } from 'react';

function Stat({ label, value, highlight = false, className = '' }) {
  return (
    <div
      className={`rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs ${highlight ? 'bg-light-secondary-container text-light-on-secondary-container' : 'bg-light-surface-container-low'} ${className}`}
    >
      <span className={`font-body text-body-sm ${highlight ? '' : 'text-light-on-surface-variant'}`}>{label}</span>
      <span className={`font-headline text-headline-md md:text-headline-lg tabular-nums ${highlight ? '' : 'text-light-primary'}`}>{value}</span>
    </div>
  );
}

export default function RoiCalculator() {
  const [patients, setPatients] = useState(45);
  const calls = Math.round(patients * 0.68);
  const hours = Math.round((patients * 34 * 25) / 60);

  return (
    <section id="roi-calculator" className="py-12 md:py-20 bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-page-margin md:px-8">
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-sm md:gap-gutter-md">
            <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface">Estimate your daily front-desk savings</h2>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">Slide to match your clinic&#39;s daily patient volume.</p>

            <div className="flex flex-col gap-gutter-sm pt-1 md:pt-2">
              <div className="flex items-center justify-between gap-gutter-sm">
                <label htmlFor="patient-volume-slider" className="font-label text-label-md text-light-on-surface">
                  Daily patients seen
                </label>
                <span className="font-token text-token-md text-light-primary tabular-nums">{patients} patients / day</span>
              </div>
              <input
                id="patient-volume-slider"
                type="range"
                min="15"
                max="150"
                step="5"
                value={patients}
                onChange={(e) => setPatients(Number(e.target.value))}
                className="w-full accent-light-primary cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-gutter-md" aria-live="polite">
            <Stat label="Calls saved / day" value={calls} />
            <Stat label="Wait hrs cut / mo" value={hours} />
            <Stat label="Monthly fee" value="₹0" highlight className="col-span-2 sm:col-span-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
