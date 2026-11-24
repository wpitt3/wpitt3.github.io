export default function Section({ title, id, children }) {
  return (
    <div className="content">
      {title && <h2 id={id} className="content-subhead">{title}</h2>}
      {children}
    </div>
  )
}
