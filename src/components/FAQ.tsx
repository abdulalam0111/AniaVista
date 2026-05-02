import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How do I book a tour with AniaVista?',
    answer: 'Booking is simple. Simply fill out the inquiry form below with your desired destination and dates, or contact our concierge team directly. We will curate and manage the entire booking process for you.'
  },
  {
    question: 'What is the cancellation policy?',
    answer: 'We believe in transparent and straightforward booking terms. To secure your exclusive journey, payment is required at the time of reservation. However, we offer peace of mind with full refunds for most curated experiences if canceled up to 14 days prior to departure.'
  },
  {
    question: 'Is travel insurance included in the packages?',
    answer: 'Basic coverage is included in all premium packages. We also offer comprehensive add-on insurance for extreme sports, high-value item protection, and trip cancellation for any reason.'
  },
  {
    question: 'Do you offer 24/7 support during trips?',
    answer: 'Absolutely. Every traveler is assigned a dedicated concierge available 24/7 via phone or email to handle any requests or emergencies.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-transparent text-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-4 text-white">Frequently Asked Questions</h2>
          <p className="text-white/40 text-sm max-w-sm mx-auto leading-relaxed">Everything you need to know before you go.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`border border-white/10 overflow-hidden transition-all duration-300 ${openIndex === i ? 'bg-white/5 shadow-lg shadow-black/5' : 'bg-transparent hover:bg-white/5'}`}
            >
              <button 
                className="w-full flex items-center justify-between p-6 md:p-8 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-medium text-lg pr-8">{faq.question}</span>
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-[#D4AF37]">
                  {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 md:px-8 pb-8 text-white/40 text-sm leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
