import { useState } from 'react'

// Small icon next to a team name. If public/resources/crests/<slug>.png exists it is
// shown; otherwise a coloured badge with the team's initials, colour derived from its name.
export const teamSlug = (name) =>
  name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function initials(name) {
  const words = name.replace(/\b(FC|AFC|CF|SC|AC|AS|SS|US|1\.)\b/g, '').trim().split(/[\s-]+/).filter(Boolean)
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase()
  return words.slice(0, 3).map((w) => w[0]).join('').toUpperCase()
}

function hue(name) {
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360
  return h
}

export default function TeamIcon({ name }) {
  const [crestFailed, setCrestFailed] = useState(false)
  if (!crestFailed) {
    return (
      <img
        className="team-icon"
        src={`/resources/crests/${teamSlug(name)}.png`}
        alt=""
        onError={() => setCrestFailed(true)}
      />
    )
  }
  return (
    <span className="team-icon team-badge" style={{ '--hue': hue(name) }} aria-hidden="true">
      {initials(name)}
    </span>
  )
}
