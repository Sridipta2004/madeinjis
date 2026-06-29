import { motion } from 'framer-motion';
import MarketForecast from '../components/MarketForecast';
import PageHeader from '../components/PageHeader';

export default function Market() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Market Intelligence"
        subtitle="Rent trends, vacancy forecasts, and interactive market maps for your region."
      />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <MarketForecast />
      </motion.div>
    </div>
  );
}
