import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import MermaidDiagram from './MermaidDiagram'
import CodeBlock from './CodeBlock'

export default function MarkdownRenderer({ content }) {
  return (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children, ...props }) {
            const lang = (className || '').replace('language-', '')
            const code = String(children).replace(/\n$/, '')
            if (inline) return <code className="bg-kam-accent/10 border border-kam-accent/20 px-1.5 py-0.5 rounded text-kam-green font-mono text-sm">{code}</code>
            if (lang === 'mermaid') return <MermaidDiagram code={code} />
            return <CodeBlock code={code} lang={lang} />
          },
          pre({ children }) { return <>{children}</> },
          h1: ({ children }) => <h1 className="font-display text-xl font-bold text-kam-accent mt-4 mb-2 tracking-wide">{children}</h1>,
          h2: ({ children }) => <h2 className="font-display text-lg font-bold text-kam-accent mt-3 mb-2 border-b border-kam-accent/20 pb-1">{children}</h2>,
          h3: ({ children }) => <h3 className="font-semibold text-kam-purple mt-2 mb-1">{children}</h3>,
          strong: ({ children }) => <strong className="font-bold text-kam-accent">{children}</strong>,
          em: ({ children }) => <em className="text-kam-green italic">{children}</em>,
          blockquote: ({ children }) => (
            <div className="border-l-2 border-kam-accent pl-4 my-2 text-kam-muted italic bg-kam-accent/5 rounded-r-lg py-2 pr-2">
              {children}
            </div>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-3 rounded-xl border border-kam-border">
              <table className="w-full text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="bg-kam-accent/15 px-4 py-2 border border-kam-border text-kam-accent font-semibold text-left">{children}</th>,
          td: ({ children }) => <td className="px-4 py-2 border border-kam-border text-kam-text">{children}</td>,
          ul: ({ children }) => <ul className="list-none space-y-1 my-2 pl-2">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-6 space-y-1 my-2">{children}</ol>,
          li: ({ children }) => (
            <li className="flex items-start gap-2 text-kam-text">
              <span className="text-kam-accent mt-1 flex-shrink-0 text-xs">▸</span>
              <span>{children}</span>
            </li>
          ),
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer"
              className="text-kam-accent underline hover:text-white transition-colors">
              {children}
            </a>
          ),
          hr: () => <div className="neon-line my-4" />,
          p: ({ children }) => <p className="text-kam-text leading-relaxed mb-2">{children}</p>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
