const marqueeItems = [
  'Air India Ground Services Ltd.',
  'Vistara Airlines (TATA SIA)',
  'IndiGo Airlines',
  'Bureau of Civil Aviation Security (BCAS)',
  'Rajiv Gandhi Intl Airport (RGIA)',
  'TryHackMe Top 10% Global Rank',
  'Microsoft BlueHat India',
  'Wings India 2026 Representative',
]

export default function MarqueeBanner() {
  return (
    <div className="bg-[#0A0807] border-y border-white/10 py-3.5 overflow-hidden relative">
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {/* Double the list for infinite seamless loop */}
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="font-serif-editorial italic text-[#D4A367] text-base tracking-wide">
              {item}
            </span>
            <span className="text-[#C86A4B] text-xs font-mono-tag">◆</span>
          </div>
        ))}
      </div>
    </div>
  )
}
