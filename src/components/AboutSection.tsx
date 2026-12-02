import {Code2, Cpu, Globe, GraduationCap} from 'lucide-react';
import {motion} from 'motion/react';
import {PROFILE, type AboutCardItem} from '../data/portfolioData';

const CARD_ICONS: Record<AboutCardItem['id'], typeof GraduationCap> = {
  cse: GraduationCap,
  web: Globe,
  programming: Code2,
  aiml: Cpu,
};

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                About Me
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 text-balance sm:text-3xl">
                Second-year B.Tech CSE (AI &amp; ML) student
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-8">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Four Information Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.aboutCards.map((card) => {
              const Icon = CARD_ICONS[card.id];
              return (
                <article
                  key={card.id}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-sm"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-base font-semibold text-slate-950">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-blue-700">{card.subtitle}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
