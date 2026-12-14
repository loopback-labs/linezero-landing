import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProblemSolution from './components/ProblemSolution.jsx';
import Benefits from './components/Benefits.jsx';
import Preview from './components/Preview.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import RoiCalculator from './components/RoiCalculator.jsx';
import Features from './components/Features.jsx';
import Pricing from './components/Pricing.jsx';
import Faq from './components/Faq.jsx';
import DemoForm from './components/DemoForm.jsx';
import Footer from './components/Footer.jsx';
import FloatingCta from './components/FloatingCta.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <ProblemSolution />
        <Benefits />
        <Preview />
        <HowItWorks />
        <RoiCalculator />
        <Features />
        <Pricing />
        <Faq />
        <DemoForm />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}
