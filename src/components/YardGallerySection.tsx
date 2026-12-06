import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { YARD_GALLERY, YardItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { SectionReveal } from './SectionReveal';

export function YardGallerySection() {
  const [activePhoto, setActivePhoto] = useState<YardItem | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  return (
    <>
      <section
        id="real-fleet-yard"
        className="w-full py-20 lg:py-24 bg-slate-50 border-b border-slate-200"
      >
        <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
                Chembur Facility &amp; Live Conversions
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] tracking-tight">
                On-Ground Operations &amp; Real Fleet Conversions
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Photographs from our Chembur workshop showcasing commercial postal mail vans,
                logistics transport fleets, under-chassis installations, and PESO hydro-tested
                cylinder inventory.
              </p>
            </div>
            <p className="text-sm font-medium text-[#006c4a] shrink-0">
              Anik Mahul Road · Chembur, Mumbai
            </p>
          </div>

          {/* 6-Photo Editorial Facility Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {YARD_GALLERY.map((item) => (
              <article
                key={item.id}
                className="hover-lift bg-white rounded-2xl overflow-hidden border border-slate-200 flex flex-col group min-w-0"
              >
                <button
                  type="button"
                  onClick={() => setActivePhoto(item)}
                  aria-label={`View full photograph of ${item.title}`}
                  className="relative h-60 sm:h-64 overflow-hidden bg-slate-900 w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#006c4a]"
                >
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.badge}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c30]/45 via-transparent to-transparent" />
                </button>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between min-w-0">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#006c4a] mb-1.5">{item.badge}</p>
                    <h3 className="font-bold text-lg text-[#0b1c30] group-hover:text-[#006c4a] transition-colors duration-200 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{item.footerLeft}</span>
                    <span>{item.footerRight}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* PHOTO LIGHTBOX */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#0b1c30]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="yard-modal-title"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-900 aspect-[16/10]">
              <ResilientImage
                src={activePhoto.imageUrl}
                alt={activePhoto.imageAlt}
                className="w-full h-full object-cover"
                fallbackTitle={activePhoto.title}
                fallbackSubtitle={activePhoto.badge}
              />
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 p-2 rounded-lg bg-[#0b1c30]/85 text-white hover:bg-[#0b1c30] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[#006c4a]">{activePhoto.badge}</p>
              <h3 id="yard-modal-title" className="text-xl font-bold text-[#0b1c30] mt-1">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {activePhoto.description}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#006c4a]">{activePhoto.footerLeft}</span>
                <span>{activePhoto.footerRight}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
