export default function HeroImageCard() {
  return (
    <div className="relative w-full">
      
      {/* Floating BCAS Badge Card top right */}
      <div className="absolute -top-6 -right-4 z-20 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-3.5 shadow-xl flex items-center gap-3 max-w-[250px] transform hover:scale-105 transition-transform duration-300">
        <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-xl flex-shrink-0 text-amber-600 shadow-inner">
          🎖️
        </div>
        <div>
          <div className="font-mono-code text-[9px] font-bold text-amber-600 uppercase tracking-wider">
            BCAS Recognized
          </div>
          <div className="font-outfit font-bold text-xs text-slate-900 leading-tight">
            Syed Mehaboob
          </div>
          <div className="text-[10px] text-[#0070F3] font-semibold">
            Aviation Security Professional
          </div>
          <div className="text-[9px] text-slate-400">
            Hyderabad, India · RGIA
          </div>
        </div>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-3 sm:p-4 shadow-2xl relative overflow-hidden group">
        <div className="aspect-[4/5] rounded-2xl bg-gradient-to-b from-blue-50 to-slate-100 border border-blue-100/80 relative overflow-hidden shadow-inner">
          <img
            src="/images/profile.jpg"
            alt="Syed Mehaboob - Aviation Security Professional"
            className="w-full h-full object-cover object-[72%_18%] rounded-xl transition-transform duration-700 group-hover:scale-105"
          />

          {/* Subtle bottom gradient vignette accent */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none rounded-xl" />

          {/* Bottom badge overlay on image */}
          <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-white/40 shadow-lg flex items-center justify-between z-10">
            <div>
              <div className="font-outfit font-extrabold text-xs text-slate-900">
                Syed Mehaboob
              </div>
              <div className="font-mono-code text-[10px] text-[#0070F3] font-semibold">
                Air India Express · RGIA
              </div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Floating 4+ Years Badge right side */}
      <div className="absolute top-1/3 -right-4 z-20 bg-white/95 backdrop-blur-md border border-blue-100 rounded-2xl px-4 py-3 shadow-xl text-center transform hover:scale-105 transition-transform duration-300">
        <div className="font-outfit font-black text-2xl text-[#0070F3] leading-none mb-0.5">
          4+
        </div>
        <div className="font-mono-code text-[9px] font-bold text-slate-500 uppercase tracking-wider">
          Years<br />Aviation
        </div>
      </div>

    </div>
  )
}
