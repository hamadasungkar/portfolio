import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Mail,
  MessageCircle,
  MonitorCog,
  Network,
  ShieldCheck,
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { ProjectRow } from './components/ProjectRow'
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type SkillGroup,
} from './data/portfolio'

const SKILL_ICON_MAP: Record<SkillGroup['icon'], typeof MonitorCog> = {
  monitor: MonitorCog,
  network: Network,
  code: Code2,
  shield: ShieldCheck,
}

function formatWibTime() {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date())
}

export default function App() {
  const [copied, setCopied] = useState(false)
  const [wibTime, setWibTime] = useState(formatWibTime)

  useEffect(() => {
    const timer = window.setInterval(() => setWibTime(formatWibTime()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <div id="top" className="min-h-screen bg-[#070b10] text-slate-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Loncat ke konten utama
      </a>

      <Navbar />

      <main id="main" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        {/* HERO — Asymmetric Editorial Split */}
        <section className="reveal-hero grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-24">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.05]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-slate-200 sm:text-xl">
              IT Support, jaringan MikroTik, dan pengembang web yang fokus membangun sistem kampus yang aman dan siap pakai.
            </p>

            <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-slate-400 sm:text-base">
              {PROFILE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#proyek"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                Lihat Proyek
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-transparent px-5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Email Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    Salin Email
                  </>
                )}
              </button>

              <span role="status" aria-live="polite" className="sr-only">
                {copied ? 'Alamat email berhasil disalin ke papan klip.' : ''}
              </span>

              <div className="flex items-center gap-2 sm:pl-1">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat via WhatsApp"
                  aria-label="Kirim pesan WhatsApp ke Hamada"
                  className="group relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] font-medium text-slate-100 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    WhatsApp
                  </span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`GitHub (@${PROFILE.githubHandle})`}
                  aria-label={`Profil GitHub Hamada (${PROFILE.githubHandle})`}
                  className="group relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] font-medium text-slate-100 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    GitHub · {PROFILE.githubHandle}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Hairline-ruled profile ledger (no boxed cards) */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-800 pt-6 lg:col-span-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-xs text-slate-400">Status</dt>
              <dd className="mt-1 flex items-center gap-2 text-sm font-medium text-emerald-300">
                <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                Terbuka untuk peluang baru
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Lokasi &amp; Waktu</dt>
              <dd className="mt-1 text-sm text-slate-200">
                Jakarta Timur ·{' '}
                <span className="font-mono text-cyan-300 tabular-nums">{wibTime} WIB</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Akademik</dt>
              <dd className="mt-1 text-sm text-slate-200">
                S1 TI ASAINDO · IPK{' '}
                <span className="font-mono font-semibold text-white tabular-nums">
                  {PROFILE.gpa}/{PROFILE.gpaMax}
                </span>
              </dd>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <dt className="text-xs text-slate-400">Sistem Produksi</dt>
              <dd className="mt-1 font-mono text-xs text-slate-300" translate="no">
                lapor.asaindo.ac.id · simlitasa.asaindo.ac.id
              </dd>
            </div>
          </dl>
        </section>

        {/* PROJECTS */}
        <section id="proyek" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="flex flex-col justify-between gap-3 pb-6 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Proyek Unggulan
            </h2>
            <p className="max-w-sm text-sm text-slate-400">
              Dua sistem web produksi yang dirancang, dibangun solo, dan aktif dipakai di Universitas Asa Indonesia.
            </p>
          </div>

          <div className="border-b border-slate-800/90">
            {PROJECTS.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* EXPERIENCE — Ruled Two-Column Ledger */}
        <section id="pengalaman" className="scroll-mt-24 pt-20 sm:pt-24">
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
            Pengalaman Kerja
          </h2>

          <div className="mt-8 border-t border-slate-800/90">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="grid gap-4 border-b border-slate-800/90 py-8 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400 tabular-nums">
                    {exp.current && (
                      <span
                        className="status-dot h-2 w-2 rounded-full bg-cyan-400"
                        aria-hidden="true"
                      />
                    )}
                    <span>{exp.period}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-cyan-300">{exp.company}</p>
                  <p className="text-xs text-slate-400">{exp.location}</p>
                  {exp.metrics && exp.metrics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 font-mono text-[11px] font-medium text-cyan-200 tabular-nums"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <h3 className="font-display text-xl font-bold text-white">{exp.role}</h3>
                  <ul className="mt-3 max-w-[66ch] space-y-2 text-sm leading-relaxed text-slate-300">
                    {exp.summary.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 font-mono text-xs text-slate-400">
                    {exp.tags.join('  ·  ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS — Clean Cross-Hairline Matrix */}
        <section id="keahlian" className="scroll-mt-24 pt-20 sm:pt-24">
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
            Keahlian Teknis
          </h2>

          <div className="mt-8 grid border-y border-slate-800/90 md:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => {
              const Icon = SKILL_ICON_MAP[group.icon]
              const borderClasses = [
                idx % 2 === 1 ? 'md:border-l md:pl-10' : 'md:pr-10',
                idx >= 2 ? 'border-t' : '',
                idx === 1 ? 'border-t md:border-t-0' : '',
              ].join(' ')

              return (
                <div
                  key={group.id}
                  className={`border-slate-800/90 py-8 ${borderClasses}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
                      <p className="text-xs text-slate-400">{group.subtitle}</p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col justify-between gap-2 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>Lainnya: {PROFILE.extras.join(' · ')}</p>
            <p>{PROFILE.languages}</p>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="pendidikan" className="scroll-mt-24 pt-20 sm:pt-24">
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
            Pendidikan
          </h2>

          <div className="mt-8 grid gap-8 border-t border-slate-800/90 pt-8 md:grid-cols-2 md:gap-12">
            {EDUCATION.map((edu) => (
              <article key={edu.degree}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                    {edu.badge}
                  </span>
                  <span className="font-mono text-slate-400 tabular-nums">{edu.period}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{edu.degree}</h3>
                <p className="mt-0.5 text-sm font-medium text-slate-300">{edu.school}</p>
                <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-slate-400">
                  {edu.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="kontak" className="scroll-mt-24 pt-24 sm:pt-28">
          <div className="border-t border-cyan-400/35 pt-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                  Mari terhubung.
                </h2>
                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-slate-300">
                  Terbuka untuk posisi entry-level IT Support, Network Support, Junior IT Infrastructure, serta pengembangan sistem web kampus atau organisasi.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex min-h-[48px] items-center justify-between rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400 hover:text-cyan-200"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span className="truncate" translate="no">
                      {PROFILE.email}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-cyan-300" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[48px] items-center justify-between rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400 hover:text-cyan-200"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{PROFILE.phoneDisplay}</span>
                  </span>
                  <span className="text-xs text-slate-400 group-hover:text-cyan-300">WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Alamat Email Disalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Salin Alamat Email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-8">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p>React · TypeScript · Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}
