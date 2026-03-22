import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            '--duration': `${Math.random() * 4 + 2}s`,
            '--delay': `${Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Welcome back! KAM AI is ready 🤖')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-kam-bg grid-bg flex items-center justify-center p-4 overflow-hidden">
      <Stars />
      
      {/* Orbs */}
      <div className="orb w-96 h-96 bg-kam-accent" style={{ top: '-10%', left: '-10%' }} />
      <div className="orb w-80 h-80 bg-kam-purple" style={{ bottom: '-10%', right: '-10%' }} />

      <div className="relative z-10 w-full max-w-md animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4 animate-pulse-glow"
            style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(124,58,237,0.2))', border: '1px solid rgba(0,212,255,0.4)' }}>
            <span className="text-4xl">🤖</span>
          </div>
          <h1 className="font-display text-3xl font-black tracking-widest glow-text text-kam-accent">KAM AI</h1>
          <p className="text-kam-muted text-sm mt-1 font-body tracking-wider">INTELLIGENT STUDY COMPANION</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8 glow-border">
          <h2 className="font-display text-xl font-bold text-white mb-2 tracking-wide">Welcome Back</h2>
          <p className="text-kam-muted text-sm mb-6">Sign in to continue your learning journey</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-kam-accent mb-2 tracking-widest uppercase">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="student@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-kam-accent mb-2 tracking-widest uppercase">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary w-full mt-2" disabled={loading}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Authenticating...
                </span>
              ) : 'Sign In to KAM AI'}
            </button>
          </form>

          <div className="neon-line my-6" />

          <p className="text-center text-kam-muted text-sm">
            New to KAM AI?{' '}
            <Link to="/register" className="text-kam-accent font-semibold hover:text-white transition-colors">
              Create Account →
            </Link>
          </p>
        </div>

        {/* Features hint */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { icon: '💻', label: 'CSE' },
            { icon: '📐', label: 'Math' },
            { icon: '⚡', label: 'Coding' },
          ].map(f => (
            <div key={f.label} className="glass text-center py-3 px-2 rounded-xl border border-kam-border">
              <div className="text-xl mb-1">{f.icon}</div>
              <div className="text-xs text-kam-muted font-semibold tracking-wider">{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
