import Logo from './Logo.jsx';

export default function Footer() {
  return (
    // Extra bottom padding on mobile keeps the floating CTA from covering the footer
    <footer className="bg-light-surface border-t border-light-outline-variant pt-8 pb-28 md:pb-8">
      <div className="max-w-6xl mx-auto px-page-margin md:px-8 flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-gutter-sm">
          <Logo className="h-6" />
          <span className="font-body text-body-sm text-light-on-surface-variant">
            <span className="hidden sm:inline">· </span>Queue &amp; WhatsApp alerts for Indian clinics
          </span>
        </div>
        <p className="font-body text-body-sm text-light-on-surface-variant">© 2026 LineZero Technologies</p>
      </div>
    </footer>
  );
}
