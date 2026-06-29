import { createContext, useContext, useState, useCallback } from 'react';
import { parseDocuments } from '../utils/documentParser';
import { generateAnalysis } from '../utils/analysisEngine';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analysisStage, setAnalysisStage] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const runAnalysis = useCallback(async (files) => {
    if (!files?.length) {
      showToast('Please select at least one file', 'error');
      return;
    }

    setUploadedFiles(files);
    setAnalyzing(true);
    setUploadProgress(0);
    setAnalysisStage('Reading documents...');

    try {
      const parsed = await parseDocuments(files, (p) => {
        setUploadProgress(Math.round(p * 0.7));
        if (p > 30) setAnalysisStage('Extracting text...');
        if (p > 60) setAnalysisStage('Detecting clauses...');
      });

      setUploadProgress(80);
      setAnalysisStage('Generating risk assessment...');

      const result = generateAnalysis(parsed);
      setUploadProgress(100);
      setAnalysis(result);
      setAnalysisStage('Complete!');

      const hasText = parsed.some((d) => d.text?.length > 50);
      showToast(
        hasText
          ? `Analysis complete — ${result.clauses.length} clauses found`
          : 'File registered — upload PDF for full text extraction'
      );

      return result;
    } catch (err) {
      console.error('Analysis failed:', err);
      showToast(err.message || 'Failed to analyze document. Try a PDF or TXT file.', 'error');
      throw err;
    } finally {
      setAnalyzing(false);
      setUploadProgress(0);
      setAnalysisStage('');
    }
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        uploadedFiles,
        analysis,
        analyzing,
        uploadProgress,
        analysisStage,
        runAnalysis,
        showToast,
        dismissToast,
        toast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
