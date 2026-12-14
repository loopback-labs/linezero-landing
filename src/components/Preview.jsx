import { useState } from 'react';
import Icon from './Icon.jsx';
import { H2, Lead } from './SectionHeading.jsx';

const PATIENTS = [
  { token: 'A-14', name: 'R. Mehta', waiting: 7 },
  { token: 'A-15', name: 'S. Khan', waiting: 6 },
  { token: 'W-03', name: 'P. Iyer', waiting: 5 },
  { token: 'A-16', name: 'A. Verma', waiting: 4 },
];

const UP_NEXT = [
  ['A-15 · S. Khan', 'Checked in', 'bg-success-container text-on-success-container'],
  ['W-03 · P. Iyer', 'Walk-in', 'bg-warning-container text-on-warning-container'],
  ['A-16 · A. Verma', 'On the way · 12 min', 'bg-info-container text-on-info-container'],
];

const TAB_ACTIVE = 'bg-light-primary text-light-on-primary border border-light-primary';
const TAB_IDLE = 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container';

function Tab({ id, panel, active, onClick, icon, children }) {
  return (
    <button
      type="button"
      role="tab"
      id={id}
      aria-selected={active}
      aria-controls={panel}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded-full whitespace-nowrap transition-colors duration-state-change ${active ? TAB_ACTIVE : TAB_IDLE}`}
    >
      <Icon name={icon} className="hidden md:inline-block text-[18px]" />
      <span className="font-label text-label-md">{children}</span>
    </button>
  );
}

function QueuePanel() {
  const [idx, setIdx] = useState(0);
  const current = PATIENTS[idx];

  return (
    <div
      role="tabpanel"
      id="preview-panel-queue"
      aria-labelledby="preview-tab-queue"
      className="md:rounded-xl md:bg-light-surface-container-lowest md:border md:border-light-outline-variant md:p-8 grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-8 items-center"
    >
      <article className="md:col-span-6 rounded-xl bg-light-primary-container text-light-on-primary-container p-6 md:p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm md:text-label-md opacity-90">Now serving · Dr. Kavita Nair</span>
            <div className="flex items-baseline gap-gutter-sm md:gap-gutter-md" aria-live="polite">
              <span className="font-token text-token-xl-mobile md:text-token-xl tabular-nums">{current.token}</span>
              <span className="font-body text-body-md md:font-title md:text-title-md opacity-95">{current.name}</span>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container tabular-nums whitespace-nowrap">
            <span className="font-label text-label-sm md:text-label-md">{current.waiting} waiting</span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % PATIENTS.length)}
          className="w-full py-3 px-gutter-lg rounded-lg bg-light-surface-container-lowest text-light-primary font-label text-label-md md:text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change"
        >
          Call next patient
        </button>
      </article>

      <div className="md:col-span-6 flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md text-light-on-surface-variant pt-1 md:pt-0">Up next</span>
        {UP_NEXT.map(([who, status, cls]) => (
          <div
            key={who}
            className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant md:bg-light-surface-container-low md:border-transparent p-gutter-md flex items-center justify-between gap-gutter-sm"
          >
            <span className="font-token text-token-md text-light-primary tabular-nums">{who}</span>
            <span className={`font-label text-label-sm px-2.5 md:px-3 py-0.5 md:py-1 rounded-full whitespace-nowrap ${cls}`}>{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WhatsAppPanel() {
  return (
    <div
      role="tabpanel"
      id="preview-panel-whatsapp"
      aria-labelledby="preview-tab-whatsapp"
      className="rounded-xl bg-whatsapp-bg border border-light-outline-variant overflow-hidden flex flex-col max-w-2xl mx-auto w-full"
    >
      <div className="bg-whatsapp text-light-on-primary px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center gap-gutter-sm">
        <span className="w-8 h-8 rounded-full bg-light-surface-container-lowest text-whatsapp inline-flex items-center justify-center font-headline text-label-md shrink-0">AC</span>
        <div>
          <p className="font-label text-label-lg">Apex Care Clinic</p>
          <p className="font-body text-body-sm opacity-90">Business account · powered by LineZero</p>
        </div>
      </div>

      <div className="p-gutter-md md:p-8 flex flex-col gap-gutter-md">
        <div className="self-start max-w-[92%] md:max-w-[85%] rounded-lg bg-light-surface-container-lowest p-gutter-md border border-light-outline-variant">
          <p className="font-body text-body-md text-light-on-surface">
            Token <span className="font-token text-token-md text-light-primary">A-21</span> confirmed with Dr. Kavita Nair (Paediatrics) for 6:40 PM.
          </p>
        </div>
        <div className="self-start max-w-[92%] md:max-w-[85%] rounded-lg bg-light-surface-container-lowest p-gutter-md border border-light-outline-variant flex flex-col gap-gutter-xs">
          <p className="font-body text-body-md text-light-on-surface">
            Leave now. It&#39;s 14 min to Apex Care Clinic in current traffic. 3 patients are ahead of you.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
            <span className="font-label text-label-sm px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container">On my way</span>
            <span className="font-label text-label-sm px-3 py-1 rounded-full bg-light-surface-container-low text-light-on-surface-variant">Running late</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Usp({ icon, title, body, children }) {
  return (
    <article className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-gutter-xl flex flex-col gap-gutter-sm">
      <div className="flex items-center gap-gutter-sm">
        <span className="w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
          <Icon name={icon} className="text-[18px] md:text-[20px]" />
        </span>
        <h3 className="font-title text-title-md text-light-on-surface">{title}</h3>
      </div>
      <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">{body}</p>
      {children}
    </article>
  );
}

export default function Preview() {
  const [mode, setMode] = useState('queue');

  return (
    <section id="preview" className="py-12 md:py-20 bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-4xl mx-auto px-page-margin md:px-8 flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <H2>See both sides of the queue</H2>
            <Lead>One tap at reception updates every patient on WhatsApp.</Lead>
          </div>
          <div role="tablist" aria-label="Product preview mode" className="flex flex-wrap items-center gap-gutter-sm">
            <Tab id="preview-tab-queue" panel="preview-panel-queue" icon="stethoscope" active={mode === 'queue'} onClick={() => setMode('queue')}>
              Reception queue
            </Tab>
            <Tab id="preview-tab-whatsapp" panel="preview-panel-whatsapp" icon="chat" active={mode === 'wa'} onClick={() => setMode('wa')}>
              Patient WhatsApp
            </Tab>
          </div>
        </div>

        {mode === 'queue' ? <QueuePanel /> : <WhatsAppPanel />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg pt-1 md:pt-2">
          <Usp icon="near_me" title="Tells patients when to leave" body="Combines live queue speed with road traffic to ping patients on WhatsApp right before their turn.">
            <div className="pt-1">
              <span className="font-label text-label-sm inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-info-container text-on-info-container">
                Leave in 8 min · 14 min drive
              </span>
            </div>
          </Usp>
          <Usp
            icon="location_on"
            title="Shows your clinic where patients are"
            body="Reception sees who is already in the lobby, on the way with ETA, or still at home—so no-shows never stall your queue."
          >
            <div className="flex flex-wrap items-center gap-gutter-xs pt-1">
              <span className="font-label text-label-sm px-2.5 py-1 rounded-full bg-success-container text-on-success-container">Checked in</span>
              <span className="font-label text-label-sm px-2.5 py-1 rounded-full bg-info-container text-on-info-container">On the way · 12 min</span>
              <span className="font-label text-label-sm px-2.5 py-1 rounded-full bg-light-surface-container-high text-light-on-surface-variant">Not left yet</span>
            </div>
          </Usp>
        </div>
      </div>
    </section>
  );
}
