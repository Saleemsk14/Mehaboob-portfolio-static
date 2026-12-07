export default function Education() {
  return (
    <section id="education" className="py-10 sm:py-12 lg:py-14 bg-white border-t border-slate-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="badge-blue-pill mb-3 inline-flex">
            <span>🎓</span>
            <span>ACADEMIC BACKGROUND</span>
          </span>
          <h2 className="section-heading">
            Education &amp; <span className="text-[#0070F3]">Foundation</span>.
          </h2>
        </div>

        <div className="portfolio-card-light border-blue-200 bg-blue-50/20 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0070F3] text-white flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 shadow-md">
              🎓
            </div>
            <div>
              <span className="font-mono-code text-xs font-bold text-[#0070F3] uppercase tracking-wider block mb-1">Undergraduate Degree</span>
              <h3 className="font-outfit text-lg sm:text-xl font-bold text-[#0F172A] mb-1">Bachelor of Commerce (B.Com)</h3>
              <p className="font-mono-code text-xs sm:text-sm font-semibold text-slate-600 mb-3">Dr. B.R. Ambedkar Open University, Hyderabad</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Comprehensive academic background in Business Administration, Financial Accounting, Business Law, Economics, and Risk Management.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Business Administration', 'Financial Accounting', 'Business Law', 'Economics', 'Risk Management'].map(s => (
                  <span key={s} className="font-mono-code text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-1 rounded-md shadow-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
