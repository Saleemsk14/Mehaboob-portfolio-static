import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import AviationSecurity from './AviationSecurity'
import ExperienceTimeline from './ExperienceTimeline'
import CyberLearningJourney from './CyberLearningJourney'
import Skills from './Skills'
import Certifications from './Certifications'
import Achievements from './Achievements'
import Education from './Education'
import Contact from './Contact'
import Footer from './Footer'

export default function MainPortfolio() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <AviationSecurity />
        <ExperienceTimeline />
        <CyberLearningJourney />
        <Skills />
        <Certifications />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
