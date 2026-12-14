import { useState } from 'react';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';

export const NAV_LINKS = [
  ['#problem-solution', 'Why LineZero'],
  ['#benefits', 'Benefits'],
  ['#features', 'Features'],
  ['#pricing', 'Pricing'],
  ['#faq', 'Questions'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin md:px-8 h-14 md:h-16 flex items-center justify-between gap-gutter-lg">
        <a href="#top" className="flex items-center">
          <Logo className="h-8 md:h-9" />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#demo-form"
          className="hidden md:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
        >
          <span className="font-label text-label-md">Book a free demo</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mob-nav-drawer"
          className="md:hidden w-10 h-10 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center"
        >
          <Icon name={open ? 'close' : 'menu'} className="text-[22px]" />
        </button>
      </div>

      <nav
        id="mob-nav-drawer"
        aria-label="Mobile navigation"
        hidden={!open}
        className="md:hidden border-t border-light-outline-variant bg-light-surface px-page-margin py-3 flex flex-col gap-1"
      >
        {NAV_LINKS.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={(e) => {
              // Collapse the drawer first, then scroll, so the shrinking header doesn't shift the target.
              e.preventDefault();
              setOpen(false);
              requestAnimationFrame(() => {
                document.querySelector(href)?.scrollIntoView();
                history.replaceState(null, '', href);
              });
            }}
            className="py-2.5 px-2 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
