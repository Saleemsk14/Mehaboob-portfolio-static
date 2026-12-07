import { useState } from 'react'
import { SITE_CONFIG } from '../config/site'

export default function HeroImageCard() {
  const [imgSrc, setImgSrc] = useState(SITE_CONFIG.profileImage)

  return (
    <div className="relative max-w-[300px] sm:max-w-[360px] lg:max-w-[400px] mx-auto lg:mx-0 py-2">
      {/* Subtle 3D Layered Offset Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-2 -rotate-3 rounded-3xl bg-gradient-to-br from-[#0070F3]/20 via-sky-100 to-amber-100/70 border border-blue-200/70 shadow-sm pointer-events-none"
      />

      {/* Main Clean Portrait Frame (No Overlay Covering Photo) */}
      <div className="relative bg-white border border-slate-200 rounded-3xl p-2.5 sm:p-3 shadow-[0_22px_50px_-14px_rgba(15,23,42,0.2)] transition-transform duration-500 hover:-translate-y-1 group">
        <div className="aspect-square rounded-2xl bg-slate-100 overflow-hidden border border-slate-200/70">
          <img
            src={imgSrc}
            onError={() => {
              if (imgSrc !== '/images/profile-placeholder.svg') {
                setImgSrc('/images/profile-placeholder.svg')
              }
            }}
            alt="Syed Mehaboob — Aviation Security Professional at Air India"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        {/* Clean Caption Strip Below Image */}
        <div className="pt-2.5 px-1.5 pb-0.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="font-outfit text-sm font-bold text-[#0F172A] truncate">
              Syed Mehaboob
            </div>
            <div className="font-mono-code text-xs text-slate-500 truncate">
              RGIA · Hyderabad
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-[#0070F3] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Air India · BCAS</span>
          </span>
        </div>
      </div>
    </div>
  )
}
