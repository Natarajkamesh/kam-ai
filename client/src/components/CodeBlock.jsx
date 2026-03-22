import { useState } from 'react'

const LANG_ICONS = {
  python: '🐍', javascript: '⚡', js: '⚡', jsx: '⚛️', typescript: '🔷', ts: '🔷',
  bash: '💻', shell: '💻', sh: '💻', cpp: '⚙️', c: '⚙️', java: '☕',
  json: '📦', html: '🌐', css: '🎨', sql: '🗄️', rust: '🦀', go: '🐹',
}

export default function CodeBlock({ code, lang }) {
  const [copied, setCopied] = useState(false)
  const icon = LANG_ICONS[lang?.toLowerCase()] || '📄'

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-xl overflow-hidden border border-kam-border my-3" style={{ background: '#02040e' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-kam-border"
        style={{ background: '#0c1228' }}>
        <div className="flex items-center gap-2">
          <span>{icon}</span>
          <span className="font-mono text-xs text-kam-accent uppercase tracking-widest">{lang || 'code'}</span>
        </div>
        <button onClick={copy}
          className="flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-md transition-all"
          style={{
            background: copied ? 'rgba(0,255,136,0.15)' : 'rgba(0,212,255,0.1)',
            color: copied ? '#00ff88' : '#00d4ff',
            border: `1px solid ${copied ? 'rgba(0,255,136,0.3)' : 'rgba(0,212,255,0.2)'}`,
          }}>
          {copied ? '✓ Copied!' : '⎘ Copy'}
        </button>
      </div>
      {/* Code */}
      <div className="overflow-x-auto">
        <pre className="p-4 text-sm leading-relaxed font-mono" style={{ color: '#e2e8f0', margin: 0 }}>
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}
