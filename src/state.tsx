import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
  type Dispatch,
  type ReactNode,
} from 'react'
import { accounts, categories, createSeedData, spots } from './seedData'
import type { Account, AppState, Category, Spot, Trust } from './types'

export const STORAGE_KEY = 'campus-pulse-v1'
// LAN previews can use plain HTTP, where randomUUID is unavailable.
const newId = () =>
  globalThis.crypto?.randomUUID?.() ??
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
type Action =
  | { type: 'switch'; id: string }
  | { type: 'like' | 'save' | 'join'; id: string }
  | { type: 'comment'; id: string; text: string }
  | { type: 'post'; text: string; category: Category; spot: Spot; trust: Trust; anonymous: boolean }
  | { type: 'quiz'; answer: number; correct: boolean }
  | { type: 'challenge'; text: string }
  | { type: 'vote'; id: string }
  | { type: 'read' | 'reset' }

function reward(state: AppState, key: string, amount: number): AppState {
  const unique = `${state.accountId}:${key}`
  if (state.rewarded.includes(unique)) return state
  return {
    ...state,
    xp: { ...state.xp, [state.accountId]: (state.xp[state.accountId] || 0) + amount },
    rewarded: [...state.rewarded, unique],
  }
}
export function reducer(state: AppState, action: Action): AppState {
  const account = accounts.find((a) => a.id === state.accountId) || accounts[0]
  if (action.type === 'reset') return createSeedData()
  if (action.type === 'switch')
    return accounts.some((a) => a.id === action.id) ? { ...state, accountId: action.id } : state
  if (action.type === 'read') return { ...state, notificationsRead: true }
  if (action.type === 'like' || action.type === 'save' || action.type === 'join') {
    const post = state.posts.find((p) => p.id === action.id)
    if (!post || (action.type === 'join' && post.category !== 'Hangouts')) return state
    const field =
      action.type === 'like' ? 'likedBy' : action.type === 'save' ? 'savedBy' : 'joinedBy'
    const exists = post[field].includes(account.id)
    const updated = {
      ...post,
      [field]: exists
        ? post[field].filter((id) => id !== account.id)
        : [...post[field], account.id],
    }
    let next = { ...state, posts: state.posts.map((p) => (p.id === post.id ? updated : p)) }
    if (!exists && action.type !== 'save')
      next = reward(next, `${action.type}:${post.id}`, action.type === 'like' ? 2 : 5)
    return next
  }
  if (action.type === 'comment') {
    const content = action.text.trim().slice(0, 1000)
    if (!content || !state.posts.some((p) => p.id === action.id)) return state
    const id = newId()
    const next = {
      ...state,
      posts: state.posts.map((p) =>
        p.id === action.id
          ? {
              ...p,
              replies: [
                ...p.replies,
                {
                  id,
                  author: account.name,
                  initials: account.initials,
                  avatar: account.avatar,
                  text: content,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : p,
      ),
    }
    return reward(next, `comment:${id}`, 5)
  }
  if (action.type === 'post') {
    if (
      !action.text.trim() ||
      !categories.includes(action.category) ||
      !spots.includes(action.spot)
    )
      return state
    const id = newId()
    const anonymous = action.category === 'Confessions' && action.anonymous
    const trust = anonymous
      ? 'Community'
      : action.trust === 'Official / Verified' && !account.official
        ? 'Community'
        : action.trust
    const post = {
      id,
      authorId: account.id,
      author: anonymous
        ? account.id === 'aarav'
          ? 'Midnight Maple'
          : 'Wandering Willow'
        : account.name,
      initials: anonymous ? '✦' : account.initials,
      avatar: anonymous ? 'pink' : account.avatar,
      role: anonymous
        ? 'Verified campus member'
        : account.official
          ? 'Cultural Club Lead'
          : 'Computer Science · Year 2',
      category: action.category,
      spot: action.spot,
      trust,
      anonymous,
      text: action.text.trim().slice(0, 2000),
      createdAt: new Date().toISOString(),
      likes: 0,
      likedBy: [],
      savedBy: [],
      joinedBy: [],
      replies: [],
    }
    return reward({ ...state, posts: [post, ...state.posts] }, `post:${id}`, 20)
  }
  if (action.type === 'quiz') {
    const progress = state.quizzes[account.id] || { answers: [], score: 0, complete: false }
    if (progress.complete || action.answer < 0 || action.answer > 3) return state
    const answers = [...progress.answers, action.answer]
    const complete = answers.length === 3
    const next = {
      ...state,
      quizzes: {
        ...state.quizzes,
        [account.id]: { answers, complete, score: progress.score + (action.correct ? 1 : 0) },
      },
    }
    return complete ? reward(next, 'quiz-complete', 30) : next
  }
  if (action.type === 'challenge') {
    if (!action.text.trim() || state.entries.some((e) => e.authorId === account.id)) return state
    const id = newId()
    return reward(
      {
        ...state,
        entries: [
          ...state.entries,
          {
            id,
            authorId: account.id,
            author: account.name,
            text: action.text.trim().slice(0, 180),
            votes: 0,
            votedBy: [],
          },
        ],
      },
      'challenge-submit',
      30,
    )
  }
  if (action.type === 'vote') {
    const entry = state.entries.find((e) => e.id === action.id)
    if (!entry) return state
    const exists = entry.votedBy.includes(account.id)
    const next = {
      ...state,
      entries: state.entries.map((e) =>
        e.id === entry.id
          ? {
              ...e,
              votedBy: exists
                ? e.votedBy.filter((id) => id !== account.id)
                : [...e.votedBy, account.id],
            }
          : e,
      ),
    }
    return exists ? next : reward(next, `vote:${entry.id}`, 2)
  }
  return state
}
function readState(): AppState {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      const value = JSON.parse(data)
      if (
        value.version === 1 &&
        accounts.some((a) => a.id === value.accountId) &&
        Array.isArray(value.posts) &&
        value.posts.every(
          (p: AppState['posts'][number]) =>
            typeof p.id === 'string' &&
            typeof p.text === 'string' &&
            typeof p.author === 'string' &&
            categories.includes(p.category) &&
            spots.includes(p.spot) &&
            ['Official / Verified', 'Community', 'Unconfirmed'].includes(p.trust) &&
            Number.isFinite(Date.parse(p.createdAt)) &&
            Array.isArray(p.replies) &&
            p.replies.every((r) => typeof r.text === 'string' && typeof r.author === 'string') &&
            [p.likedBy, p.savedBy, p.joinedBy].every(Array.isArray),
        ) &&
        value.xp &&
        accounts.every((a) => typeof value.xp[a.id] === 'number') &&
        Array.isArray(value.rewarded) &&
        value.quizzes &&
        Object.values(value.quizzes).every(
          (q: unknown) =>
            typeof q === 'object' &&
            q !== null &&
            Array.isArray((q as { answers: unknown }).answers),
        ) &&
        Array.isArray(value.entries) &&
        value.entries.every(
          (e: AppState['entries'][number]) =>
            typeof e.text === 'string' && Array.isArray(e.votedBy),
        )
      )
        return value
    }
  } catch {
    /* A fresh seed recovers malformed or unavailable storage. */
  }
  return createSeedData()
}
type ContextValue = {
  state: AppState
  account: Account
  dispatch: Dispatch<Action>
  notify: (message: string) => void
  storageAvailable: boolean
}
const CampusContext = createContext<ContextValue | null>(null)
export function CampusProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, readState)
  const [toast, setToast] = useState('')
  const [storageAvailable, setStorageAvailable] = useState(true)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      setStorageAvailable(true)
    } catch {
      setStorageAvailable(false)
    }
  }, [state])
  useEffect(() => {
    if (toast) {
      const timer = window.setTimeout(() => setToast(''), 3600)
      return () => window.clearTimeout(timer)
    }
  }, [toast])
  const account = accounts.find((a) => a.id === state.accountId) || accounts[0]
  return (
    <CampusContext.Provider
      value={{ state, account, dispatch, notify: setToast, storageAvailable }}
    >
      {children}
      <div className={`toast ${toast ? 'visible' : ''}`} role="status" aria-live="polite">
        <span className="toast-check">✓</span>
        {toast}
      </div>
    </CampusContext.Provider>
  )
}
export function useCampus() {
  const value = useContext(CampusContext)
  if (!value) throw new Error('CampusProvider is required')
  return value
}
