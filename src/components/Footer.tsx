import { Plane, Instagram, Twitter, Facebook, Linkedin } from 'lucide-react';
import { useState } from 'react';
import LegalModal from './LegalModal';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const privacyContent = (
    <div className="space-y-6">
      <p>Last updated: April 2026</p>
      
      <h3 className="text-white text-lg font-serif">1. Introduction</h3>
      <p>Welcome to AniaVista Luxury Travel Group. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>
      
      <h3 className="text-white text-lg font-serif">2. The Data We Collect About You</h3>
      <p>Personal data, or personal information, means any information about an individual from which that person can be identified. We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier, title, date of birth and gender.</li>
        <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
        <li><strong>Financial Data:</strong> includes bank account and payment card details.</li>
        <li><strong>Transaction Data:</strong> includes details about payments to and from you and other details of products and services you have purchased from us.</li>
      </ul>

      <h3 className="text-white text-lg font-serif">3. How We Use Your Personal Data</h3>
      <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to perform the contract we are about to enter into or have entered into with you, where it is necessary for our legitimate interests, or where we need to comply with a legal or regulatory obligation.</p>

      <h3 className="text-white text-lg font-serif">4. Data Security</h3>
      <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.</p>
    </div>
  );

  const termsContent = (
    <div className="space-y-6">
      <p>Last updated: April 2026</p>

      <h3 className="text-white text-lg font-serif">1. Acceptance of Terms</h3>
      <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>

      <h3 className="text-white text-lg font-serif">2. Service Description</h3>
      <p>AniaVista Exceptional Travel provides luxury travel consulting and booking services. We act as an agent for third-party travel providers, including airlines, hotels, and tour operators. Your contract for the travel services is with the respective travel provider.</p>

      <h3 className="text-white text-lg font-serif">3. Booking and Payments</h3>
      <ul className="list-disc pl-6 space-y-2">
        <li>All bookings are subject to availability and the terms and conditions of the respective service providers.</li>
        <li>Payment terms will be clearly communicated during the booking process. We accept major credit cards and wire transfers.</li>
        <li>Deposits are typically non-refundable. Full payment is generally required a specific number of days prior to departure.</li>
      </ul>

      <h3 className="text-white text-lg font-serif">4. Cancellations and Refunds</h3>
      <p>Cancellation policies vary significantly depending on the service provider and the specific rate or package chosen. We strongly recommend comprehensive travel insurance to cover potential cancellation costs.</p>

      <h3 className="text-white text-lg font-serif">5. Liability</h3>
      <p>While we strive to ensure the highest quality of service, AniaVista is not liable for acts, errors, omissions, representations, warranties, breaches or negligence of any third-party suppliers or for any personal injuries, death, property damage, or other damages or expenses resulting therefrom.</p>
    </div>
  );

  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 border-b border-white/10 pb-16">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <Plane className="w-6 h-6 text-[#D4AF37]" />
              <span className="text-xl font-light tracking-[0.2em] uppercase">AniaVista</span>
            </a>
            <p className="text-white/40 text-sm max-w-xs mb-8 leading-relaxed">
              Curating exceptional journeys for the modern traveler. See the world differently with our bespoke luxury experiences.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 border border-white/20 hover:bg-white hover:text-black transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-3 border border-white/20 hover:bg-white hover:text-black transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-3 border border-white/20 hover:bg-white hover:text-black transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-3 border border-white/20 hover:bg-white hover:text-black transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[9px] font-bold mb-6 uppercase tracking-widest text-white/40">Destinations</h4>
            <ul className="space-y-4 text-[10px] uppercase tracking-widest text-[#D4AF37]">
              <li><a href="#destinations" className="hover:text-white transition-colors">Greece</a></li>
              <li><a href="#destinations" className="hover:text-white transition-colors">Paris</a></li>
              <li><a href="#destinations" className="hover:text-white transition-colors">Egypt</a></li>
              <li><a href="#destinations" className="hover:text-white transition-colors">Maldives</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[9px] font-bold mb-6 uppercase tracking-widest text-white/40">Services</h4>
            <ul className="space-y-4 text-[10px] uppercase tracking-widest text-[#D4AF37]">
              <li><a href="#services" className="hover:text-white transition-colors">Hotel Reservations</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Tour Guides</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Flight Booking</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Travel Insurance</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Student Visas</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[9px] font-bold mb-6 uppercase tracking-widest text-white/40">Company</h4>
            <ul className="space-y-4 text-[10px] uppercase tracking-widest text-[#D4AF37]">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[9px] uppercase tracking-widest text-white/40">
          <p>© {new Date().getFullYear()} AniaVista Luxury Travel Group</p>
          <div className="flex gap-8">
            <button onClick={(e) => { e.preventDefault(); setActiveModal('privacy'); }} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
            <button onClick={(e) => { e.preventDefault(); setActiveModal('terms'); }} className="hover:text-white transition-colors cursor-pointer">Terms of Service</button>
          </div>
          <div className="text-[#D4AF37]">London • Zurich • New York</div>
        </div>
      </div>

      <LegalModal 
        isOpen={activeModal === 'privacy'} 
        onClose={() => setActiveModal(null)} 
        title="Privacy Policy" 
        content={privacyContent} 
      />
      <LegalModal 
        isOpen={activeModal === 'terms'} 
        onClose={() => setActiveModal(null)} 
        title="Terms of Service" 
        content={termsContent} 
      />
    </footer>
  );
}
