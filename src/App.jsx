import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Services from './components/Services';
import Promos from './components/Promos';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Locations from './components/Locations';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Promos />
      <Gallery />
      <Reviews />
      <Locations />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
