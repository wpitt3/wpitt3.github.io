export default function CodeBlock({ children }) {
  return (
    <div className="code">
      <pre><code>{children}</code></pre>
    </div>
  )
}
