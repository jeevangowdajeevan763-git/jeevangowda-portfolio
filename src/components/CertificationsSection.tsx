import {Award, BadgeCheck} from 'lucide-react';
import {motion} from 'motion/react';
import {CERTIFICATIONS} from '../data/portfolioData';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
              Credentials
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 text-balance sm:text-3xl">
              Certifications
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Completed coursework strengthening Python programming, data analysis, and algorithmic problem solving.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, index) => (
              <article
                key={cert.title}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-800">
                      <BadgeCheck className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      <span>{cert.issuer}</span>
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-slate-950">
                    {cert.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{cert.focus}</p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.topics.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                      >
                        <Award className="h-3 w-3 text-blue-600" aria-hidden="true" />
                        <span>{topic}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
