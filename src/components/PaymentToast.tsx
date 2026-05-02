import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function PaymentToast() {
  const [status, setStatus] = useState<'success' | 'canceled' | null>(null);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (query.get('success')) {
      setStatus('success');
      // Clean up URL without reload
      window.history.replaceState({}, '', window.location.pathname);
    } else if (query.get('canceled')) {
      setStatus('canceled');
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  return (
    <AnimatePresence>
      {status && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 50, x: '-50%' }}
          className="fixed bottom-6 left-1/2 z-50 flex items-center gap-3 bg-[#111] border border-white/10 px-6 py-4 shadow-2xl"
        >
          {status === 'success' ? (
            <>
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
              <p className="text-sm text-white">Payment successful! Your booking is confirmed.</p>
            </>
          ) : (
            <>
              <XCircle className="w-5 h-5 text-red-500" />
              <p className="text-sm text-white">Payment was canceled. You have not been charged.</p>
            </>
          )}
          <button 
            onClick={() => setStatus(null)}
            className="ml-4 text-white/40 hover:text-white transition-colors"
          >
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
