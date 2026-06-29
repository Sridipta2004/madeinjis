import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Share2, Upload } from 'lucide-react';
import AnalysisSummary from '../components/AnalysisSummary';
import PageHeader from '../components/PageHeader';
import { useApp } from '../context/AppContext';

export default function Analysis() {
  const navigate = useNavigate();
  const { analysis } = useApp();

  useEffect(() => {
    if (!analysis) navigate('/upload', { replace: true });
  }, [analysis, navigate]);

  if (!analysis) return null;

  const highRisks = analysis.risks?.filter((r) => r.level === 'high').length || 0;
  const analyzedDate = new Date(analysis.analyzedAt).toLocaleString();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Lease Analysis"
        subtitle={`${analysis.documentName} — analyzed ${analyzedDate}`}
        badge={analysis.metadataOnly ? 'Template analysis' : 'Live extraction'}
        actions={
          <>
            <Link to="/upload" className="btn-secondary !py-2 !px-4"><Upload className="h-4 w-4" /> New Upload</Link>
            <button type="button" className="btn-secondary !py-2 !px-4"><Share2 className="h-4 w-4" /> Share</button>
            <button type="button" className="btn-primary !py-2 !px-4"><Download className="h-4 w-4" /> Export</button>
          </>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-2"
      >
        <span className="badge-green">{analysis.clauses?.length || 0} clauses</span>
        {highRisks > 0 && <span className="badge-red">{highRisks} high risk</span>}
        {analysis.wordCount > 0 && <span className="badge-gray">{analysis.wordCount.toLocaleString()} words scanned</span>}
        {analysis.fileCount > 1 && <span className="badge-gray">{analysis.fileCount} files merged</span>}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <AnalysisSummary clauses={analysis.clauses} risks={analysis.risks} />
      </motion.div>
    </div>
  );
}
