import { useEffect, useRef, type ReactNode } from 'react'
import { BadgeCheck, ShieldCheck, TriangleAlert, Users, X } from 'lucide-react'
import type { Trust } from '../types'

export function Avatar({
  initials,
  color = 'peach',
  small = false,
}: {
  initials: string
  color?: string
  small?: boolean
}) {
  return (
    <span className={`avatar ${color} ${small ? 'small' : ''}`} aria-hidden="true">
      {initials}
    </span>
  )
}
export function TrustBadge({ trust }: { trust: Trust }) {
  const Icon =
    trust === 'Official / Verified' ? BadgeCheck : trust === 'Unconfirmed' ? TriangleAlert : Users
  return (
    <span
      className={`trust-badge ${trust === 'Official / Verified' ? 'verified' : trust === 'Unconfirmed' ? 'unconfirmed' : 'community'}`}
    >
      <Icon size={12} strokeWidth={2.2} />
      {trust}
    </span>
  )
}
export function Modal({
  title,
  eyebrow,
  children,
  onClose,
  wide = false,
}: {
  title: string
  eyebrow?: string
  children: ReactNode
  onClose: () => void
  wide?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.querySelector<HTMLElement>('button, input, textarea, select')?.focus()
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const nodes = Array.from(
          ref.current?.querySelectorAll<HTMLElement>(
            'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex="0"]',
          ) || [],
        )
        const first = nodes[0],
          last = nodes[nodes.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = originalOverflow
      document.removeEventListener('keydown', handler)
      previous?.focus()
    }
  }, [onClose])
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={`modal ${wide ? 'wide' : ''}`}
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-heading">
          <div>
            {eyebrow && <div className="eyebrow coral-text">{eyebrow}</div>}
            <h2 id="modal-title">{title}</h2>
          </div>
          <button className="icon-button" aria-label="Close dialog" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
export function CollegeSeal() {
  return (
    <span className="college-seal">
      <ShieldCheck size={15} /> College verified
    </span>
  )
}
export function relativeTime(date: string) {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 60000))
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`
  return `${Math.floor(minutes / 1440)}d ago`
}
