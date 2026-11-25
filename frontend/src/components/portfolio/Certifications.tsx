import React, { useState, useEffect } from 'react';
import { Certification } from '../../types/portfolio';
import { Award, ExternalLink, Maximize2, ShieldCheck, X } from 'lucide-react';

interface CertificationsProps {
  certifications: Certification[];
}

export const Certifications: React.FC<CertificationsProps> = ({ certifications }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [zoomedCert, setZoomedCert] = useState<Certification | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedCert(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const categories = [
    'All',
    ...Array.from(
      new Set(certifications.map((c) => c.category || 'Other').filter(Boolean))
    ),
  ];

  const filteredCerts =
    selectedCategory === 'All'
      ? certifications
      : certifications.filter((c) => (c.category || 'Other') === selectedCategory);

  return (
    <section
      id="certifications"
      className="py-24 bg-white dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#F59E0B] font-mono text-xs font-semibold uppercase tracking-widest mb-2">
              <ShieldCheck size={14} />
              <span>Verified Credentials ({certifications.length})</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white">
              Licenses &amp; Certifications
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A0A0A0] mt-2">
              Verified certifications from Google Cloud, Microsoft, NPTEL (IIT Kharagpur), MongoDB, Alfido Tech, Wadhwani Foundation, Cisco, and Unstop.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-200 dark:border-[#292929]">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F59E0B] text-black shadow-amber-glow'
                    : 'bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] text-slate-600 dark:text-[#A0A0A0] hover:border-[#F59E0B]/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl bg-slate-50 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B]/70 transition-all hover:-translate-y-1 overflow-hidden flex flex-col justify-between group"
            >
              {/* Certificate Preview Image or Verified Card Header */}
              <div>
                {cert.imageUrl ? (
                  <div
                    onClick={() => setZoomedCert(cert)}
                    className="relative aspect-[16/10] w-full bg-[#080808] border-b border-slate-200 dark:border-[#292929] overflow-hidden cursor-zoom-in"
                  >
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"></div>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white flex items-center space-x-1">
                      <Maximize2 size={10} className="text-[#F59E0B]" />
                      <span>Zoom</span>
                    </span>
                    {cert.badge && (
                      <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-black text-[10px] font-mono font-bold uppercase">
                        {cert.badge}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-[#F59E0B]/15 via-[#111111] to-[#080808] border-b border-[#292929] p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center">
                        <Award size={20} />
                      </div>
                      {cert.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-black text-[10px] font-mono font-bold uppercase">
                          {cert.badge}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B]">
                        {cert.issuingOrganization}
                      </p>
                      <p className="font-display text-lg uppercase text-white mt-1 line-clamp-2">
                        {cert.title}
                      </p>
                    </div>
                  </div>
                )}

                {/* Details */}
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-[#F59E0B] font-semibold truncate">
                      {cert.issuingOrganization}
                    </span>
                    <span className="text-slate-500 dark:text-[#A0A0A0] shrink-0">
                      {cert.issueDate}
                    </span>
                  </div>

                  <h3 className="font-display text-lg uppercase tracking-wide text-slate-900 dark:text-white leading-snug">
                    {cert.title}
                  </h3>

                  {cert.credentialId && (
                    <p className="text-[11px] font-mono text-slate-500 dark:text-[#A0A0A0] break-all">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="px-5 py-3.5 border-t border-slate-200 dark:border-[#292929] flex items-center justify-between">
                {cert.imageUrl ? (
                  <button
                    onClick={() => setZoomedCert(cert)}
                    className="text-xs font-mono font-bold text-[#F59E0B] hover:underline cursor-pointer"
                  >
                    View Certificate &#8599;
                  </button>
                ) : (
                  <span className="text-xs font-mono text-slate-500 dark:text-[#A0A0A0]">
                    Verified Online Credential
                  </span>
                )}

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-mono font-semibold text-slate-700 dark:text-white hover:text-[#F59E0B]"
                  >
                    <span>Verify</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Zoom Lightbox */}
      {zoomedCert && zoomedCert.imageUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#050508]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 animate-fade-in"
          onClick={() => setZoomedCert(null)}
        >
          <button
            onClick={() => setZoomedCert(null)}
            aria-label="Close certificate preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#111111] border border-[#292929] hover:border-[#F59E0B] text-white flex items-center justify-center cursor-pointer"
          >
            <X size={20} />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-[#F59E0B]">
                {zoomedCert.issuingOrganization} &bull; {zoomedCert.issueDate}
              </p>
              <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-white">
                {zoomedCert.title}
              </h3>
            </div>

            <img
              src={zoomedCert.imageUrl}
              alt={zoomedCert.title}
              className="max-h-[75vh] w-auto rounded-xl border border-[#292929] shadow-2xl object-contain"
            />

            {zoomedCert.credentialId && (
              <p className="text-xs font-mono text-[#A0A0A0]">
                Credential ID: {zoomedCert.credentialId}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
