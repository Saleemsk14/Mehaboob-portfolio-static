import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, staggerItem } from '../utils/animations'
import SectionReveal, { SectionHeader } from './SectionReveal'
import TiltCard from './TiltCard'

const sims = [
  {
    company: 'Mastercard',
    title:   'Cybersecurity Virtual Experience Program',
    platform:'Forage',
    icon:    '💳',
    color:   '#d97706',
    tasks: [
      'Phishing simulation analysis and email threat identification practice.',
      'Simulated security risk assessment and vulnerability identification.',
      'Recommending mitigation strategies and security controls.',
      'Incident response reporting and documentation practice.',
    ],
  },
  {
    company: 'Telstra',
    title:   'Cybersecurity Job Simulation',
    platform:'Forage',
    icon:    '📡',
    color:   '#7c3aed',
    tasks: [
      'Simulated malware incident investigation methodology practice.',
      'Learning-based impact analysis and risk assessment exercises.',
      'Recommending mitigation steps and containment strategies.',
      'Post-incident review documentation and reporting practice.',
    ],
  },
]

export default function Simulations() {
  return (
    <SectionReveal id="simulations" className="relative py-24 overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">

        <SectionHeader
          badge="🧪&nbsp; Practice Labs"
          title="Simulations"
          highlight="& Practice"
        />

        {/* Disclaimer — prominent, clearly framed */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          className="mb-10 mt-4 max-w-3xl mx-auto premium-glass p-5 text-center"
          style={{ border: '1px solid rgba(245,158,11,0.22)', boxShadow: '0 4px 20px rgba(245,158,11,0.06)' }}
        >
          <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.8 }}>
            <span style={{ color: '#d97706', fontWeight: 700 }}>⚠️ Important Note: </span>
            These simulations are{' '}
            <span style={{ color: '#0F172A', fontWeight: 700 }}>learning-based virtual programs and not professional employment.</span>{' '}
            They are practice exercises offered through Forage for skill development.
          </p>
        </motion.div>

        {/* Cards with connector line on desktop */}
        <div className="relative">
          {/* Connector line between cards — desktop only */}
          <div
            className="hidden md:block absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ width: '40px', height: '2px', zIndex: 0 }}
          >
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(124,58,237,0.2), rgba(217,119,6,0.2))' }} />
          </div>

          <motion.div
            className="grid md:grid-cols-2 gap-8 relative z-10"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10%' }}
          >
            {sims.map((sim, idx) => (
              <motion.div
                key={sim.company}
                variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
              >
                <TiltCard maxTilt={5} className="h-full">
                  <motion.div
                    whileHover={{ y: -5, boxShadow: `0 14px 36px ${sim.color}15`, transition: { duration: 0.22 } }}
                    className="premium-glass p-7 group relative overflow-hidden h-full cursor-default"
                  >
                    <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `linear-gradient(to right,${sim.color},transparent)` }} />

                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `${sim.color}09`, border: `1px solid ${sim.color}22` }}
                      >
                        {sim.icon}
                      </div>
                      <div>
                        <h3 style={{ color: '#0F172A', fontSize: '1rem', fontWeight: 700, lineHeight: 1.35, fontFamily: "'Outfit', sans-serif" }}>{sim.company}</h3>
                        <p style={{ color: '#64748b', fontSize: '0.84rem', marginTop: '2px', lineHeight: 1.4 }}>{sim.title}</p>
                        <span
                          className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded-full mt-2.5 inline-block"
                          style={{ background: `${sim.color}10`, color: sim.color, border: `1px solid ${sim.color}22` }}
                        >
                          {sim.platform}
                        </span>
                      </div>
                    </div>

                    {/* Tasks — stagger */}
                    <motion.ul
                      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="space-y-2.5"
                    >
                      {sim.tasks.map((task, j) => (
                        <motion.li
                          key={j}
                          variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' } } }}
                          className="flex items-start gap-2.5"
                          style={{ color: '#64748b', fontSize: '0.83rem', lineHeight: 1.75 }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0" style={{ background: sim.color }} />
                          {task}
                        </motion.li>
                      ))}
                    </motion.ul>

                    <div className="mt-5 pt-4 text-[10px] font-bold tracking-widest uppercase" style={{ borderTop: `1px solid ${sim.color}14`, color: '#94a3b8' }}>
                      Practice Simulation — Not Employment
                    </div>
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
    </SectionReveal>
  )
}
