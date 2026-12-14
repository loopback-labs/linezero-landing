import Icon from './Icon.jsx';

export default function FloatingCta() {
  return (
    <div className="md:hidden fixed bottom-4 inset-x-0 mx-auto w-full max-w-md px-page-margin z-30 pointer-events-none flex justify-center">
      <a
        href="#demo-form"
        className="pointer-events-auto w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary shadow-lg border border-light-primary"
      >
        <span className="font-label text-label-lg uppercase tracking-wider">Book a demo</span>
        <Icon name="arrow_forward" className="text-[18px]" />
      </a>
    </div>
  );
}
