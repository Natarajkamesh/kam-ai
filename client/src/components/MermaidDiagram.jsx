import { useEffect, useRef, useState } from 'react'

let mermaidLoaded = false

async function ensureMermaid() {
  if (mermaidLoaded) return window._mermaid
  const m = await import('mermaid')
  m.default.initialize({
    startOnLoad: false,
    theme: 'dark',
    themeVariables: {
      primaryColor: '#00d4ff',
      primaryTextColor: '#e2e8f0',
      primaryBorderColor: '#1e2d5a',
      lineColor: '#00d4ff',
      secondaryColor: '#111a35',
      tertiaryColor: '#0c1228',
      background: '#050813',
      mainBkg: '#111a35',
      nodeBorder: '#00d4ff',
      clusterBkg: '#0c1228',
      titleColor: '#00d4ff',
      edgeLabelBackground: '#111a35',
      attributeBackgroundColorEven: '#0c1228',
      attributeBackgroundColorOdd: '#111a35',
    },
    flowchart: { curve: 'basis', padding: 20 },
    securityLevel: 'loose',
  })
  window._mermaid = m.default
  mermaidLoaded = true
  return m.default
}

export default function MermaidDiagram({ code }) {
  const ref = useRef(null)
  const [error, setError] = useState(null)
  const [svg, setSvg] = useState('')

  useEffect(() => {
    let cancelled = false
    async function render() {
      try {
        const m = await ensureMermaid()
        const id = 'mermaid-' + Math.random().toString(36).slice(2)
        const { svg } = await m.render(id, code.trim())
        if (!cancelled) setSvg(svg)
      } catch (e) {
        if (!cancelled) setError(e.message)
      }
    }
    render()
    return () => { cancelled = true }
  }, [code])

  if (error) return (
    <div className="mermaid-container">
      <p className="text-xs text-red-400 font-mono">Diagram parse error: {error}</p>
      <pre className="text-xs text-kam-muted mt-2 text-left overflow-x-auto">{code}</pre>
    </div>
  )

  if (!svg) return (
    <div className="mermaid-container flex items-center justify-center gap-3 h-24">
      <div className="w-4 h-4 rounded-full border-2 border-kam-accent border-t-transparent animate-spin" />
      <span className="text-xs text-kam-muted">Rendering diagram...</span>
    </div>
  )

  return (
    <div className="mermaid-container">
      <div className="text-xs text-kam-accent mb-3 font-mono tracking-wider flex items-center gap-2">
        <span>◈</span> DIAGRAM
      </div>
      <div ref={ref} dangerouslySetInnerHTML={{ __html: svg }}
        style={{ display: 'flex', justifyContent: 'center', maxWidth: '100%', overflowX: 'auto' }} />
    </div>
  )
}
