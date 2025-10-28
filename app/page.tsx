import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Service from '@/components/Service';
import About from '@/components/About';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';
import Price from '@/components/Price';
import WhyUs from '@/components/WhyUs';
import CTA from '@/components/CTA';
import Theme from '@/components/Theme';
import BackToTop from '@/components/BackToTop';

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <WhyUs />
      <Theme />
      <Service />
      <Price />
      <Gallery />
      <CTA />
      <Footer />
      <BackToTop />
    </div>
  );
}
