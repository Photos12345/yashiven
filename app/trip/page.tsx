import Link from 'next/link'
import PageWithNav from '@/components/PageWithNav'
import './trip.css'

export default function Trip() {
  const days = [
    { day: 1, title: 'Day 1', href: '/trip/day-1', emoji: '🌅', description: 'The beginning of our adventure' },
    { day: 2, title: 'Day 2', href: '/trip/day-2', emoji: '🌄', description: 'Exploring new places together' },
    { day: 3, title: 'Day 3', href: '/trip/day-3', emoji: '🌇', description: 'Memories to last forever' },
  ]

  return (
    <PageWithNav category="special">
    <div className="trip-container">
      <div className="trip-hero">
        <div className="trip-floating-elements">
          <span className="trip-float">✈️</span>
          <span className="trip-float" style={{ animationDelay: '0.5s' }}>🗺️</span>
          <span className="trip-float" style={{ animationDelay: '1s' }}>🧳</span>
          <span className="trip-float" style={{ animationDelay: '1.5s' }}>📸</span>
        </div>
        <h1 className="trip-title fade-in">✈️ Our Trip Together</h1>
        <p className="trip-subtitle fade-in">Three days of adventure, laughter, and beautiful memories</p>
      </div>

      <div className="trip-days-grid">
        {days.map((day, index) => (
          <Link key={day.href} href={day.href} className="trip-day-card fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
            <div className="trip-day-number">{day.day}</div>
            <div className="trip-day-emoji">{day.emoji}</div>
            <div className="trip-day-title">{day.title}</div>
            <div className="trip-day-description">{day.description}</div>
            <div className="trip-day-arrow">→</div>
          </Link>
        ))}
      </div>

      <div className="trip-footer">
        <p>Every journey begins with a single step... and this one was magical 💕</p>
        <div className="trip-footer-icons">✈️ 🗺️ 🧳 📸 💕</div>
      </div>
    </div>
    </PageWithNav>
  )
}

