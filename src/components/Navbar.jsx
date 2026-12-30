import { Sun, Moon } from 'lucide-react'

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ brand, theme, onToggleTheme }) {
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: theme === 'night' ? 'rgba(23, 19, 28, 0.78)' : 'rgba(246, 239, 228, 0.82)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="font-mono-label flex items-center gap-2 text-sm font-medium tracking-tight transition-opacity hover:opacity-80"
          style={{ color: 'var(--text)' }}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          {brand}
        </a>

        <nav className="hidden items-center gap-6 sm:flex" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm transition-colors hover:opacity-100"
              style={{ color: 'var(--text-muted)' }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'night' ? 'Chuyển sang Cozy Day' : 'Chuyển sang Night Room'}
          title={theme === 'night' ? 'Chuyển sang Cozy Day' : 'Chuyển sang Night Room'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          {theme === 'night' ? (
            <Sun className="h-4 w-4" style={{ color: 'var(--accent)' }} />
          ) : (
            <Moon className="h-4 w-4" style={{ color: 'var(--accent)' }} />
          )}
        </button>
      </div>
    </header>
  )
}
