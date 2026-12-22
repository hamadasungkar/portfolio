import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import type { ProjectItem } from '../data/portfolio'

interface ProjectRowProps {
  project: ProjectItem
}

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <article className="border-t border-slate-800/90 py-10 sm:py-12">
      {/* Header row */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-mono font-medium text-emerald-300">
              <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Live
            </span>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <span className="text-slate-300">{project.org}</span>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <span className="font-mono text-slate-400 tabular-nums">{project.period}</span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-cyan-300">{project.subtitle}</p>
        </div>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-4 text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-400 hover:text-slate-950"
        >
          <span translate="no">{project.displayUrl}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Visual Preview: Real Live Screenshot + Architecture Flow */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
        <figure className="lg:col-span-7">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-xl border border-slate-800 bg-[#0b111a] transition-colors hover:border-cyan-400/50"
          >
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0d141f] px-3.5 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              </div>
              <span
                translate="no"
                className="font-mono text-[11px] text-slate-400 transition-colors group-hover:text-cyan-300"
              >
                https://{project.displayUrl}
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-cyan-300"
                aria-hidden="true"
              />
            </div>

            <img
              src={project.screenshot}
              alt={project.screenshotAlt}
              width={1280}
              height={720}
              loading="lazy"
              className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </a>
        </figure>

        {/* Architecture flow (hairline-ruled, no nested card boxes) */}
        <div
          role="region"
          aria-label={`Diagram alur sistem ${project.title}`}
          className="lg:col-span-5"
        >
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-200">Alur Sistem &amp; Keamanan</span>
            <span className="font-mono text-slate-400" translate="no">
              {project.code}
            </span>
          </div>

          <ol className="relative space-y-0 border-t border-slate-800/90">
            {project.architecture.map((node, index) => (
              <li
                key={node.step}
                className="flex items-start gap-3.5 border-b border-slate-800/80 py-3"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-400/10 font-mono text-[10px] font-semibold text-cyan-300 tabular-nums">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-100">
                    {node.step.replace(/^\d+\s*·\s*/, '')}
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-slate-400">
                    {node.detail}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Body split */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="max-w-[60ch] text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {project.summary}
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-slate-800/80 py-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-slate-400">{metric.label}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-slate-100 tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1.5 text-xs text-slate-400">
            <span className="font-medium text-slate-300">Peran:</span>
            <span>{project.role}</span>
            <span className="text-slate-700" aria-hidden="true">•</span>
            <span translate="no" className="font-mono text-slate-300">
              {project.techStack.join(' · ')}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h4 className="text-sm font-semibold text-slate-100">Highlight Implementasi</h4>
          <ul className="mt-3.5 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
