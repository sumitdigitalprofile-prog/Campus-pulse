import { useState } from 'react'
import { ArrowUpRight, LockKeyhole, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { categories, spots } from '../seedData'
import { useCampus } from '../state'
import type { Category, Spot, Trust } from '../types'
import { Avatar, Modal } from './UI'

export default function Composer({
  onClose,
  onPosted,
}: {
  onClose: () => void
  onPosted: () => void
}) {
  const { account, dispatch, notify } = useCampus()
  const [text, setText] = useState('')
  const [category, setCategory] = useState<Category>('Campus news')
  const [spot, setSpot] = useState<Spot>('Cafeteria')
  const [trust, setTrust] = useState<Trust>('Community')
  const [anonymous, setAnonymous] = useState(false)
  const isAnonymous = category === 'Confessions' && anonymous
  return (
    <Modal title="Add to the campus conversation." eyebrow="NEW PULSE" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!text.trim()) return
          dispatch({ type: 'post', text, category, spot, trust, anonymous: isAnonymous })
          notify('Your pulse is live! +20 XP earned.')
          onPosted()
        }}
      >
        <div className="composer-author">
          <Avatar
            initials={isAnonymous ? '✦' : account.initials}
            color={isAnonymous ? 'pink' : account.avatar}
          />
          <div>
            <strong>
              {isAnonymous
                ? account.id === 'aarav'
                  ? 'Midnight Maple'
                  : 'Wandering Willow'
                : account.name}
            </strong>
            <span>
              <ShieldCheck size={12} /> Verified college account
            </span>
          </div>
        </div>
        <label className="sr-only" htmlFor="post-content">
          What’s happening on campus?
        </label>
        <textarea
          id="post-content"
          className="composer-textarea"
          placeholder="A little news, a big question, or a moment worth sharing…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2000}
          required
          rows={5}
        />
        <div className="character-count">{text.length}/2,000</div>
        <div className="form-grid">
          <label>
            Category
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as Category)
                if (e.target.value !== 'Confessions') setAnonymous(false)
              }}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            <span>
              <MapPin size={13} /> Campus spot
            </span>
            <select value={spot} onChange={(e) => setSpot(e.target.value as Spot)}>
              {spots.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="form-label">
          Source / trust label
          <select
            value={isAnonymous ? 'Community' : trust}
            disabled={isAnonymous}
            onChange={(e) => setTrust(e.target.value as Trust)}
          >
            <option>Community</option>
            <option>Unconfirmed</option>
            <option value="Official / Verified" disabled={!account.official}>
              Official / Verified{!account.official ? ' — club lead account required' : ''}
            </option>
          </select>
        </label>
        {!account.official && (
          <p className="field-note">
            <LockKeyhole size={13} /> Official posts are reserved for verified club leads. Switch to
            Riya to try it.
          </p>
        )}
        {category === 'Confessions' && (
          <div className="anonymous-option">
            <label className="switch-label">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
              />
              <span className="toggle-switch" />
              <strong>Use my campus pseudonym</strong>
            </label>
            <p>
              Your name stays private to peers. Your confession stays linked to your verified
              college account. Pseudonymous posts carry a Community label.
            </p>
          </div>
        )}
        <div className="composer-footer">
          <span>
            <Sparkles size={15} /> Make someone’s campus day.
          </span>
          <button className="primary-button" type="submit" disabled={!text.trim()}>
            Post pulse <ArrowUpRight size={17} />
          </button>
        </div>
      </form>
    </Modal>
  )
}
