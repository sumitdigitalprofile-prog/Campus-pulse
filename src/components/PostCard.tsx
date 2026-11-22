import { useState } from 'react'
import {
  ArrowUp,
  BadgeCheck,
  Bookmark,
  Check,
  LockKeyhole,
  MapPin,
  MessageCircle,
  Send,
  Users,
  CalendarDays,
} from 'lucide-react'
import { useCampus } from '../state'
import type { Post, Spot } from '../types'
import { Avatar, relativeTime, TrustBadge } from './UI'

function EventVisual() {
  return (
    <div
      className="event-visual"
      aria-label="Open Mic: a little courage, a lot of applause. Today at 5:30 PM."
    >
      <div className="event-art-copy">
        <span>NORTHWOOD CULTURAL CLUB PRESENTS</span>
        <strong>
          YOUR VOICE.
          <br />
          OUR STAGE.
        </strong>
        <div>
          <span className="event-pill">OPEN MIC NIGHT</span>
          <span className="event-time">TODAY / 5:30 PM</span>
        </div>
      </div>
      <svg className="mic-art" viewBox="0 0 160 175" fill="none" aria-hidden="true">
        <path
          d="M13 20l11 8M134 12l-8 14M139 112l14 3M21 141l-10 11"
          stroke="#EEC5AE"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="79" cy="81" r="60" stroke="#e5b69b" strokeDasharray="3 6" />
        <g transform="rotate(17 82 90)">
          <rect
            x="62"
            y="31"
            width="40"
            height="70"
            rx="20"
            fill="#EFC29E"
            stroke="#282924"
            strokeWidth="3"
          />
          <path
            d="M65 53h34M64 64h35M64 75h35M64 86h35M75 34v57M88 34v57"
            stroke="#282924"
            strokeWidth="2"
          />
          <path
            d="M50 72v12a32 32 0 0064 0V72M82 116v29M65 145h34"
            stroke="#282924"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
        <path d="M118 42l4-9 4 9 9 4-9 4-4 9-4-9-9-4z" fill="#f26645" />
        <path d="M21 91l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill="#f26645" />
      </svg>
    </div>
  )
}
function MemeVisual() {
  return (
    <div className="meme-visual">
      <div className="meme-panel">
        <span>ME WALKING INTO THE LIBRARY</span>
        <svg viewBox="0 0 120 86" aria-hidden="true">
          <path
            d="M28 78l11-25M91 78L80 53"
            stroke="#657754"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="60" cy="41" r="30" fill="#d4dfbb" stroke="#657754" strokeWidth="2" />
          <circle cx="50" cy="35" r="2.5" fill="#34432a" />
          <circle cx="70" cy="35" r="2.5" fill="#34432a" />
          <path
            d="M46 46q14 17 28 0"
            fill="none"
            stroke="#34432a"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M26 17l4-7 4 7 7 4-7 4-4 7-4-7-7-4zM94 8l2-5 2 5 5 2-5 2-2 5-2-5-5-2z"
            fill="#809766"
          />
        </svg>
        <small>“time to lock in”</small>
      </div>
      <div className="meme-panel">
        <span>ME 5 MINUTES LATER</span>
        <svg viewBox="0 0 120 86" aria-hidden="true">
          <circle cx="60" cy="41" r="30" fill="#eed2b9" stroke="#b8825e" strokeWidth="2" />
          <path
            d="M46 31l8 3-8 3M75 31l-8 3 8 3M49 54q11-8 22 0"
            fill="none"
            stroke="#6d4634"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect
            x="48"
            y="56"
            width="25"
            height="29"
            rx="4"
            fill="#758d9b"
            stroke="#344853"
            strokeWidth="2"
          />
          <circle cx="61" cy="79" r="1.5" fill="#d5e6ed" />
          <path
            d="M29 59l19 10M91 59L73 70"
            stroke="#b8825e"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        <small>“one reel won’t hurt”</small>
      </div>
    </div>
  )
}
export default function PostCard({ post, onSpot }: { post: Post; onSpot: (spot: Spot) => void }) {
  const { account, dispatch, notify } = useCampus()
  const [expanded, setExpanded] = useState(false)
  const [comment, setComment] = useState('')
  const liked = post.likedBy.includes(account.id)
  const saved = post.savedBy.includes(account.id)
  const joined = post.joinedBy.includes(account.id)
  return (
    <article className="post-card">
      <div className="post-top">
        <div className="post-author">
          <Avatar initials={post.initials} color={post.avatar} />
          <div>
            <div className="author-name">
              {post.author}
              {post.trust === 'Official / Verified' && (
                <BadgeCheck size={15} className="verified-icon" />
              )}
              {post.anonymous && <span className="pseudonym-label">Pseudonym</span>}
            </div>
            <div className="author-meta">
              {post.role}
              <span>·</span>
              <time dateTime={post.createdAt}>{relativeTime(post.createdAt)}</time>
            </div>
          </div>
        </div>
        <TrustBadge trust={post.trust} />
      </div>
      <div className="post-tags">
        <span className={`category-label cat-${post.category.split(' ')[0].toLowerCase()}`}>
          {post.category}
        </span>
        <span className="tag-dot">·</span>
        <button className="location-tag" onClick={() => onSpot(post.spot)}>
          <MapPin size={12} />
          {post.spot}
        </button>
      </div>
      <p className="post-text">{post.text}</p>
      {post.visual === 'event' && <EventVisual />}
      {post.visual === 'meme' && <MemeVisual />}
      {post.event && (
        <div className="event-details">
          <CalendarDays size={14} />
          {post.event.replace(/ · \d+ going$/, '')}
          {post.category === 'Hangouts' && (
            <span>
              <Users size={13} />
              {post.joinedBy.length} going
            </span>
          )}
        </div>
      )}
      {post.anonymous && (
        <div className="accountability">
          <LockKeyhole size={12} />
          <span>Private to peers. Accountable to a verified college account.</span>
        </div>
      )}
      {post.trust === 'Unconfirmed' && (
        <div className="unconfirmed-note">
          Campus hearsay — check the replies for updates before sharing.
        </div>
      )}
      {post.category === 'Ask campus' && !expanded && post.replies.length > 0 && (
        <button className="answer-preview" onClick={() => setExpanded(true)}>
          <Avatar initials={post.replies[0].initials} color={post.replies[0].avatar} small />
          <span>
            <strong>{post.replies[0].author.split(' ')[0]}</strong> {post.replies[0].text}
          </span>
          <span className="answer-count">
            +{post.replies.length} {post.replies.length === 1 ? 'answer' : 'answers'}
          </span>
        </button>
      )}
      <div className="post-actions">
        <button
          className={`reaction-button ${liked ? 'liked' : ''}`}
          aria-label={`${liked ? 'Remove upvote from' : 'Upvote'} post by ${post.author}`}
          aria-pressed={liked}
          onClick={() => {
            dispatch({ type: 'like', id: post.id })
            if (!liked) notify('Good vibes sent. First upvote earns +2 XP!')
          }}
        >
          <ArrowUp size={17} />
          <span>{post.likes + post.likedBy.length}</span>
        </button>
        <button
          className={`comment-button ${expanded ? 'selected' : ''}`}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <MessageCircle size={17} />
          <span>{post.replies.length}</span>
          <span className="action-label">
            {post.category === 'Ask campus' ? 'Answers' : 'Comments'}
          </span>
        </button>
        <div className="action-spacer" />
        {post.category === 'Hangouts' && (
          <button
            className={`join-button ${joined ? 'joined' : ''}`}
            onClick={() => {
              dispatch({ type: 'join', id: post.id })
              notify(
                joined ? 'You left this hangout.' : 'You’re on the list! First join earns +5 XP.',
              )
            }}
            aria-pressed={joined}
          >
            {joined ? <Check size={14} /> : <Users size={14} />}
            {joined ? 'Going' : 'I’m in'}
          </button>
        )}
        <button
          className={`save-button ${saved ? 'saved' : ''}`}
          aria-label={`${saved ? 'Unsave' : 'Save'} post by ${post.author}`}
          aria-pressed={saved}
          onClick={() => {
            dispatch({ type: 'save', id: post.id })
            notify(
              saved
                ? 'Removed from your saved pulses.'
                : 'Saved for later. Find it in Saved pulses.',
            )
          }}
        >
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      {expanded && (
        <div className="comment-section">
          <h4>
            {post.category === 'Ask campus' ? 'Campus answers' : 'The conversation'}{' '}
            <span>{post.replies.length}</span>
          </h4>
          {post.replies.length === 0 && (
            <p className="empty-comments">Be the first to add a little perspective.</p>
          )}
          {post.replies.map((reply) => (
            <div className="reply" key={reply.id}>
              <Avatar initials={reply.initials} color={reply.avatar} small />
              <div>
                <strong>
                  {reply.author}
                  <time dateTime={reply.createdAt}>{relativeTime(reply.createdAt)}</time>
                </strong>
                <p>{reply.text}</p>
              </div>
            </div>
          ))}
          <form
            className="comment-form"
            onSubmit={(event) => {
              event.preventDefault()
              if (!comment.trim()) return
              dispatch({ type: 'comment', id: post.id, text: comment })
              setComment('')
              notify('Your reply is live. +5 XP earned!')
            }}
          >
            <Avatar initials={account.initials} color={account.avatar} small />
            <label className="sr-only" htmlFor={`comment-${post.id}`}>
              Reply to {post.author}
            </label>
            <input
              id={`comment-${post.id}`}
              placeholder={
                post.category === 'Ask campus' ? 'Share your answer…' : 'Add to the conversation…'
              }
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1000}
              required
            />
            <button type="submit" aria-label="Send reply" disabled={!comment.trim()}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </article>
  )
}
