import {ArrowRight, ArrowUpRight, Download, FileCheck2, Github, GraduationCap, Linkedin, Mail, Terminal} from 'lucide-react';
import {motion} from 'motion/react';
import {PROFILE} from '../data/portfolioData';

const HERO_STACK = ['Python', 'Java', 'C', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Firebase'];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle engineering background grid */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction, Headline, Description, CTAs & Socials */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.38, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/70 px-3.5 py-1.5 text-xs font-medium text-blue-800">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
              <span>
                {PROFILE.degree}, {PROFILE.university}, Class of {PROFILE.expectedGraduation}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="mt-2.5 font-display text-lg font-semibold text-slate-700 sm:text-2xl">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[1.0625rem]">
              {PROFILE.heroSummary}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Download className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-6">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Github className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Linkedin className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Structured Developer & AI/ML Profile Card */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Top Dark Developer Header with Subtle AI Node Geometry */}
              <div className="relative overflow-hidden bg-slate-950 px-6 py-5 text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 120"
                  fill="none"
                  className="pointer-events-none absolute -right-4 -top-2 h-32 w-56 opacity-25"
                >
                  <path
                    d="M28 84 L88 42 L152 64 L208 24 M88 42 L124 96 M152 64 L196 94"
                    stroke="#60A5FA"
                    strokeWidth="1.25"
                  />
                  <circle cx="28" cy="84" r="3" fill="#93C5FD" />
                  <circle cx="88" cy="42" r="4" fill="#3B82F6" />
                  <circle cx="152" cy="64" r="3.5" fill="#818CF8" />
                  <circle cx="208" cy="24" r="3" fill="#93C5FD" />
                  <circle cx="124" cy="96" r="2.5" fill="#60A5FA" />
                  <circle cx="196" cy="94" r="2.5" fill="#818CF8" />
                </svg>

                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 font-mono text-sm font-semibold text-blue-400">
                      {PROFILE.initials}
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs text-slate-300">
                        {PROFILE.degree} · {PROFILE.university}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-300 whitespace-nowrap shrink-0">
                    <Terminal className="h-3 w-3" aria-hidden="true" />
                    <span>Class of {PROFILE.expectedGraduation}</span>
                  </span>
                </div>
              </div>

              {/* Structured Academic & Technical Overview */}
              <div className="space-y-5 p-6">
                {/* Verified Academic Standing */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      Semester 1 SGPA
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                      9.45
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      Semester 2 SGPA
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                      9.29
                    </p>
                  </div>
                </div>

                {/* Details List */}
                <dl className="divide-y divide-slate-100 text-sm">
                  <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0">
                    <dt className="text-xs font-medium text-slate-500">Current Standing</dt>
                    <dd className="font-medium text-slate-900">{PROFILE.yearLabel}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-xs font-medium text-slate-500">Focus Areas</dt>
                    <dd className="text-right font-medium text-slate-900">
                      Web Dev · Programming · AI/ML
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 pt-2.5">
                    <dt className="text-xs font-medium text-slate-500">Resume PDF</dt>
                    <dd>
                      <a
                        href={PROFILE.resumePath}
                        download={PROFILE.resumeFileName}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                      >
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Available for Download</span>
                      </a>
                    </dd>
                  </div>
                </dl>

                {/* Core Stack Pills */}
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    Core Technical Stack
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {HERO_STACK.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
