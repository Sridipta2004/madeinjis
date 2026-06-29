import { motion } from 'framer-motion';
import ChatAssistant from '../components/ChatAssistant';
import PageHeader from '../components/PageHeader';

export default function Chat() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="AI Assistant"
        subtitle="Ask questions about your portfolio, leases, and market conditions in real time."
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mx-auto max-w-3xl"
      >
        <ChatAssistant />
      </motion.div>
    </div>
  );
}
