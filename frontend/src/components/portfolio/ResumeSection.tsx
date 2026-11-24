import React, { useState } from 'react';
import { FileDown, Eye, FileText, CheckCircle2, X } from 'lucide-react';

interface ResumeSectionProps {
  resumeUrl?: string;
  lastUpdated?: string;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({
  resumeUrl = '/assets/Ruchith_Macha_Resume.pdf',
  lastUpdated = 'November 2026',
}) => {
  const [showViewer, setShowViewer] = useState(false);

  return (
    <section className="py-16 relative bg-[#09090c] dark:bg-[#09090c] bg-white border-t border-b border-neutral-800/60 dark:border-neutral-800/60 border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-rose-950/40 via-[#121217] to-black dark:from-rose-950/40 dark:via-[#121217] dark:to-black bg-slate-100 border border-rose-900/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center space-x-5">
            <div className="w-16 h-16 rounded-2xl bg-rose-600/20 text-rose-500 border border-rose-500/30 flex items-center justify-center shrink-0">
              <FileText size={32} />
            </div>
            <div>
              <span className="text-xs font-mono text-rose-400 uppercase tracking-widest font-semibold">
                Curriculum Vitae
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
                Download Official Resume
              </h3>
              <p className="text-xs sm:text-sm font-mono text-slate-400 mt-1 flex items-center space-x-2">
                <CheckCircle2 size={13} className="text-emerald-500" />
                <span>Verified B.Tech CSE & Full-Stack Profile • Updated {lastUpdated}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setShowViewer(true)}
              className="flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-neutral-900 dark:bg-neutral-900 bg-white hover:bg-neutral-800 text-slate-900 dark:text-white text-xs font-mono font-bold uppercase tracking-wider border border-neutral-700 transition-colors cursor-pointer"
            >
              <Eye size={15} className="text-rose-400" />
              <span>Preview</span>
            </button>

            <a
              href={resumeUrl}
              download="Ruchith_Macha_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-lg shadow-rose-900/40 hover:shadow-rose-600/50 transition-all"
            >
              <FileDown size={15} />
              <span>Download PDF</span>
            </a>
          </div>

        </div>
      </div>

      {/* Modal PDF Preview */}
      {showViewer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-4xl h-[85vh] bg-[#121217] rounded-2xl overflow-hidden border border-rose-900/40 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 bg-neutral-900 border-b border-neutral-800">
              <span className="font-mono text-xs text-slate-300">Ruchith_Macha_Resume.pdf</span>
              <button
                onClick={() => setShowViewer(false)}
                className="p-1.5 rounded-lg bg-neutral-800 text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <iframe
              src={resumeUrl}
              title="Resume Preview"
              className="w-full flex-1 bg-neutral-950"
            />
          </div>
        </div>
      )}
    </section>
  );
};
