/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Services from './components/Services';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PaymentToast from './components/PaymentToast';

export default function App() {
  return (
    <div className="font-sans text-white selection:bg-[#D4AF37]/30 bg-[#0a0a0a] min-h-screen relative">
      <PaymentToast />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Destinations />
        <Services />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
