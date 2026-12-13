// The Tadhkira "Memo T" logo: a folded note with a T, plus the wordmark
// whose i-dot is a blinking cursor.
export function Mark({ size = 32, title }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d="M18 6 H64 L88 30 V88 a6 6 0 0 1 -6 6 H18 a6 6 0 0 1 -6 -6 V12 a6 6 0 0 1 6 -6 Z" fill="var(--page)" />
      <path d="M64 6 V24 a6 6 0 0 0 6 6 H88 Z" fill="var(--accent)" />
      <path d="M28 42 H72 V54 H56 V82 H44 V54 H28 Z" fill="var(--accent-mark, var(--bg))" />
    </svg>
  )
}

export function Wordmark({ size = 26 }) {
  return (
    <span className="logo__word" style={{ fontSize: size }}>
      tadhk<span className="logo__i">ı<span className="logo__dot" /></span>ra
    </span>
  )
}

export default function Logo({ size = 26 }) {
  return (
    <span className="logo" aria-label="Tadhkira">
      <Mark size={size * 1.25} />
      <Wordmark size={size} />
    </span>
  )
}
