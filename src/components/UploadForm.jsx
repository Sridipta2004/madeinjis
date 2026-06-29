import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { isValidFile } from '../utils/documentParser';

export default function UploadForm({ onUpload, disabled = false }) {
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef(null);

  const addFiles = useCallback((incoming) => {
    const list = Array.from(incoming || []);
    const accepted = [];
    const rejected = [];

    list.forEach((file) => {
      const check = isValidFile(file);
      if (check.valid) accepted.push(file);
      else rejected.push(check.error);
    });

    if (rejected.length) setErrors(rejected);
    else setErrors([]);

    if (accepted.length) {
      setFiles((prev) => {
        const names = new Set(prev.map((f) => f.name + f.size));
        return [...prev, ...accepted.filter((f) => !names.has(f.name + f.size))];
      });
    }

    if (inputRef.current) inputRef.current.value = '';
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDragging(false);
      addFiles(e.dataTransfer.files);
    },
    [addFiles]
  );

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setErrors([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0 || disabled || submitting) return;
    setSubmitting(true);
    try {
      await onUpload?.(files);
    } finally {
      setSubmitting(false);
    }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <motion.div
        className={`upload-zone relative flex min-h-[260px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-8 transition-all duration-300 ${
          dragging
            ? 'upload-zone-active scale-[1.02] border-violet-400'
            : 'border-violet-200/80 bg-white/70 hover:border-cyan-300 hover:shadow-glow-cyan'
        } ${disabled ? 'pointer-events-none opacity-60' : ''}`}
        onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setDragging(true); }}
        onDragLeave={(e) => { e.preventDefault(); setDragging(false); }}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        whileHover={{ scale: disabled ? 1 : 1.01 }}
        whileTap={{ scale: disabled ? 1 : 0.99 }}
      >
        <div className="upload-zone-aurora absolute inset-0 opacity-60" />

        <motion.div
          animate={dragging ? { scale: 1.15, rotate: 5 } : { scale: 1, rotate: 0 }}
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-cyan-400 to-emerald-400 shadow-glow-violet"
        >
          <Upload className="h-8 w-8 text-white" />
        </motion.div>

        <p className="relative mt-5 text-base font-semibold text-navy-800">
          {dragging ? 'Drop files to upload' : 'Drag & drop lease documents here'}
        </p>
        <p className="relative mt-1.5 text-sm text-gray-500">
          or click to browse — PDF, DOC, DOCX, TXT up to 25 MB
        </p>

        <div className="relative mt-4 flex flex-wrap justify-center gap-2">
          {['PDF', 'DOC', 'DOCX', 'TXT'].map((type) => (
            <span key={type} className="rounded-full bg-gradient-to-r from-violet-100 to-cyan-100 px-3 py-0.5 text-xs font-medium text-violet-700">
              {type}
            </span>
          ))}
        </div>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt,application/pdf,text/plain"
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
          disabled={disabled}
        />
      </motion.div>

      <AnimatePresence>
        {errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-1 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3"
          >
            {errors.map((err) => (
              <p key={err} className="flex items-center gap-2 text-sm text-accent-red">
                <AlertCircle className="h-4 w-4 shrink-0" /> {err}
              </p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {files.length > 0 && (
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-2"
          >
            {files.map((file, i) => (
              <motion.li
                key={`${file.name}-${file.size}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between rounded-xl border border-violet-100 bg-gradient-to-r from-white to-violet-50/50 px-4 py-3 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-cyan-100">
                    <FileText className="h-5 w-5 text-violet-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy-800">{file.name}</p>
                    <p className="text-xs text-gray-500">{formatSize(file.size)} · Ready to analyze</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                  className="rounded-lg p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-accent-red"
                  aria-label={`Remove ${file.name}`}
                  disabled={submitting}
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <motion.button
        type="submit"
        className="btn-gradient w-full sm:w-auto"
        disabled={files.length === 0 || disabled || submitting}
        whileHover={{ scale: files.length > 0 && !submitting ? 1.02 : 1 }}
        whileTap={{ scale: files.length > 0 && !submitting ? 0.98 : 1 }}
      >
        {submitting ? (
          <>Processing...</>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Analyze {files.length > 0 ? `${files.length} Document${files.length > 1 ? 's' : ''}` : 'Documents'}
          </>
        )}
      </motion.button>
    </form>
  );
}
