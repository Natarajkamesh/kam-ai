import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: 60 }).map((_, i) => (
        <div key={i} className="star" style={{
          left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
          width: `${Math.random() * 2 + 1}px`, height: `${Math.random() * 2 + 1}px`,
          '--duration': `${Math.random() * 4 + 2}s`, '--delay': `${Math.random() * 3}s`,
        }} />
      ))}
    </div>
  )
}

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return toast.error('Passwords do not match!')
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters.')
    setLoading(true)
    try {
      await register(form.name, form.email, form.password)
      toast.success('Account created! Welcome to KAM AI 🎉')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  return (
    <div className="relative min-h-screen bg-kam-bg grid-bg flex items-center justify-center p-4 overflow-hidden">
      <Stars />
      <div className="orb w-96 h-96 bg-kam-purple" style={{ top: '-15%', right: '-10%' }} />
      <div className="orb w-72 h-72 bg-kam-accent" style={{ bottom: '-5%', left: '-5%' }} />

      <div className="relative z-10 w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4 animate-pulse-glow"
            style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(0,212,255,0.2))', border: '1px solid rgba(124,58,237,0.5)' }}>
            <span className="text-4xl">🚀</span>
          </div>
          <h1 className="font-display text-3xl font-black tracking-widest text-kam-purple" style={{ textShadow: '0 0 20px rgba(124,58,237,0.8)' }}>KAM AI</h1>
          <p className="text-kam-muted text-sm mt-1 tracking-wider">BEGIN YOUR LEARNING JOURNEY</p>
        </div>

        <div className="glass-card p-8" style={{ border: '1px solid rgba(124,58,237,0.3)' }}>
          <h2 className="font-display text-xl font-bold text-white mb-2 tracking-wide">Create Account</h2>
          <p className="text-kam-muted text-sm mb-6">Join thousands of students learning with AI</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: 'Full Name', field: 'name', type: 'text', placeholder: 'Your name' },
              { label: 'Email', field: 'email', type: 'email', placeholder: 'student@example.com' },
              { label: 'Password', field: 'password', type: 'password', placeholder: '••••••••' },
              { label: 'Confirm Password', field: 'confirm', type: 'password', placeholder: '••••••••' },
            ].map(({ label, field, type, placeholder }) => (
              <div key={field}>
                <label className="block text-xs font-semibold text-kam-purple mb-2 tracking-widest uppercase">{label}</label>
                <input type={type} className="input-field" placeholder={placeholder}
                  value={form[field]} onChange={set(field)} required />
              </div>
            ))}
            <button type="submit" className="btn-primary w-full mt-2" disabled={loading}
              style={{ background: 'linear-gradient(135deg, #7c3aed, #00d4ff)' }}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Creating Account...
                </span>
              ) : 'Create My Account'}
            </button>
          </form>

          <div className="neon-line my-6" />
          <p className="text-center text-kam-muted text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-kam-purple font-semibold hover:text-white transition-colors">
              Sign In →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
