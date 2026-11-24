import Section from './Section.jsx'
import { skills } from '../data/profile.js'

export default function SkillsSection() {
  return (
    <Section title="Skills" id="skills">
      {skills.map((s) => (
        <div key={s.label}>
          <b>{s.label}:</b> {s.value}
        </div>
      ))}
    </Section>
  )
}
