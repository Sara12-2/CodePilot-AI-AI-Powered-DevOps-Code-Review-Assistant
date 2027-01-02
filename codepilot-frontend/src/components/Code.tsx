const pattern = /(\/\/.*$|'[^']*'|\b(?:import|from|export|default|const|await|async|if|return|function|type)\b)/g

// Very small highlighter for the demo. Swap for Shiki when you show real files.
export default function Code({ text }: { text: string }) {
  return (
    <>
      {text.split(pattern).map((part, i) => {
        if (i % 2 === 0) return part
        const kind = part.startsWith('//') ? 'tok-c' : part.startsWith("'") ? 'tok-s' : 'tok-k'
        return <span key={i} className={kind}>{part}</span>
      })}
    </>
  )
}
