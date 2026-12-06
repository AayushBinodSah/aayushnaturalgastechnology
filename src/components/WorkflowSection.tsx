import { WORKFLOW_STAGES } from '../data/siteData';
import { SectionReveal } from './SectionReveal';

export function WorkflowSection() {
  return (
    <section className="w-full py-20 lg:py-24 bg-white border-b border-slate-200">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#006c4a] mb-2">
            Our Conversion Process
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] tracking-tight">
            4-Stage Precision Retrofit Workflow
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Every vehicle at our Chembur center follows a structured ISO-aligned and ARAI
            homologated process for reliable performance and complete legal RTO registration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WORKFLOW_STAGES.map((stage) => (
            <article
              key={stage.step}
              className="flex flex-col justify-between pt-6 border-t-2 border-slate-200 hover:border-[#006c4a] transition-colors duration-200 min-w-0"
            >
              <div>
                <span className="text-sm font-mono font-bold text-[#006c4a] tabular-nums">
                  {stage.step}.
                </span>
                <h3 className="text-lg font-bold text-[#0b1c30] mt-2 leading-snug">
                  {stage.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {stage.description}
                </p>
              </div>
              <p className="mt-5 text-xs font-semibold text-slate-500">{stage.statusNote}</p>
            </article>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
