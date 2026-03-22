import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import MarkdownRenderer from '../components/MarkdownRenderer'
import toast from 'react-hot-toast'

const SUBJECT_META = {
  cse: {
    name: 'Computer Science', icon: '💻', color: '#00d4ff',
    glow: 'rgba(0,212,255,0.15)',
    starters: [
      'Explain Binary Search Tree with a diagram',
      'How does Quick Sort work? Show step by step',
      'What is the difference between Stack and Queue?',
      'Explain TCP/IP protocol with a diagram',
      'What is Deadlock in OS? How to prevent it?',
      'Design a URL shortener system',
    ],
  },
  math: {
    name: 'Mathematics', icon: '📐', color: '#00ff88',
    glow: 'rgba(0,255,136,0.15)',
    starters: [
      'Explain derivatives with real world examples',
      'How does matrix multiplication work?',
      'Solve: Find derivative of x² + 3x + 5',
      'Explain Bayes theorem with an example',
      'What is a limit in calculus?',
      'Explain eigenvalues and eigenvectors',
    ],
  },
  programming: {
    name: 'Programming', icon: '⚡', color: '#ff6b35',
    glow: 'rgba(255,107,53,0.15)',
    starters: [
      'How to install Python and run first program in VS Code?',
      'How to create a React app step by step?',
      'Fix this error: TypeError: Cannot read properties of undefined',
      'How to connect Node.js to MongoDB?',
      'Explain async/await in JavaScript with examples',
      'How to use Git and push code to GitHub?',
    ],
  },
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
        style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.3), rgba(124,58,237,0.3))', border: '1px solid rgba(0,212,255,0.3)' }}>
        🤖
      </div>
      <div className="glass-card px-5 py-4 border border-kam-border flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
        <span className="text-xs text-kam-muted ml-2 font-mono">KAM is thinking...</span>
      </div>
    </div>
  )
}

function ChatMessage({ msg, color }) {
  const isUser = msg.role === 'user'
  return (
    <div className={`flex items-start gap-3 animate-slide-up ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-bold"
        style={isUser
          ? { background: 'linear-gradient(135deg, #7c3aed, #00d4ff)', color: 'white' }
          : { background: 'linear-gradient(135deg, rgba(0,212,255,0.3), rgba(124,58,237,0.3))', border: '1px solid rgba(0,212,255,0.3)', fontSize: '1.1rem' }
        }>
        {isUser ? '👤' : '🤖'}
      </div>

      {/* Bubble */}
      <div className={`max-w-[85%] rounded-2xl px-5 py-4 ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
        style={isUser
          ? { background: `linear-gradient(135deg, rgba(124,58,237,0.4), rgba(0,212,255,0.2))`, border: '1px solid rgba(124,58,237,0.4)', color: '#e2e8f0' }
          : { background: 'rgba(12,18,40,0.9)', border: `1px solid ${color}25`, backdropFilter: 'blur(10px)' }
        }>
        {isUser
          ? <p className="text-sm leading-relaxed text-kam-text">{msg.content}</p>
          : <MarkdownRenderer content={msg.content} />
        }
        <p className="text-xs text-kam-muted mt-2 font-mono">
          {new Date(msg.time).toLocaleTimeString()}
        </p>
      </div>
    </div>
  )
}

export default function StudyPage() {
  const { subject } = useParams()
  const meta = SUBJECT_META[subject] || SUBJECT_META.programming
  const { user, askKAM } = useAuth()
  const navigate = useNavigate()

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `## Hello, ${user?.name?.split(' ')[0] || 'Student'}! 👋\n\nI'm **KAM AI**, your personal ${meta.name} tutor powered by Google Gemini.\n\n**I can help you with:**\n- Step-by-step explanations with diagrams\n- Code examples and debugging\n- VS Code setup guides\n- Fixing your errors instantly\n\n**Try asking me something below**, or pick a starter question! 🚀`,
      time: Date.now(),
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState([])
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text) => {
    const question = (text || input).trim()
    if (!question || loading) return
    setInput('')

    const userMsg = { role: 'user', content: question, time: Date.now() }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const data = await askKAM(question, subject, chatHistory)
      const aiMsg = { role: 'assistant', content: data.answer, time: Date.now() }
      setMessages(prev => [...prev, aiMsg])
      setChatHistory(prev => [...prev, { question, answer: data.answer }])
    } catch (err) {
      const errMsg = err.response?.data?.error || 'KAM AI is unavailable. Check your Gemini API key and server.'
      const aiMsg = {
        role: 'assistant',
        content: `## ⚠️ Error\n\n${errMsg}\n\n**Possible fixes:**\n- Make sure the server is running: \`cd server && npm run dev\`\n- Check your \`.env\` file has a valid \`GEMINI_API_KEY\`\n- Get a free key at: https://aistudio.google.com/app/apikey`,
        time: Date.now(),
      }
      setMessages(prev => [...prev, aiMsg])
      toast.error('Connection error. Check server & API key.')
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: `Chat cleared! Ask me anything about **${meta.name}**. 🚀`,
      time: Date.now(),
    }])
    setChatHistory([])
    toast.success('Chat cleared!')
  }

  return (
    <div className="flex flex-col h-screen bg-kam-bg overflow-hidden" style={{ maxHeight: '100dvh' }}>
      {/* Top bar */}
      <header className="glass border-b border-kam-border px-4 py-3 flex items-center justify-between z-20 flex-shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/dashboard"
            className="w-8 h-8 rounded-lg glass border border-kam-border flex items-center justify-center text-kam-muted hover:text-white hover:border-kam-accent/50 transition-all text-sm">
            ←
          </Link>
          <div className="text-2xl">{meta.icon}</div>
          <div>
            <h1 className="font-display font-bold text-sm tracking-widest text-white">{meta.name}</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-kam-green animate-pulse" />
              <span className="text-xs text-kam-muted font-mono">KAM AI ACTIVE</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block text-xs text-kam-muted font-mono px-3 py-1 rounded-lg bg-kam-surface border border-kam-border">
            {messages.filter(m => m.role === 'user').length} questions asked
          </span>
          <button onClick={clearChat}
            className="text-xs px-3 py-1.5 rounded-lg font-semibold text-kam-muted hover:text-white border border-kam-border hover:border-kam-accent/40 transition-all">
            Clear
          </button>
        </div>
      </header>

      {/* Starter suggestions - only show if just 1 message */}
      {messages.length === 1 && (
        <div className="flex-shrink-0 px-4 pt-4 pb-2 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {meta.starters.map((s, i) => (
              <button key={i} onClick={() => send(s)}
                className="text-xs px-3 py-2 rounded-xl border transition-all hover:scale-105 whitespace-nowrap flex-shrink-0 text-left"
                style={{
                  background: `${meta.color}10`,
                  borderColor: `${meta.color}30`,
                  color: meta.color,
                }}>
                {s.length > 45 ? s.slice(0, 45) + '…' : s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5 grid-bg">
        <div className="max-w-3xl mx-auto w-full space-y-5">
          {messages.map((msg, i) => (
            <ChatMessage key={i} msg={msg} color={meta.color} />
          ))}
          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className="flex-shrink-0 glass border-t border-kam-border p-4 z-20">
        <div className="max-w-3xl mx-auto">
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder={`Ask KAM AI about ${meta.name}... (Enter to send, Shift+Enter for new line)`}
                className="input-field resize-none min-h-[52px] max-h-40 pr-12 text-sm leading-relaxed"
                style={{ height: '52px' }}
                rows={1}
                disabled={loading}
                onInput={e => {
                  e.target.style.height = '52px'
                  e.target.style.height = Math.min(e.target.scrollHeight, 160) + 'px'
                }}
              />
            </div>
            <button
              onClick={() => send()}
              disabled={!input.trim() || loading}
              className="flex-shrink-0 w-[52px] h-[52px] rounded-xl flex items-center justify-center text-lg font-bold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: input.trim() && !loading
                  ? `linear-gradient(135deg, ${meta.color}, #7c3aed)`
                  : 'rgba(30,45,90,0.5)',
                boxShadow: input.trim() && !loading ? `0 0 20px ${meta.color}40` : 'none',
                color: 'white',
              }}
            >
              {loading ? (
                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              ) : '↑'}
            </button>
          </div>
          <p className="text-xs text-kam-muted mt-2 font-mono text-center">
            KAM AI · Powered by Google Gemini 1.5 Flash · {meta.name}
          </p>
        </div>
      </div>
    </div>
  )
}
