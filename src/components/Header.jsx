import site from '../config/site.js'

// `github` replaces the profile Github link with a project repo on project pages.
export default function Header({ title, subtitle, github, showContact = true }) {
  const links = site.links.map((l) =>
    l.label === 'Github' && github ? { ...l, href: github } : l
  )
  return (
    <div className="header">
      <h1><b>{title}</b></h1>
      {subtitle && <h2><b>{subtitle}</b></h2>}
      {showContact && (
        <h2>
          <b>
            {links.map((l) => (
              <a key={l.label} href={l.href}>{l.label}{' '}</a>
            ))}
          </b>
        </h2>
      )}
    </div>
  )
}
