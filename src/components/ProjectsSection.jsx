import { Link } from 'react-router-dom'
import Section from './Section.jsx'
import { projects } from '../data/projects.js'

export default function ProjectsSection() {
  return (
    <Section title="Projects" id="projects">
      {projects.map((p) => (
        <p key={p.title}>
          <b>{p.path ? <Link to={p.path}>{p.title}</Link> : <a href={p.href}>{p.title}</a>}</b>{' : '}
          {p.summary}
        </p>
      ))}
    </Section>
  )
}
