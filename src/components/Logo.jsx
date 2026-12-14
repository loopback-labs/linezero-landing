import logo from '../assets/linezero_logo.jpeg';

export default function Logo({ className = '' }) {
  // mix-blend-multiply drops the JPEG's white box against the off-white surface
  return <img src={logo} alt="LineZero" width="949" height="291" className={`w-auto object-contain mix-blend-multiply ${className}`} />;
}
