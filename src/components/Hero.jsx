import Icon from './Icon.jsx';
import useOpdConsole from './useOpdConsole.js';

function Seat({ state }) {
  const cls = {
    waiting: 'aspect-square rounded-full bg-light-tertiary transition-all duration-surface-enter',
    left: 'aspect-square rounded-full border border-light-outline-variant bg-transparent scale-75 transition-all duration-surface-enter',
    calm: 'aspect-square rounded-full bg-light-primary transition-all duration-surface-enter',
  }[state];
  return <span className={cls} />;
}

function OpdConsole() {
  const { hall, home, total, boosted, done, feed, seats } = useOpdConsole();

  return (
    <div
      aria-label="Animation: bookings stay high while patients move from the waiting hall to waiting at home"
      className="mt-2 md:mt-0 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-center"
    >
      {/* Demand & split counter */}
      <div className="lg:col-span-4 flex flex-col gap-gutter-md">
        <div className="inline-flex items-center gap-2">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-success" aria-hidden="true" />
          <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">LIVE · EVENING OPD</span>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-gutter-sm md:gap-gutter-md flex-wrap">
            <span className="font-token text-token-xl-mobile md:text-token-xl text-light-on-surface tabular-nums">{total}</span>
            <span
              className={`font-label text-label-sm px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container transition-opacity duration-surface-enter ${boosted ? 'opacity-100' : 'opacity-0'}`}
            >
              +2 new bookings
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">patients booked today</p>
        </div>

        <div className="grid grid-cols-2 gap-gutter-md md:gap-gutter-sm pt-0 md:pt-2">
          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <span className={`font-headline text-headline-md md:text-headline-lg tabular-nums ${done ? 'text-light-primary' : 'text-light-on-surface'}`}>
              {hall}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">in your hall</span>
          </div>
          <div className="rounded-lg bg-light-secondary-container text-light-on-secondary-container p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-md md:text-headline-lg text-light-primary tabular-nums">{home}</span>
            <span className="font-body text-body-sm">waiting at home</span>
          </div>
        </div>
      </div>

      {/* Waiting hall grid */}
      <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
        <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">YOUR WAITING HALL</span>
        <div className="grid grid-cols-6 gap-2.5 max-w-xs lg:max-w-none">
          {Array.from({ length: seats }, (_, i) => (
            <Seat key={i} state={i >= hall ? 'left' : done ? 'calm' : 'waiting'} />
          ))}
        </div>
      </div>

      {/* Live WhatsApp notification feed (2 notes on small screens, 3 on large) */}
      <div className="lg:col-span-5 flex flex-col gap-gutter-sm lg:min-h-[210px] justify-center" aria-live="off">
        {feed.map((note, i) => (
          <div
            key={note.id}
            className={`${i === 2 ? 'hidden lg:flex' : 'flex'} items-center gap-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm md:p-gutter-md`}
          >
            <span className="w-7 h-7 md:w-8 md:h-8 rounded-md bg-whatsapp text-light-on-primary inline-flex items-center justify-center shrink-0">
              <Icon name="chat" className="text-[16px] md:text-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-on-surface-variant">{note.title}</p>
              <p className="font-body text-body-sm text-light-on-surface">{note.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="py-10 md:py-16 lg:py-20 border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-6xl mx-auto px-page-margin md:px-8 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-6 md:gap-gutter-md max-w-4xl">
          <span
            role="status"
            className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container whitespace-nowrap"
          >
            <span className="font-label text-label-sm px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary">New</span>
            <span className="font-label text-label-sm">For doctors and clinics in India</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Full queue. <em className="italic text-light-primary">Calm clinic.</em>
          </h1>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:pt-1">
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
              Your demand stays visible. The chaos doesn&#39;t. Patients book on WhatsApp, wait comfortably at home, and walk in right on time.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-gutter-md shrink-0">
              <a
                href="#demo-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg sm:px-gutter-xl py-3.5 rounded-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg">Book a free demo</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </a>
              <a
                href="#problem-solution"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg sm:px-gutter-xl py-3.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg">Watch it work</span>
              </a>
            </div>
          </div>
        </div>

        <OpdConsole />
      </div>
    </section>
  );
}
