import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { CERTIFICATES, CertificateItem, SITE_INFO } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { SectionReveal } from './SectionReveal';

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <>
      <section
        id="government-sanctions"
        className="w-full py-20 lg:py-24 bg-white border-b border-slate-200"
      >
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
                Statutory Transport Accreditations &amp; Trade Authority
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] tracking-tight">
                Official Government Accreditations &amp; Sanctions
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Tri-statutory approvals issued by the Ministry of Micro, Small &amp; Medium
                Enterprises (Govt. of India), Maharashtra Motor Vehicles Department, and Dy.
                Regional Transport Officer Mumbai (East), certifying Aayush Natural Gas Technology
                as a licensed CNG retrofitter across LMV and HGV platforms.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-mono text-slate-700 shrink-0 lg:text-right">
              <span className="font-semibold text-[#006c4a]">{SITE_INFO.udyamNo}</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-semibold text-[#0b1c30]">TC: {SITE_INFO.tcNumber}</span>
            </div>
          </div>

          {/* 3 CERTIFICATES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CERTIFICATES.map((cert) => (
              <article
                key={cert.id}
                className="cert-card hover-lift bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-200 flex flex-col justify-between min-w-0 overflow-hidden"
              >
                <div className="min-w-0">
                  <div className="pb-4 border-b border-slate-200 mb-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                      <span className="font-semibold text-[#006c4a]">{cert.authorityTag}</span>
                      <span className="shrink-0">{cert.scopeBadge}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0b1c30] leading-snug break-words">
                      {cert.title}
                    </h3>
                  </div>

                  {/* Document Frame */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="cert-frame w-full rounded-xl overflow-hidden border border-slate-200 bg-white p-3 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#006c4a]"
                    aria-label={`View full ${cert.title}`}
                  >
                    <ResilientImage
                      src={cert.imageUrl}
                      alt={cert.imageAlt}
                      className="w-full h-64 sm:h-72 object-contain rounded"
                      fallbackTitle={cert.title}
                      fallbackSubtitle={cert.authorityTag}
                    />
                  </button>

                  {/* Metadata List */}
                  <div className="mt-5 bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-xs leading-snug">
                    {cert.metadata.map((row, idx) => (
                      <div
                        key={row.label}
                        className={`${
                          row.stacked
                            ? 'flex flex-col items-start gap-0.5'
                            : 'flex justify-between items-start gap-3'
                        } ${idx > 0 ? 'pt-2 border-t border-slate-100' : ''}`}
                      >
                        <span className="text-slate-500 shrink-0">{row.label}:</span>
                        <span
                          className={`min-w-0 break-words ${
                            row.stacked ? 'text-left' : 'text-right'
                          } ${row.mono ? 'font-mono' : ''} ${
                            row.highlight
                              ? 'font-bold text-[#006c4a]'
                              : 'font-semibold text-slate-800'
                          }`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="text-[#006c4a] font-semibold flex items-center gap-1.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="leading-snug">{cert.footerLabel}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="text-slate-700 hover:text-[#006c4a] font-semibold underline underline-offset-4 cursor-pointer transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    View Document
                  </button>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* CLEAN DOCUMENT VIEWER LIGHTBOX */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-[#0b1c30]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div>
                <p className="text-xs font-semibold text-[#006c4a]">{selectedCert.authorityTag}</p>
                <h3 id="cert-modal-title" className="text-lg font-bold text-[#0b1c30]">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close document preview"
                className="p-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-slate-100 p-4 sm:p-6 flex items-center justify-center">
              <ResilientImage
                src={selectedCert.enlargeImageUrl || selectedCert.imageUrl}
                alt={selectedCert.imageAlt}
                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-md bg-white"
                fallbackTitle={selectedCert.title}
                fallbackSubtitle={selectedCert.authorityTag}
              />
            </div>

            <div className="px-6 py-3.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>Official Statutory Record · {SITE_INFO.companyName}</span>
              <span className="font-semibold text-[#006c4a]">{selectedCert.footerLabel}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
