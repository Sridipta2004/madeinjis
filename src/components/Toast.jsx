import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast, dismissToast } = useApp();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-3.5 shadow-elevated"
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-5 w-5 text-accent-red" />
          ) : (
            <CheckCircle className="h-5 w-5 text-accent-green" />
          )}
          <span className="text-sm font-medium text-navy-800">{toast.message}</span>
          <button
            type="button"
            onClick={dismissToast}
            className="ml-2 rounded p-0.5 text-gray-400 hover:text-gray-600"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
