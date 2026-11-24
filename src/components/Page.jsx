import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from './Header.jsx'

// Wraps every page so the header (title + Github links) is always present.
export default function Page({ title, subtitle, github, showContact, home = false, children }) {
  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <div id="main">
      <Header title={title} subtitle={subtitle} github={github} showContact={showContact} />
      {!home && (
        <div className="content back-link">
          <Link to="/">&larr; Back to home</Link>
        </div>
      )}
      {children}
      <div className="footer" />
    </div>
  )
}
