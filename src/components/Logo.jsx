// Served from public/ with a relative path so prerendered and client HTML match under any base path.
export default function Logo({ className = '' }) {
  // mix-blend-multiply drops the JPEG's white box against the off-white surface
  return <img src="linezero-logo.jpeg" alt="LineZero" width="949" height="291" className={`w-auto object-contain mix-blend-multiply ${className}`} />;
}
