export default function LofiWindow({ theme = 'night' }) {
  const isNight = theme === 'night'

  return (
    <div
      className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-3xl border p-4 sm:p-5 transition-colors duration-500"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Window header strip */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d9856c]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e8b86d]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8fb9a2]/80" />
        </div>
        <span
          className="font-mono-label text-[11px]"
          style={{ color: 'var(--text-muted)' }}
        >
          {isNight ? 'night-room.scene' : 'cozy-day.scene'}
        </span>
      </div>

      {/* Pure SVG Cozy Room Window */}
      <div
        className="relative overflow-hidden rounded-2xl border"
        style={{ borderColor: 'var(--border)' }}
      >
        <svg
          viewBox="0 0 360 250"
          className="block h-auto w-full"
          role="img"
          aria-label="Khung cửa sổ phòng lofi với tách cà phê nóng và đèn bàn ấm"
        >
          <defs>
            <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b152b" />
              <stop offset="65%" stopColor="#2f2442" />
              <stop offset="100%" stopColor="#4c334a" />
            </linearGradient>
            <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dfd3be" />
              <stop offset="65%" stopColor="#efe2cb" />
              <stop offset="100%" stopColor="#f5cfa7" />
            </linearGradient>
            <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={isNight ? '#f4c078' : '#e09b63'}
                stopOpacity={isNight ? '0.45' : '0.28'}
              />
              <stop offset="100%" stopColor="#f4c078" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sky backdrop */}
          <rect
            x="0"
            y="0"
            width="360"
            height="190"
            fill={isNight ? 'url(#skyNight)' : 'url(#skyDay)'}
          />

          {/* Stars / clouds */}
          {isNight ? (
            <g fill="#f8eedc">
              <circle cx="52" cy="34" r="1.5" className="star-a" />
              <circle cx="96" cy="54" r="1.2" className="star-b" />
              <circle cx="148" cy="28" r="1.6" className="star-c" />
              <circle cx="212" cy="46" r="1.1" className="star-a" />
              <circle cx="272" cy="30" r="1.4" className="star-b" />
              <circle cx="318" cy="64" r="1.3" className="star-c" />
              <circle cx="122" cy="82" r="1" className="star-b" />
              <circle cx="244" cy="78" r="1.2" className="star-a" />
            </g>
          ) : (
            <g fill="#fff8ec" opacity="0.72">
              <ellipse cx="90" cy="58" rx="34" ry="12" />
              <ellipse cx="110" cy="50" rx="20" ry="10" />
              <ellipse cx="274" cy="70" rx="38" ry="12" />
              <ellipse cx="258" cy="62" rx="18" ry="9" />
            </g>
          )}

          {/* Moon or warm sun */}
          {isNight ? (
            <g transform="translate(262, 52)">
              <circle r="24" fill="#f7e2b5" opacity="0.14" />
              <circle r="15" fill="#f7e2b5" />
              <circle cx="6" cy="-4" r="13" fill="#231a34" />
            </g>
          ) : (
            <g transform="translate(258, 56)">
              <circle r="30" fill="#e6a265" opacity="0.22" />
              <circle r="18" fill="#ebb06d" />
            </g>
          )}

          {/* Distant soft city / rooftops */}
          <path
            d="M0 190 L0 148 L36 148 L36 132 L72 132 L72 152 L112 152 L112 126 L154 126 L154 150 L204 150 L204 136 L248 136 L248 144 L296 144 L296 122 L332 122 L332 152 L360 152 L360 190 Z"
            fill={isNight ? '#21192e' : '#ccb9a0'}
          />
          {/* Tiny warm apartment windows */}
          <g fill={isNight ? '#e8a85c' : '#fff5e4'} opacity={isNight ? '0.68' : '0.65'}>
            <rect x="44" y="142" width="5" height="6" rx="1" />
            <rect x="55" y="142" width="5" height="6" rx="1" />
            <rect x="122" y="138" width="6" height="7" rx="1" />
            <rect x="136" y="152" width="5" height="6" rx="1" />
            <rect x="216" y="148" width="5" height="6" rx="1" />
            <rect x="306" y="136" width="6" height="7" rx="1" />
            <rect x="318" y="150" width="5" height="6" rx="1" />
          </g>

          {/* Subtle diagonal rain streaks inside window */}
          <g stroke={isNight ? '#d5cbe8' : '#7d6859'} strokeWidth="1" opacity="0.24">
            <line x1="60" y1="30" x2="52" y2="56" />
            <line x1="130" y1="62" x2="122" y2="88" />
            <line x1="196" y1="22" x2="188" y2="48" />
            <line x1="230" y1="90" x2="222" y2="116" />
            <line x1="302" y1="86" x2="294" y2="112" />
            <line x1="88" y1="106" x2="80" y2="130" />
          </g>

          {/* Window mullions */}
          <rect x="176" y="0" width="7" height="190" fill={isNight ? '#2a2135' : '#9c836c'} />
          <rect x="0" y="96" width="360" height="6" fill={isNight ? '#2a2135' : '#9c836c'} />

          {/* Desk / windowsill */}
          <rect
            x="0"
            y="186"
            width="360"
            height="64"
            fill={isNight ? '#2d2232' : '#c9b296'}
          />
          <rect
            x="0"
            y="186"
            width="360"
            height="6"
            fill={isNight ? '#46354d' : '#b39879'}
          />

          {/* Warm desk lamp glow */}
          <circle cx="88" cy="148" r="68" fill="url(#lampHalo)" />

          {/* Desk lamp */}
          <g transform="translate(46, 114)">
            <rect x="10" y="76" width="36" height="6" rx="3" fill={isNight ? '#4c3e59' : '#735a4a'} />
            <path
              d="M28 76 L28 40 L48 22"
              stroke={isNight ? '#6e5c7f' : '#8a6f5b'}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M34 26 L62 12 L74 34 L40 40 Z"
              fill={isNight ? '#e8a85c' : '#c1683a'}
            />
            <ellipse cx="56" cy="36" rx="14" ry="4" fill="#ffe7bd" opacity="0.92" />
          </g>

          {/* Stacked books */}
          <g transform="translate(154, 166)">
            <rect x="0" y="20" width="66" height="10" rx="2" fill={isNight ? '#6f5c7a' : '#8f7259'} />
            <rect x="4" y="10" width="58" height="10" rx="2" fill={isNight ? '#8fb3a2' : '#5f8775'} />
            <rect x="8" y="0" width="50" height="10" rx="2" fill={isNight ? '#d58a66' : '#c1683a'} />
          </g>

          {/* Steaming coffee mug */}
          <g transform="translate(248, 160)">
            {/* Steam lines */}
            <path
              d="M12 -2 C8 -10, 16 -14, 12 -22"
              stroke={isNight ? '#f4ede2' : '#7a6354'}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              className="steam-1"
            />
            <path
              d="M22 -4 C18 -12, 26 -16, 22 -24"
              stroke={isNight ? '#f4ede2' : '#7a6354'}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              className="steam-2"
            />
            <path
              d="M32 -2 C28 -10, 36 -14, 32 -22"
              stroke={isNight ? '#f4ede2' : '#7a6354'}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              className="steam-3"
            />
            {/* Handle */}
            <path
              d="M38 10 C48 10, 48 26, 38 26"
              stroke={isNight ? '#f0e5d3' : '#fffaf2'}
              strokeWidth="4"
              fill="none"
            />
            {/* Mug body */}
            <rect
              x="4"
              y="4"
              width="34"
              height="30"
              rx="6"
              fill={isNight ? '#f0e5d3' : '#fffaf2'}
            />
            <rect x="8" y="8" width="26" height="4" rx="2" fill="#5e3e2f" />
          </g>

          {/* Small cozy potted plant */}
          <g transform="translate(308, 152)">
            <path d="M8 24 L28 24 L25 44 L11 44 Z" fill={isNight ? '#b56e51' : '#b86844'} />
            <ellipse cx="18" cy="18" rx="9" ry="12" fill={isNight ? '#7fa692' : '#557d6a'} />
            <ellipse
              cx="11"
              cy="14"
              rx="6"
              ry="10"
              transform="rotate(-24 11 14)"
              fill={isNight ? '#98c1ac' : '#6b9481'}
            />
            <ellipse
              cx="26"
              cy="15"
              rx="5"
              ry="9"
              transform="rotate(26 26 15)"
              fill={isNight ? '#698f7c' : '#436958'}
            />
          </g>
        </svg>
      </div>

      {/* Caption row below window */}
      <div className="mt-3.5 flex items-center justify-between gap-2 text-xs">
        <span style={{ color: 'var(--text-muted)' }}>
          {isNight ? 'Đèn bàn ấm · mưa nhẹ ngoài hiên' : 'Nắng chiều ấm · cà phê trên bàn'}
        </span>
        <span
          className="font-mono-label inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px]"
          style={{
            backgroundColor: 'var(--accent-soft)',
            color: 'var(--accent)',
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: 'var(--accent)',
              opacity: 0.75,
            }}
          />
          {isNight ? 'night' : 'day'}
        </span>
      </div>
    </div>
  )
}
