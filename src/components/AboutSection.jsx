import Section from './Section.jsx'
import { about } from '../data/profile.js'

export default function AboutSection() {
  return (
    <Section title="About me" id="about-me">
      <p>{about}</p>
    </Section>
  )
}
