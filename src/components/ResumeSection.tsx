import {Download, ExternalLink, FileCheck2, FileText} from 'lucide-react';
import {motion} from 'motion/react';
import {PROFILE} from '../data/portfolioData';

export function ResumeSection() {
  return (
    <section id="resume" className="relative overflow-hidden border-b border-slate-800 bg-slate-950 py-14 text-white sm:py-16">
      <div
        aria-hidden="true"
        className="bg-subtle-dark-grid pointer-events-none absolute inset-0 opacity-80"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg sm:p-8 lg:flex-row lg:items-center lg:p-10"
        >
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-300">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PDF Available · {PROFILE.resumeFileName}</span>
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Resume
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Download a concise PDF summary of my B.Tech CSE (AI &amp; ML) education at REVA University, SGPA record, technical skills, academic projects, and certifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>View PDF</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
