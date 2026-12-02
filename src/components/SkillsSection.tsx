import {Database, Globe, Terminal, Wrench} from 'lucide-react';
import {motion} from 'motion/react';
import {SKILL_GROUPS, type SkillGroup} from '../data/portfolioData';

const GROUP_ICONS: Record<SkillGroup['id'], typeof Terminal> = {
  programming: Terminal,
  web: Globe,
  database: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 text-balance sm:text-3xl">
              Technical Skills
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Languages, web technologies, databases, and platforms used across coursework and academic projects.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => {
              const Icon = GROUP_ICONS[group.id];
              return (
                <div
                  key={group.id}
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-2xs transition-all duration-200 hover:border-blue-200 hover:bg-white hover:shadow-sm sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-950">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">{group.subtitle}</p>
                    </div>
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Categorized Skill Badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center rounded-lg border border-blue-200/80 bg-blue-50/70 px-3 py-1.5 font-mono text-xs font-semibold text-blue-900"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>

                  {/* Practical Context List */}
                  <ul className="mt-5 divide-y divide-slate-100">
                    {group.items.map((skill) => (
                      <li key={skill.name} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-slate-900">
                            {skill.name}
                          </span>
                          <span className="rounded border border-slate-200/80 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 whitespace-nowrap shrink-0">
                            {skill.usage}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {skill.focus}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
