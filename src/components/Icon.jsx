import { Boxes, Box, Globe, Smartphone, Cloud, Sparkles, Cpu, ShieldCheck, Compass, Plus, GraduationCap, HeartHandshake, MessagesSquare, Pill, Landmark } from 'lucide-react'

const icons = { Boxes, Box, Globe, Smartphone, Cloud, Sparkles, Cpu, ShieldCheck, Compass, Plus, GraduationCap, HeartHandshake, MessagesSquare, Pill, Landmark }

export default function Icon({ name, size = 24, strokeWidth = 1.8 }) {
  const C = icons[name] || Plus
  return <C size={size} strokeWidth={strokeWidth} aria-hidden="true" />
}
