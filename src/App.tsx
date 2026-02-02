import Hero from './sections/Hero';
import Problem from './sections/Problem';
import Solution from './sections/Solution';
import Credibility from './sections/Credibility';
import QuoteForm from './sections/QuoteForm';
import Footer from './sections/Footer';
import StickyCTA from './components/StickyCTA';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main Content */}
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Credibility />
        <QuoteForm />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Mobile Sticky CTA */}
      <StickyCTA />
    </div>
  );
}

export default App;
