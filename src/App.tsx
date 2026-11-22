import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Bookmark,
  ChevronDown,
  Coffee,
  GraduationCap,
  Heart,
  HelpCircle,
  LockKeyhole,
  MapPin,
  Newspaper,
  Plus,
  Radio,
  RotateCcw,
  Search,
  ShieldCheck,
  Smile,
  Sparkles,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { accounts, categories, COLLEGE, demoNotifications } from './seedData'
import { CampusProvider, useCampus } from './state'
import type { Category, Post, Recency, Spot, Trust, View } from './types'
import Composer from './components/Composer'
import PostCard from './components/PostCard'
import { RadarPanel, RadarView } from './components/Radar'
import PlayView, { Leaderboard, QuizPreview } from './components/Play'
import { Avatar, CollegeSeal, Modal } from './components/UI'

const categoryIcons = {
  'Campus news': Newspaper,
  'Memes & jokes': Smile,
  Confessions: Heart,
  'Ask campus': HelpCircle,
  'Lost & found': Search,
  Hangouts: Coffee,
}
const navItems: { id: View; label: string; icon: typeof Radio; sub?: string }[] = [
  { id: 'pulse', label: 'The pulse', icon: Radio },
  { id: 'radar', label: 'Campus radar', icon: MapPin },
  { id: 'play', label: 'Play & earn', icon: Zap },
]

function Hero({ onPost }: { onPost: () => void }) {
  return (
    <section className="feed-hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="white-live-dot" /> THE MOMENTS BETWEEN CLASSES
        </div>
        <h2>
          Your people.
          <br />
          Your campus.
          <br />
          <span>Your kind of chaos.</span>
        </h2>
        <p>A little news. A little nonsense. A lot of belonging.</p>
        <button onClick={onPost}>
          Put your pulse out there <ArrowUpRight size={16} />
        </button>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-orbit orbit-three" />
        <span className="hero-star star-one">✳</span>
        <span className="hero-star star-two">✦</span>
        <div className="smiley-sticker">
          <svg viewBox="0 0 130 130">
            <circle cx="65" cy="65" r="55" fill="#ffe9a6" stroke="#272b25" strokeWidth="2" />
            <ellipse cx="46" cy="51" rx="5" ry="10" fill="#272b25" />
            <ellipse cx="83" cy="51" rx="5" ry="10" fill="#272b25" />
            <path
              d="M35 76q30 35 59 0"
              fill="none"
              stroke="#272b25"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M19 23L8 11M113 20l10-13"
              stroke="#fff4d7"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span>GOOD VIBES LIVE HERE</span>
        </div>
        <div className="campus-sticker">
          <Radio size={20} />
          <span>
            100% CAMPUS.
            <br />
            0% FOMO.
          </span>
        </div>
        <svg className="hero-squiggle" viewBox="0 0 150 70">
          <path
            d="M5 52C30 2 50 70 74 30S113 7 140 35M128 29l14 9-2-15"
            stroke="#ffd0b6"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  )
}
function VerificationModal({ onClose, onReset }: { onClose: () => void; onReset: () => void }) {
  const { account, dispatch, notify } = useCampus()
  return (
    <Modal
      title="Your campus. Your verified identity."
      eyebrow="DEMO COLLEGE VERIFICATION"
      onClose={onClose}
      wide
    >
      <p className="modal-intro">
        A private space for Northwood people. Pick a demo account to explore student and club-lead
        permissions — one click, you’re in.
      </p>
      <div className="account-options">
        {accounts.map((a) => (
          <button
            className={`account-option ${account.id === a.id ? 'active' : ''}`}
            key={a.id}
            onClick={() => {
              dispatch({ type: 'switch', id: a.id })
              notify(
                `You’re now ${a.name.split(' ')[0]}. ${a.official ? 'Official posting is unlocked.' : 'Student mode is ready.'}`,
              )
              onClose()
            }}
          >
            <div className="account-option-top">
              <Avatar initials={a.initials} color={a.avatar} />
              <span className="account-select-dot">{account.id === a.id && '✓'}</span>
            </div>
            <h3>{a.name}</h3>
            <p>{a.role}</p>
            <span className={`permission-pill ${a.official ? 'lead' : ''}`}>
              {a.official ? <BadgeCheck size={13} /> : <GraduationCap size={13} />}
              {a.official ? 'Verified club lead' : 'Verified student'}
            </span>
            <div className="account-verification">
              <span>
                <ShieldCheck size={13} />
                {a.email}
              </span>
              <span>
                <ShieldCheck size={13} />
                College ID verified · simulation
              </span>
            </div>
            <div className="account-permission">
              {a.official
                ? 'Publish Official / Verified pulses, join, comment & play.'
                : 'Post community pulses, join, comment & play.'}
            </div>
            <span className="account-use">
              {account.id === a.id ? 'Current demo account' : `Continue as ${a.name.split(' ')[0]}`}
              <ArrowRight size={15} />
            </span>
          </button>
        ))}
      </div>
      <div className="verification-note">
        <LockKeyhole size={19} />
        <p>
          <strong>A demo of a safer campus space.</strong> Verification is simulated locally; no
          email or college ID is collected. Confessions use a public pseudonym and retain the demo
          account link behind the scenes. This demo does not provide real authentication or
          server-enforced privacy.
        </p>
      </div>
      <div className="modal-actions verification-actions">
        <button className="secondary-button" onClick={onReset}>
          Reset demo data <RotateCcw size={14} />
        </button>
        <button className="primary-button" onClick={onClose}>
          Keep exploring <ArrowRight size={14} />
        </button>
      </div>
    </Modal>
  )
}
function CampusApp() {
  const { state, account, dispatch, notify, storageAvailable } = useCampus()
  const [view, setView] = useState<View>('pulse')
  const [recency, setRecency] = useState<Recency>('Now')
  const [category, setCategory] = useState<Category | 'All categories'>('All categories')
  const [trust, setTrust] = useState<Trust | 'All sources'>('All sources')
  const [spot, setSpot] = useState<Spot | 'All Spots'>('All Spots')
  const [search, setSearch] = useState('')
  const [savedOnly, setSavedOnly] = useState(false)
  const [modal, setModal] = useState<'composer' | 'verification' | 'reset' | 'guidelines' | null>(
    null,
  )
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const notificationRef = useRef<HTMLDivElement>(null)
  const onClose = useCallback(() => setModal(null), [])
  const clearFilters = () => {
    setCategory('All categories')
    setTrust('All sources')
    setSpot('All Spots')
    setSearch('')
    setSavedOnly(false)
    setRecency('Now')
  }
  const navigate = (next: View) => {
    setView(next)
    clearFilters()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const exploreSpot = (selected: Spot) => {
    setView('radar')
    setSpot(selected)
    setCategory('All categories')
    setTrust('All sources')
    setSearch('')
    setSavedOnly(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((event.target as HTMLElement)?.tagName)
      ) {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape') setNotificationsOpen(false)
    }
    document.addEventListener('keydown', keydown)
    return () => document.removeEventListener('keydown', keydown)
  }, [])
  useEffect(() => {
    if (!notificationsOpen) return
    const click = (event: MouseEvent) => {
      if (!notificationRef.current?.contains(event.target as Node)) setNotificationsOpen(false)
    }
    document.addEventListener('mousedown', click)
    return () => document.removeEventListener('mousedown', click)
  }, [notificationsOpen])
  const currentDay = new Date().toDateString()
  const yesterdayDate = new Date()
  yesterdayDate.setDate(yesterdayDate.getDate() - 1)
  const yesterdayPosts = state.posts.filter(
    (p) => new Date(p.createdAt).toDateString() === yesterdayDate.toDateString(),
  )
  const todayPosts = state.posts.filter((p) => new Date(p.createdAt).toDateString() === currentDay)
  const matches = (post: Post) =>
    (category === 'All categories' || post.category === category) &&
    (trust === 'All sources' || post.trust === trust) &&
    (spot === 'All Spots' || post.spot === spot) &&
    (!savedOnly || post.savedBy.includes(account.id)) &&
    (!search.trim() ||
      `${post.text} ${post.author} ${post.spot} ${post.category} ${post.replies.map((r) => r.text).join(' ')}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()))
  const visiblePosts = state.posts
    .filter((post) => {
      if (!matches(post)) return false
      if (view === 'radar' || savedOnly) return true
      if (recency === 'Yesterday')
        return new Date(post.createdAt).toDateString() === yesterdayDate.toDateString()
      if (recency === 'Trending')
        return Date.now() - new Date(post.createdAt).getTime() <= 48 * 3600_000
      if (recency === 'Now')
        return (
          new Date(post.createdAt).toDateString() === currentDay &&
          Date.now() - new Date(post.createdAt).getTime() <= 4 * 3600_000
        )
      return new Date(post.createdAt).toDateString() === currentDay
    })
    .sort((a, b) =>
      recency === 'Trending' && view === 'pulse'
        ? b.likes +
          b.likedBy.length +
          b.replies.length * 3 -
          (a.likes + a.likedBy.length + a.replies.length * 3)
        : Date.parse(b.createdAt) - Date.parse(a.createdAt),
    )
  const xp = account.baseXP + (state.xp[account.id] || 0)
  const postList = (
    <div className="post-list">
      {visiblePosts.length ? (
        visiblePosts.map((post) => <PostCard key={post.id} post={post} onSpot={exploreSpot} />)
      ) : (
        <div className="empty-state">
          <span className="empty-icon">
            <Search size={28} />
          </span>
          <h3>{savedOnly ? 'Keep the good stuff close.' : 'A quiet corner of campus.'}</h3>
          <p>
            {savedOnly
              ? 'Tap the bookmark on a pulse to find it here later.'
              : 'No pulses match these filters. Try another spot, source, or search.'}
          </p>
          <button
            className="secondary-button"
            onClick={() => {
              clearFilters()
              setView('pulse')
            }}
          >
            Back to the whole pulse <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  )
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a
          className="brand"
          href="#"
          onClick={(event) => {
            event.preventDefault()
            navigate('pulse')
          }}
          aria-label="Campus Pulse home"
        >
          <span className="brand-icon">
            <svg viewBox="0 0 36 36" fill="none">
              <path
                d="M3 19h8l4-10 5 20 4-10h9"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>
            campus
            <span>
              pulse<span className="brand-period">.</span>
            </span>
          </span>
        </a>
        <div className="college-card">
          <span className="college-emblem">
            <GraduationCap size={19} />
          </span>
          <div>
            <strong>{COLLEGE}</strong>
            <span>Your campus community</span>
          </div>
          <ShieldCheck size={14} />
        </div>
        <div className="nav-label">YOUR DAILY DOSE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              className={view === item.id && !savedOnly ? 'active' : ''}
              key={item.id}
              aria-label={item.label}
              onClick={() => navigate(item.id)}
              aria-current={view === item.id && !savedOnly ? 'page' : undefined}
            >
              <item.icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
              {item.id === 'pulse' && <span className="nav-live-dot" />}
              {item.id === 'play' && <span className="nav-new">NEW</span>}
            </button>
          ))}
          <button
            className={savedOnly ? 'active' : ''}
            aria-label="Saved pulses"
            onClick={() => {
              navigate('pulse')
              setSavedOnly(true)
            }}
            aria-current={savedOnly ? 'page' : undefined}
          >
            <Bookmark size={18} />
            <span>Saved pulses</span>
            {state.posts.some((p) => p.savedBy.includes(account.id)) && (
              <span className="saved-count">
                {state.posts.filter((p) => p.savedBy.includes(account.id)).length}
              </span>
            )}
          </button>
        </nav>
        <div className="sidebar-rule" />
        <div className="nav-label">FIND YOUR VIBE</div>
        <nav className="category-nav" aria-label="Feed categories">
          {categories.map((c) => {
            const Icon = categoryIcons[c]
            return (
              <button
                key={c}
                className={category === c ? 'selected' : ''}
                onClick={() => {
                  setView('pulse')
                  setCategory(category === c ? 'All categories' : c)
                  setSavedOnly(false)
                  setSpot('All Spots')
                  setSearch('')
                  setRecency('Trending')
                }}
              >
                <Icon size={16} />
                <span>{c}</span>
              </button>
            )
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="community-note">
            <span className="community-note-icon">
              <Users size={21} />
            </span>
            <strong>
              Big campus.
              <br />
              Small-world feeling.
            </strong>
            <p>
              Only your college.
              <br />
              Always your people.
            </p>
            <button onClick={() => setModal('guidelines')}>
              Our community promise <ArrowUpRight size={13} />
            </button>
          </div>
          <button className="reset-button" onClick={() => setModal('reset')}>
            <RotateCcw size={14} /> Reset demo data
          </button>
          <div className="sidebar-footer">
            <span className="small-live-dot" /> MADE FOR CAMPUS LIFE
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-breadcrumb">
            <span className="mobile-brand">
              <Radio size={21} /> campus pulse<span>.</span>
            </span>
            <span className="desktop-breadcrumb">
              Your campus <span>/</span>
              <strong>
                {view === 'pulse'
                  ? savedOnly
                    ? 'Saved pulses'
                    : 'The pulse'
                  : view === 'radar'
                    ? 'Campus radar'
                    : 'Play & earn'}
              </strong>
            </span>
          </div>
          <div className="topbar-search">
            <Search size={16} />
            <input
              ref={searchRef}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setRecency(e.target.value ? 'Trending' : 'Now')
                setView('pulse')
                setSavedOnly(false)
                setSpot('All Spots')
              }}
              placeholder="Search your campus…"
              aria-label="Search your campus"
            />
            {search ? (
              <button
                className="search-clear"
                aria-label="Clear search"
                onClick={() => setSearch('')}
              >
                <X size={14} />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </div>
          <div className="header-actions">
            <div className="notification-wrapper" ref={notificationRef}>
              <button
                className="icon-button notification-bell"
                aria-label="Campus notifications"
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell size={19} />
                {!state.notificationsRead && <i />}
              </button>
              {notificationsOpen && (
                <div className="notifications-popover">
                  <div>
                    <h3>Your campus heads-up</h3>
                    <button
                      onClick={() => {
                        dispatch({ type: 'read' })
                        notify('You’re all caught up!')
                      }}
                    >
                      {state.notificationsRead ? 'All caught up ✓' : 'Mark all read'}
                    </button>
                  </div>
                  {demoNotifications.map((item) => (
                    <article key={item.title}>
                      <span className={`spot-icon ${item.color}`}>
                        <Sparkles size={15} />
                      </span>
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.text}</p>
                        <small>{item.time}</small>
                      </div>
                    </article>
                  ))}
                  <p className="notification-demo">Seeded updates for the Campus Pulse demo</p>
                </div>
              )}
            </div>
            <span className="header-divider" />
            <button
              className="account-button"
              onClick={() => setModal('verification')}
              aria-label="Switch demo account"
            >
              <Avatar initials={account.initials} color={account.avatar} small />
              <span>
                {account.name.split(' ')[0]}
                <small>{account.official ? 'Club lead' : 'Student'}</small>
              </span>
              <ChevronDown size={13} />
            </button>
          </div>
        </header>
        <div className="verification-bar">
          <span className="demo-label">DEMO SPACE</span>
          <span className="verification-bar-copy">
            <ShieldCheck size={14} />
            <span>College verified. Community connected.</span>
          </span>
          <button onClick={() => setModal('verification')}>
            <span>Try {account.official ? 'student' : 'club lead'} mode</span>
            <ArrowRight size={14} />
          </button>
        </div>
        {!storageAvailable && (
          <div className="storage-warning" role="alert">
            Your browser blocked local storage. The app still works, but changes won’t survive a
            reload.
          </div>
        )}
        <main className="main-content" id="main-content">
          {view === 'play' ? (
            <PlayView />
          ) : view === 'radar' ? (
            <RadarView selected={spot} onSelect={setSpot}>
              {postList}
            </RadarView>
          ) : (
            <>
              <div className="feed-page-heading">
                <div>
                  <div className="eyebrow page-eyebrow">
                    <span className="small-live-dot" /> NORTHWOOD, IN THE MOMENT
                  </div>
                  <h1>
                    The campus is talking<span className="coral-text">.</span>
                  </h1>
                  <p>Here’s what’s happening between the lectures.</p>
                </div>
                <div className="today-date">
                  <span>
                    {new Intl.DateTimeFormat('en-IN', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                      timeZone: 'Asia/Kolkata',
                    })
                      .format(new Date())
                      .toUpperCase()}
                  </span>
                  <CollegeSeal />
                </div>
              </div>
              <div className="feed-layout">
                <div className="feed-main">
                  {!savedOnly && !search && <Hero onPost={() => setModal('composer')} />}
                  <button className="inline-composer" onClick={() => setModal('composer')}>
                    <Avatar initials={account.initials} color={account.avatar} />
                    <span>What’s your campus pulse, {account.name.split(' ')[0]}?</span>
                    <span className="composer-plus">
                      <Plus size={20} />
                    </span>
                  </button>
                  <div className="feed-toolbar">
                    <div className="recency-tabs" role="group" aria-label="Time and vibe filters">
                      {(['Now', 'Trending', 'Today', 'Yesterday'] as Recency[]).map((filter) => (
                        <button
                          key={filter}
                          className={recency === filter ? 'active' : ''}
                          aria-pressed={recency === filter}
                          onClick={() => {
                            setRecency(filter)
                            setSavedOnly(false)
                          }}
                        >
                          {filter === 'Now' ? (
                            <span className="small-live-dot" />
                          ) : filter === 'Trending' ? (
                            <TrendingUp size={14} />
                          ) : null}
                          {filter}
                        </button>
                      ))}
                    </div>
                    <span className="feed-count">{visiblePosts.length} pulses</span>
                  </div>
                  <div className="feed-filters">
                    <div className="filter-select">
                      <span>
                        <Smile size={14} />
                      </span>
                      <select
                        value={category}
                        aria-label="Filter by category"
                        onChange={(e) => setCategory(e.target.value as Category | 'All categories')}
                      >
                        <option>All categories</option>
                        {categories.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <ChevronDown size={12} />
                    </div>
                    <div className="filter-select">
                      <span>
                        <ShieldCheck size={14} />
                      </span>
                      <select
                        value={trust}
                        aria-label="Filter by trust source"
                        onChange={(e) => setTrust(e.target.value as Trust | 'All sources')}
                      >
                        <option>All sources</option>
                        <option>Official / Verified</option>
                        <option>Community</option>
                        <option>Unconfirmed</option>
                      </select>
                      <ChevronDown size={12} />
                    </div>
                    {(category !== 'All categories' ||
                      trust !== 'All sources' ||
                      search ||
                      savedOnly) && (
                      <button className="clear-filters" onClick={clearFilters}>
                        Clear <X size={12} />
                      </button>
                    )}
                    <span className="feed-sort-label">
                      {savedOnly
                        ? 'Your saved collection'
                        : search
                          ? 'Matching campus conversations'
                          : recency === 'Trending'
                            ? 'Most talked about'
                            : 'Freshest first'}
                    </span>
                  </div>
                  {savedOnly && (
                    <div className="saved-banner">
                      <Bookmark size={18} />
                      <div>
                        <strong>Your saved pulses</strong>
                        <span>Good finds, kept close.</span>
                      </div>
                    </div>
                  )}
                  {!savedOnly && !search && yesterdayPosts.length > 0 && (
                    <button
                      className={`recap-card ${recency === 'Yesterday' ? 'recap-active' : ''}`}
                      onClick={() => setRecency(recency === 'Yesterday' ? 'Now' : 'Yesterday')}
                    >
                      <span className="recap-icon">✦</span>
                      <div>
                        <strong>
                          {recency === 'Yesterday'
                            ? 'Yesterday’s campus recap'
                            : 'Yesterday, in 30 seconds.'}
                        </strong>
                        <p>
                          {yesterdayPosts.length} conversations.{' '}
                          {yesterdayPosts.reduce((sum, p) => sum + p.likes + p.likedBy.length, 0)}{' '}
                          good vibes. One sunset to remember.
                        </p>
                      </div>
                      <ArrowUpRight size={17} />
                    </button>
                  )}
                  {postList}
                  <div className="feed-end">
                    <span className="end-pulse">
                      <Radio size={20} />
                    </span>
                    <strong>You’re right where you belong.</strong>
                    <p>
                      {visiblePosts.length > 0
                        ? 'All caught up with this corner of campus.'
                        : 'The next conversation could start with you.'}
                    </p>
                    <button onClick={() => setModal('composer')}>
                      Start a conversation <Plus size={13} />
                    </button>
                  </div>
                </div>
                <aside className="right-rail">
                  <RadarPanel onSpot={exploreSpot} onExplore={() => navigate('radar')} />
                  <QuizPreview onPlay={() => navigate('play')} />
                  <Leaderboard compact onExplore={() => navigate('play')} />
                  <div className="rail-footer">
                    <ShieldCheck size={13} />
                    <p>
                      A private space for your college.
                      <br />
                      <span>A little safer. A lot more human.</span>
                    </p>
                  </div>
                </aside>
              </div>
            </>
          )}
        </main>
      </div>
      <button
        className="floating-post-button"
        onClick={() => setModal('composer')}
        aria-label="New pulse"
      >
        <Plus size={21} />
        <span>New pulse</span>
      </button>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={view === item.id && !savedOnly ? 'active' : ''}
            onClick={() => navigate(item.id)}
          >
            <item.icon size={20} />
            <span>{item.id === 'pulse' ? 'Pulse' : item.id === 'radar' ? 'Radar' : 'Play'}</span>
          </button>
        ))}
        <button
          className={savedOnly ? 'active' : ''}
          onClick={() => {
            navigate('pulse')
            setSavedOnly(true)
          }}
        >
          <Bookmark size={20} />
          <span>Saved</span>
        </button>
        <button onClick={() => setModal('composer')}>
          <Plus size={20} />
          <span>Post</span>
        </button>
      </nav>
      {modal === 'composer' && (
        <Composer
          onClose={onClose}
          onPosted={() => {
            setModal(null)
            navigate('pulse')
          }}
        />
      )}
      {modal === 'verification' && (
        <VerificationModal onClose={onClose} onReset={() => setModal('reset')} />
      )}
      {modal === 'reset' && (
        <Modal title="A fresh start for your campus." eyebrow="RESET DEMO DATA" onClose={onClose}>
          <p className="modal-intro">
            This restores the 12 seeded posts and resets both demo accounts’ likes, bookmarks,
            replies, hangout joins, quiz progress, challenge entries, and earned XP.
          </p>
          <div className="reset-summary">
            <RotateCcw size={22} />
            <span>
              Everything is stored in this browser. Resetting only affects this local demo.
            </span>
          </div>
          <div className="modal-actions">
            <button className="secondary-button" onClick={onClose}>
              Keep exploring
            </button>
            <button
              className="primary-button"
              onClick={() => {
                dispatch({ type: 'reset' })
                setModal(null)
                navigate('pulse')
                notify('Fresh campus, fresh energy. Demo data restored.')
              }}
            >
              Reset demo data <RotateCcw size={15} />
            </button>
          </div>
        </Modal>
      )}
      {modal === 'guidelines' && (
        <Modal title="Good people. A good place." eyebrow="OUR COMMUNITY PROMISE" onClose={onClose}>
          <p className="modal-intro">
            Campus Pulse is for the everyday moments that make a college feel like a community.
          </p>
          <div className="promise-list">
            <div>
              <Heart size={20} />
              <span>
                <strong>Keep it kind.</strong>Be curious, disagree respectfully, and make room for
                everyone.
              </span>
            </div>
            <div>
              <ShieldCheck size={20} />
              <span>
                <strong>Know your source.</strong>Official labels come from verified club leads.
                Rumours belong under Unconfirmed.
              </span>
            </div>
            <div>
              <LockKeyhole size={20} />
              <span>
                <strong>Private doesn’t mean unaccountable.</strong>Confessions hide your name from
                peers and remain linked to your verified college account.
              </span>
            </div>
            <div>
              <Sparkles size={20} />
              <span>
                <strong>Make campus a little better.</strong>A helpful answer or a friendly invite
                goes a long way.
              </span>
            </div>
          </div>
          <div className="modal-actions">
            <button className="secondary-button" onClick={() => setModal('reset')}>
              Reset demo data <RotateCcw size={14} />
            </button>
            <button className="primary-button" onClick={onClose}>
              That’s my kind of campus <Heart size={15} />
            </button>
          </div>
        </Modal>
      )}
      <span className="sr-only" aria-live="polite">
        Active account: {account.name}. {xp} XP. {todayPosts.length} pulses today.
      </span>
    </div>
  )
}
export default function App() {
  return (
    <CampusProvider>
      <CampusApp />
    </CampusProvider>
  )
}
