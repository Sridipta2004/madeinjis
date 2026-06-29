import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

const riskConfig = {
  high: { badge: 'badge-red', icon: AlertTriangle },
  medium: { badge: 'badge-gray', icon: Info },
  low: { badge: 'badge-green', icon: CheckCircle },
};

export default function AnalysisSummary({ clauses = [], risks = [] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card">
        <h3 className="mb-4 text-lg font-semibold text-navy-900">Extracted Clauses</h3>
        <div className="space-y-3">
          {clauses.map((clause, i) => (
            <motion.div
              key={clause.title}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-gray-100 bg-gray-50/80 p-4 transition hover:border-gray-200 hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-navy-800">{clause.title}</p>
                <span className={riskConfig[clause.risk]?.badge || 'badge-gray'}>{clause.risk}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{clause.summary}</p>
              {clause.section && <p className="mt-2 text-xs text-gray-400">Section {clause.section}</p>}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold text-navy-900">Risk Assessment</h3>
        <div className="space-y-3">
          {risks.map((risk, i) => {
            const config = riskConfig[risk.level] || riskConfig.medium;
            const Icon = config.icon;
            return (
              <motion.div
                key={risk.title}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`flex gap-3 rounded-xl border p-4 transition hover:shadow-soft ${
                  risk.level === 'high' ? 'border-red-200 bg-red-50/80' : risk.level === 'low' ? 'border-green-200 bg-green-50/80' : 'border-gray-200 bg-gray-50/80'
                }`}
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${risk.level === 'high' ? 'text-accent-red' : risk.level === 'low' ? 'text-accent-green' : 'text-gray-500'}`} />
                <div>
                  <p className="text-sm font-semibold text-navy-800">{risk.title}</p>
                  <p className="mt-1 text-sm text-gray-600">{risk.description}</p>
                  {risk.impact && <p className="mt-2 text-xs font-medium text-gray-500">Impact: {risk.impact}</p>}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
