export type Category =
  'Campus news' | 'Memes & jokes' | 'Confessions' | 'Ask campus' | 'Lost & found' | 'Hangouts'
export type Spot = 'Cafeteria' | 'Library' | 'Seminar Hall' | 'Ground' | 'Hostel/Quad'
export type Trust = 'Official / Verified' | 'Community' | 'Unconfirmed'
export type View = 'pulse' | 'radar' | 'play'
export type Recency = 'Now' | 'Trending' | 'Today' | 'Yesterday'
export type Account = {
  id: string
  name: string
  initials: string
  role: string
  email: string
  avatar: string
  official: boolean
  baseXP: number
}
export type Reply = {
  id: string
  author: string
  initials: string
  avatar: string
  text: string
  createdAt: string
}
export type Post = {
  id: string
  authorId: string
  author: string
  initials: string
  avatar: string
  role: string
  category: Category
  trust: Trust
  spot: Spot
  text: string
  createdAt: string
  likes: number
  likedBy: string[]
  savedBy: string[]
  joinedBy: string[]
  replies: Reply[]
  anonymous?: boolean
  visual?: 'meme' | 'event'
  event?: string
}
export type ChallengeEntry = {
  id: string
  authorId: string
  author: string
  text: string
  votes: number
  votedBy: string[]
}
export type QuizProgress = { answers: number[]; complete: boolean; score: number }
export type AppState = {
  version: number
  accountId: string
  posts: Post[]
  xp: Record<string, number>
  rewarded: string[]
  quizzes: Record<string, QuizProgress>
  entries: ChallengeEntry[]
  notificationsRead: boolean
}
