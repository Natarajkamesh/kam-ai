import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const SUBJECTS = [
  {
    id: 'cse',
    name: 'Computer Science',
    short: 'CSE',
    icon: '💻',
    desc: 'Data Structures, Algorithms, OS, Networks, DBMS, System Design',
    color: '#00d4ff',
    gradient: 'from-cyan-900/40 to-blue-900/20',
    border: 'border-cyan-500/30',
    topics: ['Arrays & Trees', 'Sorting Algorithms', 'OS Concepts', 'Database Design', 'Networks', 'System Design'],
    glow: 'rgba(0,212,255,0.2)',
  },
  {
    id: 'math',
    name: 'Mathematics',
    short: 'MATH',
    icon: '📐',
    desc: 'Calculus, Linear Algebra, Discrete Math, Statistics & Probability',
    color: '#00ff88',
    gradient: 'from-green-900/40 to-emerald-900/20',
    border: 'border-green-500/30',
    topics: ['Calculus', 'Linear Algebra', 'Discrete Math', 'Probability', 'Statistics', 'Number Theory'],
    glow: 'rgba(0,255,136,0.2)',
  },
  {
    id: 'programming',
    name: 'Programming',
    short: 'CODE',
    icon: '⚡',
    desc: 'Python, JS, React, VS Code Setup, Debugging Errors, Git & GitHub',
    color: '#ff6b35',
    gradient: 'from-orange-900/40 to-red-900/20',
    border: 'border-orange-500/30',
    topics: ['Python Basics', 'JavaScript', 'React & Node', 'VS Code Setup', 'Debug Errors', 'Git & GitHub'],
    glow: 'rgba(255,107,53,0.2)',
  },
]

function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: 80 }).map((_, i) => (
        <div key={i} className="star" style={{
          left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
          width: `${Math.random() * 2 + 0.5}px`, height: `${Math.random() * 2 + 0.5}px`,
          '--duration': `${Math.random() * 5 + 2}s`, '--delay': `${Math.random() * 4}s`,
        }} />
      ))}
    </div>
  )
}

export default function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [hoveredSubject, setHoveredSubject] = useState(null)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const handleLogout = () => {
    logout()
    toast.success('Logged out. See you soon!')
    navigate('/login')
  }

  return (
    <div className="relative min-h-screen bg-kam-bg grid-bg overflow-hidden">
      <Stars />
      <div className="orb w-[500px] h-[500px] bg-kam-accent" style={{ top: '-20%', left: '-15%', opacity: 0.07 }} />
      <div className="orb w-[400px] h-[400px] bg-kam-purple" style={{ bottom: '-10%', right: '-10%', opacity: 0.1 }} />

      {/* Navbar */}
      <nav className="relative z-20 glass border-b border-kam-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🤖</span>
          <div>
            <h1 className="font-display font-bold text-lg tracking-widest text-kam-accent glow-text">KAM AI</h1>
            <p className="text-xs text-kam-muted tracking-wider">STUDY INTELLIGENCE</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="glass px-4 py-2 rounded-lg border border-kam-border">
            <p className="font-mono text-xs text-kam-accent">{time.toLocaleTimeString()}</p>
          </div>
          <div className="glass px-4 py-2 rounded-lg border border-kam-border flex items-center gap-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <span className="text-sm text-kam-text font-semibold">{user?.name}</span>
          </div>
          <button onClick={handleLogout}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-kam-muted hover:text-white border border-kam-border hover:border-red-500/50 transition-all">
            Logout
          </button>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-14 animate-slide-up">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-kam-accent/30 mb-6">
            <div className="w-2 h-2 rounded-full bg-kam-green animate-pulse" />
            <span className="text-xs font-mono text-kam-accent tracking-wider">KAM AI — ONLINE & READY</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black tracking-wide text-white mb-4">
            Welcome back,{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
              {user?.name?.split(' ')[0]}
            </span>
          </h2>
          <p className="text-kam-muted text-lg max-w-xl mx-auto">
            Choose a subject and let KAM AI teach you with interactive lessons, diagrams, and instant code help.
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          {[
            { label: 'AI Model', value: 'Gemini 1.5', icon: '✨' },
            { label: 'Subjects', value: '3 Available', icon: '📚' },
            { label: 'Mode', value: 'Interactive', icon: '🎯' },
          ].map(stat => (
            <div key={stat.label} className="glass-card p-4 flex items-center gap-3 border border-kam-border">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <p className="text-xs text-kam-muted tracking-wider uppercase">{stat.label}</p>
                <p className="font-display text-sm font-bold text-kam-accent">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Subject Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {SUBJECTS.map((subject, idx) => (
            <div
              key={subject.id}
              className={`subject-card glass-card border ${subject.border} cursor-pointer overflow-hidden`}
              style={{
                animationDelay: `${idx * 0.1}s`,
                boxShadow: hoveredSubject === subject.id ? `0 20px 60px ${subject.glow}` : 'none',
              }}
              onMouseEnter={() => setHoveredSubject(subject.id)}
              onMouseLeave={() => setHoveredSubject(null)}
              onClick={() => navigate(`/study/${subject.id}`)}
            >
              {/* Card header */}
              <div className={`bg-gradient-to-br ${subject.gradient} p-6 relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10"
                  style={{ background: subject.color, filter: 'blur(20px)', transform: 'translate(30%, -30%)' }} />
                <div className="flex items-start justify-between mb-3">
                  <span className="text-4xl filter drop-shadow-lg">{subject.icon}</span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full border font-bold tracking-widest"
                    style={{ color: subject.color, borderColor: `${subject.color}40`, background: `${subject.color}15` }}>
                    {subject.short}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white tracking-wide">{subject.name}</h3>
                <p className="text-xs text-kam-muted mt-1 leading-relaxed">{subject.desc}</p>
              </div>

              {/* Topics */}
              <div className="p-5">
                <p className="text-xs text-kam-muted font-semibold mb-3 tracking-widest uppercase">Topics Covered</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {subject.topics.map(t => (
                    <span key={t} className="text-xs px-2 py-1 rounded-md font-medium"
                      style={{ background: `${subject.color}12`, color: subject.color, border: `1px solid ${subject.color}25` }}>
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  className="w-full py-3 rounded-xl font-semibold text-sm tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
                  style={{
                    background: hoveredSubject === subject.id ? subject.color : `${subject.color}20`,
                    color: hoveredSubject === subject.id ? '#050813' : subject.color,
                    border: `1px solid ${subject.color}40`,
                  }}
                >
                  Study {subject.short} with KAM
                  <span style={{ transform: hoveredSubject === subject.id ? 'translateX(4px)' : 'none', transition: 'transform 0.2s' }}>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick start tips */}
        <div className="glass-card border border-kam-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl">💡</span>
            <h3 className="font-display text-lg font-bold text-white tracking-wide">Quick Tips for KAM AI</h3>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { tip: 'Ask "How do I run Python in VS Code?" for step-by-step setup', icon: '🛠️' },
              { tip: 'Paste your error message and say "fix this error"', icon: '🐛' },
              { tip: 'Ask "Draw a diagram of Binary Search Tree"', icon: '🌳' },
              { tip: 'Say "Explain with example" for detailed explanations', icon: '📖' },
            ].map((item, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl bg-kam-surface border border-kam-border">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <p className="text-xs text-kam-muted leading-relaxed">{item.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
