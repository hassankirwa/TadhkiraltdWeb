import { motion } from 'motion/react'

// Fades and lifts its children into view as they scroll on screen.
export default function Reveal({ children, delay = 0, y = 32, as = 'div', className, style, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </M>
  )
}

export function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head">
      <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
      <Reveal delay={0.08} as="h2">{title}</Reveal>
      {text && <Reveal delay={0.16} as="p">{text}</Reveal>}
    </div>
  )
}
