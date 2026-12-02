import {useEffect, useState} from 'react';
import {ArrowUpRight, Code2, ExternalLink, Github, X} from 'lucide-react';
import {motion} from 'motion/react';
import {PROFILE, PROJECTS, type ProjectItem} from '../data/portfolioData';

type FilterCategory = 'All' | 'AI & ML' | 'Web & Systems';

const FILTER_OPTIONS: FilterCategory[] = ['All', 'AI & ML', 'Web & Systems'];

function ProjectThumbnail({
  src,
  alt,
  title,
  category,
  index,
}: {
  src: string;
  alt: string;
  title: string;
  category: ProjectItem['category'];
  index: number;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100">
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-slate-500">
          <Code2 className="h-8 w-8 text-slate-400" aria-hidden="true" />
          <span className="mt-2 font-display text-sm font-medium text-slate-700">{title}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      )}

      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-xs backdrop-blur-xs">
          {category}
        </span>
        <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-xs tabular-nums">
          0{index + 1}
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalNotice, setModalNotice] = useState<string | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        setModalNotice(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const openProjectModal = (project: ProjectItem, notice?: string) => {
    setSelectedProject(project);
    setModalNotice(notice ?? null);
  };

  return (
    <section id="projects" className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.1}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
                Portfolio Showcase
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 text-balance sm:text-3xl">
                Featured Projects
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Practical software concepts and web applications spanning applied AI, accessibility, agriculture support, and interactive systems.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-2xs"
            >
              {FILTER_OPTIONS.map((category) => {
                const isSelected = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(category)}
                    className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isSelected
                        ? 'bg-slate-950 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-md"
              >
                <ProjectThumbnail
                  src={project.image}
                  alt={project.imageAlt}
                  title={project.title}
                  category={project.category}
                  index={index}
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex-1">
                    <p className="font-mono text-xs font-medium text-blue-700">
                      {project.context}
                    </p>

                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-950">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {project.shortDescription}
                    </p>

                    {/* Technology Badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          openProjectModal(
                            project,
                            'Project repository link is not published yet. You can visit my GitHub profile below or add the repository URL in src/data/portfolioData.ts.',
                          )
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </button>
                    )}

                    {/* Render Demo button only when a real demo URL exists */}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 transition-colors duration-150 hover:bg-blue-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => {
            setSelectedProject(null);
            setModalNotice(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-blue-700">
                  {selectedProject.category} <span aria-hidden="true">·</span>{' '}
                  {selectedProject.context}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  setModalNotice(null);
                }}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {modalNotice && (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs leading-relaxed text-blue-900">
                {modalNotice}
              </div>
            )}

            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-display text-sm font-semibold text-slate-950">Overview</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {selectedProject.overview}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-slate-950">Key Focus</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
                  {selectedProject.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-slate-950">
                  Technologies &amp; Concepts
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={selectedProject.githubUrl || PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {selectedProject.githubUrl ? 'Open Project Repository' : 'Visit GitHub Profile'}
                  </span>
                </a>

                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  setModalNotice(null);
                }}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
