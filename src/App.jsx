import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Mail, Sparkles } from 'lucide-react'
import { profile } from './data/profile.js'
import AmbientBackground from './components/AmbientBackground.jsx'
import Navbar from './components/Navbar.jsx'
import LofiWindow from './components/LofiWindow.jsx'

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('lofi-theme')
      return saved === 'day' || saved === 'night' ? saved : 'night'
    } catch {
      return 'night'
    }
  })

  const [activeCategory, setActiveCategory] = useState('All')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('lofi-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return profile.projects
    return profile.projects.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground rainEnabled={true} theme={theme} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          brand={profile.brand}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'night' ? 'day' : 'night'))}
        />

        <main className="mx-auto w-full max-w-5xl flex-1 px-5 pb-16 sm:px-8">
          {/* HERO */}
          <section className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div
                className="mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent-secondary)' }}
                />
                <span>{profile.status}</span>
              </div>

              <p className="font-mono-label mb-2 text-sm" style={{ color: 'var(--accent)' }}>
                {profile.greeting}
              </p>

              <h1
                className="font-serif-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
                style={{ color: 'var(--text)' }}
              >
                {profile.name}
              </h1>

              <p
                className="mt-3 text-lg font-medium sm:text-xl"
                style={{ color: 'var(--text-muted)' }}
              >
                {profile.role}
              </p>

              <p
                className="mt-5 max-w-xl text-[15px] leading-relaxed sm:text-base"
                style={{ color: 'var(--text-muted)' }}
              >
                {profile.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={profile.ctaPrimary.href}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  {profile.ctaPrimary.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={profile.ctaSecondary.href}
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  {profile.ctaSecondary.label}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LofiWindow theme={theme} />
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects" className="scroll-mt-20 py-14 sm:py-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                  Selected Work
                </p>
                <h2 className="font-serif-display mt-2 text-2xl font-semibold sm:text-3xl">
                  Dự án cá nhân
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Lọc dự án theo nhóm">
                {profile.projectCategories.map((category) => {
                  const active = activeCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category)}
                      className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        borderColor: active ? 'var(--accent)' : 'var(--border)',
                        color: active ? 'var(--accent)' : 'var(--text-muted)',
                      }}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.title}
                  className="group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span
                        className="font-mono-label inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        {project.highlight && <Sparkles className="h-3 w-3" />}
                        {project.category}
                      </span>
                      <span className="font-mono-label text-xs" style={{ color: 'var(--text-muted)' }}>
                        {project.year}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-label rounded-md border px-2 py-0.5 text-[11px]"
                          style={{
                            borderColor: 'var(--border)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-4 border-t pt-4 text-xs font-medium" style={{ borderColor: 'var(--border)' }}>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
                          style={{ color: 'var(--text)' }}
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
                          style={{ color: 'var(--accent)' }}
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* SKILLS */}
          <section id="skills" className="scroll-mt-20 py-14 sm:py-16">
            <p className="font-mono-label text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              Toolbox
            </p>
            <h2 className="font-serif-display mt-2 text-2xl font-semibold sm:text-3xl">
              Kỹ năng & Công nghệ
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {profile.skills.map((group) => (
                <div
                  key={group.group}
                  className="rounded-2xl border p-6"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
                    {group.group}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border px-3 py-1 text-xs"
                        style={{
                          backgroundColor: 'var(--bg-soft)',
                          borderColor: 'var(--border)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="scroll-mt-20 py-14 sm:py-16">
            <div
              className="rounded-3xl border p-8 sm:p-10"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <p className="font-mono-label text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                Say Hello
              </p>
              <h2 className="font-serif-display mt-2 text-2xl font-semibold sm:text-3xl">
                Kết nối cùng mình
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-[15px]" style={{ color: 'var(--text-muted)' }}>
                Luôn sẵn sàng trò chuyện về AI, dữ liệu, học hỏi kinh nghiệm hoặc hợp tác trong các dự án mới.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
                      Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy email
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-5 text-sm">
                {profile.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:opacity-80"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer
          className="border-t py-6 text-center text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <p className="font-mono-label">
              Built with calm vibes · {profile.name} · {new Date().getFullYear()}
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
