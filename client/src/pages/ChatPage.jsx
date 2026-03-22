import { useState, useRef, useEffect, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import MarkdownRenderer from '../components/MarkdownRenderer'
import Stars from '../components/Stars'
import {
  ArrowLeft, Send, Cpu, Trash2, BookOpen, Code2, Calculator,
  Lightbulb, Zap, Copy, Check, RotateCcw, ChevronRight,
  Terminal, AlertCircle, Layout
} from 'lucide-react'

const API = import.meta.env.VITE_API_URL || '/api'

const SUBJECT_META = {
  cse: {
    name: 'Computer Science', color: '#00d4ff', icon: <Cpu size={18}/>,
    starters: [
      'Explain Binary Search with a diagram',
      'How does a Hash Table work?',
      'Explain TCP/IP model with layers diagram',
      'What is Big O notation? Give examples',
      'How does a Binary Search Tree work?',
      'Explain process scheduling in OS',
    ]
  },
  math: {
    name: 'Mathematics', color: '#00ff88', icon: <Calculator size={18}/>,
    starters: [
      'Explain derivatives step by step',
      'What is matrix multiplication?',
      'Explain Bayes theorem with example',
      'How to solve differential equations?',
      'What is the Pythagorean theorem proof?',
      'Explain set theory basics',
    ]
  },
  programming: {
    name: 'Programming', color: '#ff6b35', icon: <Code2 size={18}/>,
    starters: [
      'How to setup and run Python in VS Code step by step',
      'How to create a React app and run it in VS Code',
      'Explain this error: Cannot read properties of undefined',
      'How to use Git and GitHub for beginners',
      'Write a REST API with Node.js and Express',
      'Explain async/await in JavaScript with example',
    ]
  }
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 animate-fade-in">
      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
        style={{background:'linear-gradient(135deg,#00d4ff,#7c3aed)'}}>
        <Cpu size={14} className="text-white"/>
      </div>
      <div className="glass-card px-5 py-3 rounded-2xl rounded-bl-none">
        <div className="flex items-center gap-2">
          <span className="text-xs text-kam-muted mr-1">KAM is thinking</span>
          <div className="flex gap-1">
            <div className="typing-dot"/>
            <div className="typing-dot"/>
            <div className="typing-dot"/>
          </div>
        </div>
      </div>
    </div>
  )
}

function MessageBubble({ msg, color }) {
  const [copied, setCopied] = useState(false)
  const isUser = msg.role === 'user'

  const copyMsg = () => {
    navigator.clipboard.writeText(msg.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (isUser) return (
    <div className="flex justify-end gap-2 animate-fade-in">
      <div className="max-w-[80%] px-5 py-3 rounded-2xl rounded-br-none text-white text-sm leading-relaxed"
        style={{background:`linear-gradient(135deg, ${color}33, ${color}22)`, border:`1px solid ${color}44`}}>
        {msg.content}
      </div>
      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
        style={{background:'linear-gradient(135deg,#7c3aed,#00d4ff)', minWidth:28}}>
        U
      </div>
    </div>
  )

  return (
    <div className="flex items-start gap-2 animate-fade-in">
      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
        style={{background:'linear-gradient(135deg,#00d4ff,#7c3aed)', minWidth:28}}>
        <Cpu size={14} className="text-white"/>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold" style={{color}}>KAM AI</span>
          <span className="text-xs text-kam-muted">{new Date(msg.timestamp).toLocaleTimeString()}</span>
        </div>
        <div className="glass-card p-5 rounded-2xl rounded-tl-none" style={{borderColor:`${color}22`}}>
          <MarkdownRenderer content={msg.content} />
          <div className="flex justify-end mt-3 pt-2 border-t border-white/5">
            <button onClick={copyMsg} className="flex items-center gap-1.5 text-xs text-kam-muted hover:text-white transition-colors px-2 py-1 rounded hover:bg-white/5">
              {copied ? <><Check size={11} className="text-green-400"/> Copied</> : <><Copy size={11}/> Copy</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ChatPage() {
  const { subject } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const meta = SUBJECT_META[subject] || SUBJECT_META.programming

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const textareaRef = useRef(null)

  // Welcome message
  useEffect(() => {
    setMessages([{
      role: 'assistant',
      content: `## 👋 Hello ${user?.name?.split(' ')[0]}! I'm **KAM**, your ${meta.name} AI tutor.\n\nI can help you with:\n- **Step-by-step explanations** with diagrams\n- **Code examples** with syntax highlighting\n- **Error debugging** — paste your error and I'll fix it\n- **VS Code setup** guides\n- **Visual diagrams** using Mermaid.js\n\nWhat would you like to learn today? You can click a topic below or type your question! 🚀`,
      timestamp: Date.now()
    }])
    inputRef.current?.focus()
  }, [subject])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = useCallback(async (text) => {
    const q = (text || input).trim()
    if (!q || loading) return

    setInput('')
    const userMsg = { role: 'user', content: q, timestamp: Date.now() }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const history = messages
        .filter(m => m.role !== 'system')
        .slice(-10)
        .reduce((acc, m, i, arr) => {
          if (m.role === 'user' && arr[i+1]?.role === 'assistant') {
            acc.push({ question: m.content, answer: arr[i+1].content })
          }
          return acc
        }, [])

      const res = await axios.post(`${API}/chat/ask`, {
        question: q,
        subject,
        history
      })

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: res.data.answer,
        timestamp: Date.now()
      }])
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Failed to get response'
      toast.error(errMsg)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `❌ **Error:** ${errMsg}\n\n${err.response?.data?.tip ? `💡 **Tip:** ${err.response.data.tip}` : 'Please check your API key and server connection.'}`,
        timestamp: Date.now()
      }])
    } finally {
      setLoading(false)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [input, messages, subject, loading])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: `Chat cleared! I'm still here to help with ${meta.name}. What would you like to learn? 🤖`,
      timestamp: Date.now()
    }])
  }

  return (
    <div className="h-screen flex flex-col relative overflow-hidden" style={{background:'#050813'}}>
      <Stars count={40} />

      {/* Top Nav */}
      <nav className="relative z-10 glass border-b border-kam-border px-4 py-3 flex items-center gap-4 flex-shrink-0">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-1.5 text-kam-muted hover:text-white transition-colors text-sm px-2 py-1.5 rounded-lg hover:bg-white/5">
          <ArrowLeft size={16}/> Back
        </button>
        <div className="w-px h-5 bg-kam-border"/>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{background:`${meta.color}20`, color:meta.color}}>
            {meta.icon}
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-none">{meta.name}</p>
            <p className="text-xs text-kam-muted">KAM AI Tutor</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full border border-green-400/20">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
            Gemini Connected
          </div>
          <button onClick={clearChat} className="p-2 text-kam-muted hover:text-white transition-colors hover:bg-white/5 rounded-lg" title="Clear chat">
            <Trash2 size={16}/>
          </button>
          <button onClick={() => setSidebarOpen(s => !s)} className="p-2 text-kam-muted hover:text-white transition-colors hover:bg-white/5 rounded-lg md:hidden">
            <Layout size={16}/>
          </button>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* Sidebar - Topics */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} flex-shrink-0 transition-all duration-300 overflow-hidden border-r border-kam-border`}
          style={{background:'rgba(12,18,40,0.6)', backdropFilter:'blur(20px)'}}>
          <div className="p-4 w-64">
            <p className="text-xs font-semibold text-kam-muted uppercase tracking-widest mb-3 flex items-center gap-2">
              <Zap size={12} style={{color:meta.color}}/> Quick Topics
            </p>
            <div className="space-y-1.5">
              {meta.starters.map((s, i) => (
                <button key={i} onClick={() => sendMessage(s)} disabled={loading}
                  className="w-full text-left text-xs text-kam-muted hover:text-white px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all flex items-center gap-2 group border border-transparent hover:border-white/10 disabled:opacity-50">
                  <ChevronRight size={12} style={{color:meta.color}} className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"/>
                  <span className="leading-relaxed">{s}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 p-3 rounded-xl" style={{background:`${meta.color}08`, border:`1px solid ${meta.color}20`}}>
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb size={14} style={{color:meta.color}}/>
                <p className="text-xs font-semibold" style={{color:meta.color}}>Pro Tips</p>
              </div>
              <ul className="text-xs text-kam-muted space-y-1.5">
                <li>• Paste your error for instant fix</li>
                <li>• Ask for "diagram" to get visuals</li>
                <li>• Ask "step by step" for guides</li>
                <li>• Shift+Enter for new line</li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Main chat */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
            {messages.map((msg, i) => (
              <MessageBubble key={i} msg={msg} color={meta.color} />
            ))}
            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="flex-shrink-0 px-4 pb-4 pt-2" style={{background:'rgba(5,8,19,0.9)', borderTop:'1px solid rgba(30,45,90,0.5)'}}>
            <div className="max-w-4xl mx-auto">
              <div className="relative flex items-end gap-3 p-3 rounded-2xl"
                style={{background:'rgba(12,18,40,0.9)', border:`1px solid ${meta.color}30`, boxShadow:`0 0 20px ${meta.color}08`}}>
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={`Ask KAM anything about ${meta.name}... (Enter to send, Shift+Enter for newline)`}
                  rows={1}
                  className="flex-1 bg-transparent resize-none outline-none text-white text-sm leading-relaxed placeholder-kam-muted font-body max-h-40 overflow-y-auto"
                  style={{minHeight:'24px'}}
                  onInput={e => {
                    e.target.style.height = 'auto'
                    e.target.style.height = Math.min(e.target.scrollHeight, 160) + 'px'
                  }}
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background: input.trim() && !loading ? `linear-gradient(135deg, ${meta.color}, #7c3aed)` : 'rgba(30,45,90,0.5)',
                    color: input.trim() && !loading ? 'white' : '#64748b'
                  }}>
                  {loading
                    ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                    : <Send size={16}/>
                  }
                </button>
              </div>
              <p className="text-xs text-kam-muted text-center mt-2">
                KAM AI may make mistakes. Verify important information. • Powered by Google Gemini 1.5 Flash
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
