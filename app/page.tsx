import Link from 'next/link'

export default function Landing() {
  return (
    <div className="relative flex flex-col justify-between h-screen overflow-hidden px-14 py-11 pb-13">
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute -top-[10%] -right-[5%] w-[55vw] h-[110vh]"
        style={{
          background: 'radial-gradient(ellipse at 70% 40%, rgba(201,169,110,0.06) 0%, transparent 65%)',
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 flex justify-between items-center">
        <div
          className="text-[20px] tracking-[0.22em] uppercase"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}
        >
          Voie
        </div>
        <div className="flex gap-7">
          {['Journal', 'About', 'Sign in'].map((link) => (
            <span
              key={link}
              className="text-[12px] tracking-[0.08em] uppercase cursor-pointer transition-colors duration-200 hover:text-[var(--text)]"
              style={{ color: 'var(--muted)' }}
            >
              {link}
            </span>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-[680px]">
        <div
          className="text-[11px] tracking-[0.2em] uppercase mb-[30px] flex items-center gap-3.5"
          style={{ color: 'var(--gold)' }}
        >
          <span className="block w-7 h-px" style={{ background: 'var(--gold)' }} />
          Concierge travel, built on AI
        </div>

        <h1
          className="text-[clamp(50px,5.5vw,82px)] font-normal leading-[1.05] mb-7"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Travel shaped
          <br />
          around <em className="not-italic" style={{ color: 'var(--gold)', fontStyle: 'italic' }}>who you are.</em>
        </h1>

        <p
          className="text-[15px] font-light leading-[1.75] max-w-[480px] mb-13"
          style={{ color: 'var(--muted)' }}
        >
          No search bars. No 400 results. Just a real conversation with someone who knows where to send you — and books it directly.
        </p>

        <Link
          href="/chat"
          className="inline-flex items-center gap-3 px-[34px] py-[18px] text-[14px] font-medium tracking-[0.04em] cursor-pointer transition-all duration-[220ms] self-start no-underline hover:translate-x-1"
          style={{
            background: 'var(--gold)',
            color: '#0c0b09',
            fontFamily: 'var(--font-body)',
          }}
        >
          Start planning →
        </Link>
      </div>

      {/* Stats */}
      <div className="relative z-10 flex gap-10">
        {[
          { num: '34', label: 'countries' },
          { num: '200+', label: 'direct partners' },
          { num: '0', label: 'OTA fees' },
        ].map((stat) => (
          <div key={stat.label}>
            <span
              className="text-[30px] font-normal block mb-[3px]"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
            >
              {stat.num}
            </span>
            <span className="text-[11px] tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
