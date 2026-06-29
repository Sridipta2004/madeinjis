import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileSearch, Sparkles } from 'lucide-react';
import UploadForm from '../components/UploadForm';
import PageHeader from '../components/PageHeader';
import { useApp } from '../context/AppContext';

const STAGES = ['Reading documents...', 'Extracting text...', 'Detecting clauses...', 'Generating risk assessment...'];

export default function Upload() {
  const navigate = useNavigate();
  const { analyzing, uploadProgress, analysisStage, runAnalysis } = useApp();

  const handleUpload = async (files) => {
    try {
      await runAnalysis(files);
      navigate('/analysis');
    } catch {
      // Error toast shown by context
    }
  };

  return (
    <div className="relative mx-auto max-w-2xl space-y-8">
      <div className="upload-page-glow pointer-events-none absolute -inset-8 -z-10 rounded-3xl opacity-70" />

      <PageHeader
        title="Upload Documents"
        subtitle="Drop your lease files — CreAI reads PDF & TXT in-browser and extracts clauses instantly."
        badge="Step 1 of 2"
      />

      {analyzing ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card overflow-hidden py-12 text-center shadow-elevated"
        >
          <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 p-1"
            >
              <div className="h-full w-full rounded-full bg-white" />
            </motion.div>
            <Sparkles className="relative h-10 w-10 text-violet-500" />
          </div>

          <p className="mt-8 text-lg font-semibold text-navy-800">
            {analysisStage || 'Analyzing documents...'}
          </p>
          <p className="mt-1 text-sm text-gray-500">AI is reading your lease and detecting key clauses</p>

          <div className="mx-auto mt-8 h-3 w-full max-w-sm overflow-hidden rounded-full bg-gray-100">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400"
              initial={{ width: '0%' }}
              animate={{ width: `${uploadProgress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <p className="mt-2 text-xs font-medium text-violet-600">{uploadProgress}%</p>

          <div className="mx-auto mt-6 flex max-w-xs flex-wrap justify-center gap-2">
            {STAGES.map((stage, i) => (
              <span
                key={stage}
                className={`rounded-full px-2.5 py-0.5 text-xs transition ${
                  analysisStage === stage
                    ? 'bg-gradient-to-r from-violet-500 to-cyan-500 font-semibold text-white'
                    : uploadProgress > (i + 1) * 20
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {stage.replace('...', '')}
              </span>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-cyan-100 bg-gradient-to-r from-violet-50 to-cyan-50 p-4">
            <FileSearch className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" />
            <div className="text-sm text-gray-600">
              <strong className="text-navy-800">Upload is live.</strong> PDF and TXT files are parsed in your browser.
              DOC/DOCX are accepted and registered with template analysis.
            </div>
          </div>
          <UploadForm onUpload={handleUpload} />
        </motion.div>
      )}
    </div>
  );
}
