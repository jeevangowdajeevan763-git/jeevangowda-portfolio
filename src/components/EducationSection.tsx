import {Award, CheckCircle2, GraduationCap} from 'lucide-react';
import {motion} from 'motion/react';
import {ACHIEVEMENTS, EDUCATION} from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Education Timeline Column */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
              Academic Background
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 text-balance sm:text-3xl">
              Education
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Undergraduate engineering specialization and higher secondary foundation.
            </p>

            <div className="relative mt-8 space-y-6 pl-8 before:absolute before:bottom-4 before:left-[11px] before:top-3 before:w-px before:bg-slate-200">
              {EDUCATION.map((item) => {
                const isInProgress = item.status === 'In Progress';
                return (
                  <article
                    key={item.degree}
                    className="relative rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white ${
                        isInProgress ? 'border-blue-600' : 'border-slate-400'
                      }`}
                    >
                      {isInProgress ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5 text-slate-600" />
                      )}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.institution}</span>
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700 tabular-nums">
                          {item.period}
                        </span>
                        <span
                          className={`rounded-md px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums ${
                            isInProgress
                              ? 'bg-blue-50 text-blue-700 border border-blue-200/80'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                          }`}
                        >
                          {item.scoreLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold text-slate-950">
                      {item.degree}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.details}</p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Academic Achievements Column */}
          <div id="achievements" className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
              University Record
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 text-balance sm:text-3xl">
              Academic Performance
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Verified first-year Semester Grade Point Average (SGPA) scores.
            </p>

            <div className="mt-8 space-y-5">
              {ACHIEVEMENTS.map((achievement) => (
                <div
                  key={achievement.label}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-200"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{achievement.label}</span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-600">{achievement.context}</p>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="font-mono text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                        {achievement.metric}
                      </span>
                      <span className="ml-1 font-mono text-xs font-medium text-slate-500">
                        {achievement.scale}
                      </span>
                    </div>
                  </div>

                  {/* Honest SGPA Scale Indicator out of 10.00 */}
                  <div
                    className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{width: `${achievement.percentage}%`}}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
