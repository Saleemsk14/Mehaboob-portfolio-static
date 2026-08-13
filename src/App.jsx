import { useState } from 'react'
import IntroAnimation from './components/IntroAnimation'
import MainPortfolio from './components/MainPortfolio'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] min-h-screen selection:bg-blue-500 selection:text-white">
      {showIntro ? (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      ) : (
        <MainPortfolio />
      )}
    </div>
  )
}
