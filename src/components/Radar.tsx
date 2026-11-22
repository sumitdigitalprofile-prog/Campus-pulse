import {
  ArrowUpRight,
  Coffee,
  BookOpen,
  Mic2,
  MapPin,
  TreePine,
  Users,
  Volleyball,
} from 'lucide-react'
import { spots, spotDetails } from '../seedData'
import { useCampus } from '../state'
import type { Spot } from '../types'

const spotIcons = {
  Cafeteria: Coffee,
  Library: BookOpen,
  'Seminar Hall': Mic2,
  Ground: Volleyball,
  'Hostel/Quad': TreePine,
}
export function activityCount(posts: ReturnType<typeof useCampus>['state']['posts'], spot: Spot) {
  const today = new Date().toDateString()
  return posts
    .filter((p) => p.spot === spot && new Date(p.createdAt).toDateString() === today)
    .reduce((sum, p) => sum + 1 + p.replies.length + p.joinedBy.length, 0)
}
function CampusMap({
  selected,
  onSelect,
  large = false,
}: {
  selected: Spot | 'All Spots'
  onSelect: (spot: Spot) => void
  large?: boolean
}) {
  return (
    <div className={`campus-map ${large ? 'large-map' : ''}`}>
      <svg
        viewBox="0 0 560 310"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Illustrated campus map with library, cafeteria, seminar hall and sports ground"
      >
        <defs>
          <pattern
            id={large ? 'grid-large' : 'grid-mini'}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path d="M24 0H0V24" fill="none" stroke="#d9e2d4" strokeWidth=".5" />
          </pattern>
        </defs>
        <rect width="560" height="310" fill="#eaf0e3" />
        <rect width="560" height="310" fill={`url(#${large ? 'grid-large' : 'grid-mini'})`} />
        <path
          d="M-20 183l133-38 123 11 131-68 213 35M206-20l29 176 37 176M107 145l-20 175M367 88l53 230"
          stroke="#d6ddce"
          strokeWidth="25"
          fill="none"
        />
        <path
          d="M-20 183l133-38 123 11 131-68 213 35M206-20l29 176 37 176M107 145l-20 175M367 88l53 230"
          stroke="#fffdf4"
          strokeWidth="17"
          fill="none"
        />
        <path
          d="M-20 183l133-38 123 11 131-68 213 35M206-20l29 176 37 176M107 145l-20 175M367 88l53 230"
          stroke="#d1d6c7"
          strokeWidth="1"
          strokeDasharray="3 8"
          fill="none"
        />
        <g fill="#bfd0ad" stroke="#a8bd92" strokeWidth="2">
          {[
            [28, 35],
            [55, 58],
            [158, 24],
            [265, 33],
            [292, 20],
            [474, 29],
            [514, 54],
            [33, 263],
            [52, 237],
            [183, 258],
            [328, 254],
            [352, 278],
            [505, 263],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 2} y={y + 6} width="4" height="15" fill="#b9b39a" stroke="none" />
              <circle cx={x} cy={y} r={12 + (i % 3) * 2} />
              <circle cx={x - 3} cy={y - 3} r="7" fill="#cad9ba" stroke="none" />
            </g>
          ))}
        </g>
        <g transform="translate(72 42)">
          <path d="M0 17l31-16 66 11-30 17z" fill="#adb9cc" />
          <path d="M0 17v58l67 14V29z" fill="#d3dbe6" />
          <path d="M67 29l30-17v58L67 89z" fill="#b4c2d6" />
          <path d="M7 29l54 11M7 43l54 11M7 57l54 11" stroke="#96a6c0" strokeWidth="6" />
          <path d="M79 35v38M88 30v36" stroke="#859bb6" strokeWidth="5" />
        </g>
        <g transform="translate(282 33)">
          <path d="M0 20L39 0l60 15-40 22z" fill="#d6b18c" />
          <path d="M0 20v44l59 17V37z" fill="#f0d6b5" />
          <path d="M59 37l40-22v44L59 81z" fill="#ddc099" />
          <path d="M7 38l45 13M7 51l45 13" stroke="#fff5df" strokeWidth="7" />
          <path d="M67 46l24-13" stroke="#b89870" strokeWidth="7" />
        </g>
        <g transform="translate(137 192)">
          <path d="M0 12l35-17 74 16-33 19z" fill="#b9add0" />
          <path d="M0 12v39l76 18V30z" fill="#ded4e8" />
          <path d="M76 30l33-19v40L76 69z" fill="#bdb0d2" />
          <path d="M7 24l62 15M7 36l62 15" stroke="#a798bc" strokeWidth="5" />
          <path d="M31 58V37l17 4v21" fill="#9180a8" />
        </g>
        <g transform="translate(355 156) rotate(-12)">
          <rect width="123" height="83" rx="5" fill="#adc999" stroke="#93b57b" strokeWidth="3" />
          <rect
            x="9"
            y="9"
            width="105"
            height="65"
            rx="1"
            fill="none"
            stroke="#e9f0dd"
            strokeWidth="2"
          />
          <path
            d="M61 9v65M9 26h19v32H9M114 26H95v32h19"
            stroke="#e9f0dd"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="61" cy="41" r="15" stroke="#e9f0dd" strokeWidth="2" fill="none" />
        </g>
        <path d="M301 187l6-6 6 6-6 6zM126 175l5-5 5 5-5 5z" fill="#e3ae83" />
        <circle cx="310" cy="198" r="3" fill="#f26645" />
        <circle cx="225" cy="128" r="3" fill="#758eaa" />
      </svg>
      <button
        className={`map-pin library-pin ${selected === 'Library' ? 'active' : ''}`}
        onClick={() => onSelect('Library')}
        aria-label="Explore Library"
      >
        <BookOpen size={13} />
        <span>Library</span>
      </button>
      <button
        className={`map-pin cafe-pin ${selected === 'Cafeteria' ? 'active' : ''}`}
        onClick={() => onSelect('Cafeteria')}
        aria-label="Explore Cafeteria"
      >
        <Coffee size={13} />
        <span>Cafeteria</span>
      </button>
      <button
        className={`map-pin hall-pin ${selected === 'Seminar Hall' ? 'active' : ''}`}
        onClick={() => onSelect('Seminar Hall')}
        aria-label="Explore Seminar Hall"
      >
        <Mic2 size={13} />
        <span>Seminar Hall</span>
      </button>
      <button
        className={`map-pin ground-pin ${selected === 'Ground' ? 'active' : ''}`}
        onClick={() => onSelect('Ground')}
        aria-label="Explore Ground"
      >
        <Volleyball size={13} />
        <span>Ground</span>
      </button>
      <span className="map-you">
        <span /> You’re here
      </span>
    </div>
  )
}
export function RadarPanel({
  onSpot,
  onExplore,
}: {
  onSpot: (spot: Spot) => void
  onExplore: () => void
}) {
  const { state } = useCampus()
  return (
    <section className="rail-card radar-panel">
      <div className="rail-title">
        <h3>
          Campus radar <span className="live-dot" />
        </h3>
        <span className="eyebrow">LIVE</span>
      </div>
      <p className="rail-subtitle">Find where the energy is.</p>
      <CampusMap selected="All Spots" onSelect={onSpot} />
      <div className="mini-spot-grid">
        {spots.slice(0, 4).map((spot) => {
          const Icon = spotIcons[spot]
          return (
            <button className="mini-spot" key={spot} onClick={() => onSpot(spot)}>
              <span className={`spot-icon ${spotDetails[spot].color}`}>
                <Icon size={17} />
              </span>
              <span>
                <strong>{spot}</strong>
                <small>
                  <span className="small-live-dot" />
                  {activityCount(state.posts, spot)} active
                </small>
              </span>
              <ArrowUpRight size={13} />
            </button>
          )
        })}
      </div>
      <button className="rail-link" onClick={onExplore}>
        Explore campus radar <ArrowUpRight size={15} />
      </button>
    </section>
  )
}
export function RadarView({
  selected,
  onSelect,
  children,
}: {
  selected: Spot | 'All Spots'
  onSelect: (spot: Spot | 'All Spots') => void
  children: React.ReactNode
}) {
  const { state } = useCampus()
  const total = spots.reduce((sum, spot) => sum + activityCount(state.posts, spot), 0)
  return (
    <>
      <div className="page-title">
        <div className="eyebrow coral-text">A LITTLE CLOSER TO YOUR CAMPUS</div>
        <h1>
          Follow the campus energy<span className="coral-text">.</span>
        </h1>
        <p>Every spot has a story. Find yours.</p>
      </div>
      <section className="radar-main-card">
        <div className="radar-map-heading">
          <div>
            <span className="live-label">
              <span className="live-dot" /> CAMPUS IS LIVE
            </span>
            <h3>Good things are happening nearby.</h3>
          </div>
          <span className="radar-total">
            <Users size={16} />
            {total} live interactions
          </span>
        </div>
        <CampusMap selected={selected} onSelect={onSelect} large />
        <div className="map-legend">
          <span>
            <span className="small-live-dot" /> Activity from today’s pulses, replies & hangouts
          </span>
          <span>
            <MapPin size={12} /> Northwood campus
          </span>
        </div>
      </section>
      <div className="radar-spot-grid">
        <button
          className={`radar-spot all-spots ${selected === 'All Spots' ? 'active' : ''}`}
          onClick={() => onSelect('All Spots')}
        >
          <span className="spot-icon peach">
            <MapPin size={20} />
          </span>
          <strong>All Spots</strong>
          <span>The whole campus, together.</span>
          <small>
            {total} live interactions <ArrowUpRight size={14} />
          </small>
        </button>
        {spots.map((spot) => {
          const Icon = spotIcons[spot]
          return (
            <button
              key={spot}
              className={`radar-spot ${selected === spot ? 'active' : ''}`}
              onClick={() => onSelect(spot)}
            >
              <span className={`spot-icon ${spotDetails[spot].color}`}>
                <Icon size={20} />
              </span>
              <strong>{spot}</strong>
              <span>{spotDetails[spot].vibe}</span>
              <small>
                <span className="small-live-dot" />
                {activityCount(state.posts, spot)} active <ArrowUpRight size={14} />
              </small>
            </button>
          )
        })}
      </div>
      <div className="section-heading">
        <h2>{selected === 'All Spots' ? 'Around the campus' : `At the ${selected}`}</h2>
        <span>
          {selected === 'All Spots'
            ? 'Every corner. Every conversation.'
            : spotDetails[selected].detail}
        </span>
      </div>
      {children}
    </>
  )
}
