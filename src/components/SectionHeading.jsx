export function Eyebrow({ children }) {
  return <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">{children}</span>;
}

export function H2({ children, className = '' }) {
  return (
    <h2 className={`font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance ${className}`}>
      {children}
    </h2>
  );
}

export function Lead({ children }) {
  return <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">{children}</p>;
}
