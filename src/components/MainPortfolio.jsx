import { useState } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import AviationSecurity from './AviationSecurity'
import ExperienceTimeline from './ExperienceTimeline'
import CyberLearningJourney from './CyberLearningJourney'
import Certifications from './Certifications'
import Achievements from './Achievements'
import Education from './Education'
import Contact from './Contact'
import Footer from './Footer'
import ResumeModal from './ResumeModal'

export default function MainPortfolio() {
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <>
      <Navbar />
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <AviationSecurity />
        <ExperienceTimeline />
        <CyberLearningJourney />
        <Certifications />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  )
}
