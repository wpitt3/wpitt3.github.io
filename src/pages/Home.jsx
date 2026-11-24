import Page from '../components/Page.jsx'
import AboutSection from '../components/AboutSection.jsx'
import ProjectsSection from '../components/ProjectsSection.jsx'
import SkillsSection from '../components/SkillsSection.jsx'
import site from '../config/site.js'

export default function Home() {
  return (
    <Page home title={site.name} subtitle="Machine Learning / NLP Engineer, Software Developer">
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
    </Page>
  )
}
