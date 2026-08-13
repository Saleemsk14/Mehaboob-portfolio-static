import HeroImageCard from './HeroImageCard'

export default function Hero() {
  return (
    <section id="hero" className="pt-28 pb-20 relative overflow-hidden bg-gradient-to-b from-[#F0F7FF] via-[#E6F0FA] to-[#F8FAFC]">
      {/* Background ambient light rays */}
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Left Column - Exact match to screenshots */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Blue Pill Tag */}
            <div>
              <span className="badge-blue-pill">
                <span>✈️</span>
                <span>AVIATION SECURITY PROFESSIONAL</span>
              </span>
            </div>

            {/* Huge Title */}
            <div className="space-y-1">
              <h1 className="font-outfit text-5xl sm:text-7xl font-extrabold text-[#0F172A] tracking-tight uppercase leading-none">
                SYED
              </h1>
              <h1 className="font-outfit text-5xl sm:text-7xl font-extrabold text-[#0070F3] tracking-tight uppercase leading-none">
                MEHABOOB
              </h1>
            </div>

            {/* Sub-tags */}
            <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs text-slate-600 font-semibold pt-1">
              <span className="bg-blue-50 text-[#0284C7] border border-blue-100 px-3 py-1 rounded-md">
                Aviation Security
              </span>
              <span className="bg-cyan-50 text-cyan-700 border border-cyan-100 px-3 py-1 rounded-md">
                Cybersecurity Learner
              </span>
              <span className="text-slate-500 py-1">
                • &nbsp; Hyderabad, India
              </span>
            </div>

            {/* Paragraph */}
            <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed max-w-2xl">
              Aviation Security Professional with <strong className="text-slate-900 font-bold">4+ years of hands-on experience</strong> in airport security operations, BCAS compliance, and passenger safety management. Currently expanding into <strong className="text-[#0070F3] font-bold">Cybersecurity</strong> through self-directed labs, certifications, and structured training.
            </p>

            {/* Buttons Row - Exact match to screenshots */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#contact" className="btn-primary-blue">
                <span>✉️ Connect With Me</span>
              </a>
              <a href="#experience" className="btn-secondary-white">
                <span>➔ View Experience</span>
              </a>
              <a href="#certifications" className="btn-secondary-white">
                <span>↓ Download Resume</span>
              </a>
            </div>

            {/* 4 White Floating Stats Cards Row - Exact match to screenshots */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
                <div className="text-2xl mb-1">✈️</div>
                <div className="font-outfit text-2xl font-extrabold text-[#0070F3]">4+</div>
                <div className="font-mono-code text-[10px] font-bold text-slate-500 uppercase mt-0.5">Years Aviation<br />Security</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
                <div className="text-2xl mb-1">🔬</div>
                <div className="font-outfit text-2xl font-extrabold text-[#0070F3]">70+</div>
                <div className="font-mono-code text-[10px] font-bold text-slate-500 uppercase mt-0.5">Cyber Labs<br />Completed</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
                <div className="text-2xl mb-1">🏅</div>
                <div className="font-outfit text-2xl font-extrabold text-[#0070F3]">12</div>
                <div className="font-mono-code text-[10px] font-bold text-slate-500 uppercase mt-0.5">Security<br />Badges</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
                <div className="text-2xl mb-1">🏆</div>
                <div className="font-outfit text-2xl font-extrabold text-[#0070F3]">Top 10%</div>
                <div className="font-mono-code text-[10px] font-bold text-slate-500 uppercase mt-0.5">TryHackMe Global<br />Rank</div>
              </div>
            </div>

          </div>

          {/* Right Column Profile Image Card */}
          <div className="lg:col-span-5 flex justify-center pt-6 lg:pt-0">
            <div className="w-full max-w-sm">
              <HeroImageCard />
            </div>
          </div>

        </div>

        {/* Scroll indicator below hero */}
        <div className="flex flex-col items-center justify-center pt-16 text-center">
          <span className="font-mono-code text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">SCROLL</span>
          <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-[#0070F3] rounded-full animate-bounce" />
          </div>
        </div>

      </div>
    </section>
  )
}
