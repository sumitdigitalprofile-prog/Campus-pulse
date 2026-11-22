import { useState } from 'react'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Flame,
  Lightbulb,
  Medal,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react'
import { accounts, leaderboard, quizQuestions } from '../seedData'
import { useCampus } from '../state'
import { Avatar } from './UI'

function useRankings() {
  const { state } = useCampus()
  return [
    ...leaderboard,
    ...accounts.map((a) => ({
      id: a.id,
      name: a.name,
      initials: a.initials,
      subtitle: a.official ? 'Debate & Cultural Club' : 'Making campus a little brighter',
      avatar: a.avatar,
      xp: a.baseXP + (state.xp[a.id] || 0),
    })),
  ].sort((a, b) => b.xp - a.xp)
}
export function Leaderboard({
  compact = false,
  onExplore,
}: {
  compact?: boolean
  onExplore?: () => void
}) {
  const { account, state } = useCampus()
  const rankings = useRankings()
  const own = rankings.findIndex((r) => r.id === account.id)
  const xp = account.baseXP + (state.xp[account.id] || 0)
  return (
    <section
      className={`rail-card leaderboard-card ${!compact ? 'full-leaderboard' : ''}`}
      id={!compact ? 'leaderboard' : undefined}
    >
      <div className="rail-title">
        <h3>
          <Trophy size={17} className="gold-text" /> Campus changemakers
        </h3>
        <span className="week-label">THIS WEEK</span>
      </div>
      <p className="rail-subtitle">Small moments. Big campus energy.</p>
      <div className="leader-list">
        {rankings.slice(0, compact ? 3 : rankings.length).map((entry, index) => (
          <div className={`leader-row ${entry.id === account.id ? 'is-you' : ''}`} key={entry.id}>
            <span className={`rank rank-${index + 1}`}>
              {index === 0 ? <Medal size={18} /> : String(index + 1).padStart(2, '0')}
            </span>
            <Avatar initials={entry.initials} color={entry.avatar} small />
            <div className="leader-name">
              <strong>
                {entry.name}
                {entry.id === account.id && <span className="you-tag">YOU</span>}
              </strong>
              {!compact && <small>{entry.subtitle}</small>}
            </div>
            <span className="leader-xp">
              {entry.xp}
              <small> XP</small>
            </span>
          </div>
        ))}
      </div>
      <div className="your-xp">
        <div>
          <span>Your campus footprint</span>
          <strong>
            <Zap size={14} fill="currentColor" />
            {xp} XP <span>#{own + 1}</span>
          </strong>
        </div>
        <div className="xp-track">
          <span style={{ width: `${(xp % 200) / 2}%` }} />
        </div>
        <p>
          {200 - (xp % 200)} XP to the next level <span>Level {Math.floor(xp / 200) + 1}</span>
        </p>
      </div>
      {compact && (
        <button className="rail-link" onClick={onExplore}>
          Meet the leaderboard <ArrowUpRight size={15} />
        </button>
      )}
      {!compact && (
        <div className="xp-explainer">
          <Sparkles size={16} />
          <p>
            Earn XP by posting (+20), replying (+5), joining a hangout (+5), or giving an upvote
            (+2). Quiz and challenge completions earn +30 each. Toggle rewards count once.
          </p>
        </div>
      )}
    </section>
  )
}
export function QuizPreview({ onPlay }: { onPlay: () => void }) {
  const { state, account } = useCampus()
  const completed = state.quizzes[account.id]?.complete
  return (
    <section className="quiz-preview">
      <div className="quiz-preview-top">
        <span className="quiz-icon">
          <Zap size={19} fill="currentColor" />
        </span>
        <span className="xp-pill">{completed ? 'COMPLETED ✓' : '+30 XP'}</span>
      </div>
      <span className="eyebrow">A QUICK BRAIN BREAK</span>
      <h3>
        How campus
        <br />
        are you, really?
      </h3>
      <p>
        3 questions. A little bragging rights.
        <br />A lot of campus spirit.
      </p>
      <button onClick={onPlay}>
        {completed ? 'See your results' : 'Take the campus quiz'}
        <ArrowUpRight size={16} />
      </button>
      <span className="quiz-doodle" aria-hidden="true">
        ✳
      </span>
    </section>
  )
}
function Quiz() {
  const { account, state, dispatch, notify } = useCampus()
  const [choice, setChoice] = useState<number | null>(null)
  const progress = state.quizzes[account.id] || { answers: [], complete: false, score: 0 }
  const question = quizQuestions[progress.answers.length]
  return (
    <section className="quiz-card">
      <div className="play-card-heading">
        <span className="spot-icon yellow">
          <Lightbulb size={21} />
        </span>
        <div>
          <div className="eyebrow">QUICK CAMPUS TRIVIA</div>
          <h2>Your campus knowledge check</h2>
        </div>
        <span className="xp-pill">+30 XP</span>
      </div>
      {progress.complete ? (
        <div className="quiz-result">
          <span className="result-medal">
            <Trophy size={40} />
          </span>
          <h3>
            {progress.score === 3 ? 'Certified campus insider.' : 'A little more campus wisdom.'}
          </h3>
          <p>
            You got <strong>{progress.score} out of 3</strong> right. Thanks for playing!
          </p>
          <span className="earned-xp">
            <CheckCircle2 size={17} />
            30 XP added to your campus footprint
          </span>
          <div className="quiz-review">
            {quizQuestions.map((q, i) => (
              <div key={q.question}>
                <span
                  className={progress.answers[i] === q.correct ? 'correct-dot' : 'incorrect-dot'}
                >
                  {progress.answers[i] === q.correct ? '✓' : '→'}
                </span>
                <p>
                  <strong>{q.question}</strong>
                  <span>{q.options[q.correct]}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="quiz-completed-note">
            You’ve completed this demo quiz. Try the caption challenge next!
          </p>
        </div>
      ) : (
        <>
          <div className="quiz-progress">
            <span>QUESTION {progress.answers.length + 1} OF 3</span>
            <div>
              {quizQuestions.map((_, index) => (
                <i className={index <= progress.answers.length ? 'filled' : ''} key={index} />
              ))}
            </div>
          </div>
          <h3 className="quiz-question">{question.question}</h3>
          <div className="quiz-options">
            {question.options.map((option, index) => (
              <button
                key={option}
                disabled={choice !== null}
                className={`quiz-option ${choice === index ? 'chosen' : ''} ${choice !== null && index === question.correct ? 'correct' : ''} ${choice === index && index !== question.correct ? 'incorrect' : ''}`}
                onClick={() => setChoice(index)}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {option}
                {choice !== null && index === question.correct && <Check size={17} />}
              </button>
            ))}
          </div>
          {choice !== null && (
            <div className="quiz-feedback">
              <strong>
                {choice === question.correct ? 'You know your campus! ✨' : 'Now you know!'}
              </strong>
              <p>{question.explanation}</p>
              <button
                className="primary-button"
                onClick={() => {
                  dispatch({ type: 'quiz', answer: choice, correct: choice === question.correct })
                  setChoice(null)
                  if (progress.answers.length === 2) notify('Campus quiz complete! +30 XP earned.')
                }}
              >
                {progress.answers.length === 2 ? 'Finish & earn XP' : 'Next question'}
                <ArrowRight size={16} />
              </button>
            </div>
          )}
          {choice === null && (
            <p className="quiz-hint">No timer. No pressure. Just pick what feels right.</p>
          )}
        </>
      )}
    </section>
  )
}
function Challenge() {
  const { state, account, dispatch, notify } = useCampus()
  const [caption, setCaption] = useState('')
  const own = state.entries.find((e) => e.authorId === account.id)
  return (
    <section className="challenge-card">
      <div className="play-card-heading">
        <span className="spot-icon purple">
          <Sparkles size={21} />
        </span>
        <div>
          <div className="eyebrow">THE WEEKLY CAMPUS CHALLENGE</div>
          <h2>Campus in a caption.</h2>
        </div>
        <span className="xp-pill">+30 XP</span>
      </div>
      <div className="challenge-prompt">
        <span className="challenge-star" aria-hidden="true">
          ✳
        </span>
        <h3>
          One campus.
          <br />A thousand inside jokes.
        </h3>
        <p>
          Capture student life in 180 characters. Funny, heartfelt, oddly specific — make it yours.
        </p>
        <span className="challenge-tag">
          <Flame size={13} /> {state.entries.length} campus creatives have entered
        </span>
      </div>
      {own ? (
        <div className="challenge-submitted">
          <CheckCircle2 size={18} />
          <div>
            <strong>Your caption is in. Your XP is too.</strong>
            <p>“{own.text}”</p>
          </div>
        </div>
      ) : (
        <form
          className="challenge-form"
          onSubmit={(e) => {
            e.preventDefault()
            if (!caption.trim()) return
            dispatch({ type: 'challenge', text: caption })
            setCaption('')
            notify('Caption submitted. That’s +30 XP!')
          }}
        >
          <label htmlFor="challenge-caption">Your take on campus life</label>
          <textarea
            id="challenge-caption"
            placeholder="Campus is…"
            maxLength={180}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            required
            rows={3}
          />
          <div>
            <small>{caption.length}/180 · One entry per demo account</small>
            <button type="submit" className="primary-button" disabled={!caption.trim()}>
              Enter challenge <ArrowUpRight size={16} />
            </button>
          </div>
        </form>
      )}
      <div className="challenge-entries">
        <div className="section-heading">
          <h3>The campus has spoken</h3>
          <span>Vote for your favourite</span>
        </div>
        {[...state.entries]
          .sort((a, b) => b.votes + b.votedBy.length - a.votes - a.votedBy.length)
          .map((entry) => {
            const voted = entry.votedBy.includes(account.id)
            return (
              <div className="challenge-entry" key={entry.id}>
                <div>
                  <strong>
                    {entry.author}
                    {entry.authorId === account.id && <span className="you-tag">YOU</span>}
                  </strong>
                  <p>{entry.text}</p>
                </div>
                <button
                  className={`reaction-button ${voted ? 'liked' : ''}`}
                  aria-label={`${voted ? 'Remove vote for' : 'Vote for'} ${entry.author} caption`}
                  aria-pressed={voted}
                  onClick={() => {
                    dispatch({ type: 'vote', id: entry.id })
                    if (!voted) notify('Vote counted. First vote earns +2 XP!')
                  }}
                >
                  <ArrowUp size={16} />
                  {entry.votes + entry.votedBy.length}
                </button>
              </div>
            )
          })}
      </div>
    </section>
  )
}
export default function PlayView() {
  const { account } = useCampus()
  return (
    <>
      <div className="page-title">
        <div className="eyebrow coral-text">YOUR FIVE-MINUTE CAMPUS BREAK</div>
        <h1>
          A little play. A lot of pulse<span className="coral-text">.</span>
        </h1>
        <p>Test your campus knowledge, share your creativity, and make your mark.</p>
      </div>
      <div className="play-layout">
        <div className="play-main">
          <Quiz key={account.id} />
          <Challenge key={account.id} />
        </div>
        <div className="play-side">
          <Leaderboard />
          <div className="play-note">
            <span>✦</span>
            <h3>A good community is a team sport.</h3>
            <p>
              Helpful answers. Friendly hellos. A meme at just the right time. Every little
              contribution counts.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
