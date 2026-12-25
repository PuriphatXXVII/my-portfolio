import CertificatesPanel from './CertificatesPanel'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { profile } from '../profile'
import { FaLinkedinIn, FaEnvelope, FaGithub } from 'react-icons/fa'
import myPhoto from '../assets/myphoto.jpg'
import TechScroller from './TechScroller'
import ProjectsSection from './ProjectsSection'
import AboutSection from './AboutSection'
import ConnectSection from './ConnectSection'
import type { CardType } from '../hooks/useCard'

interface ModalProps {
  expanded: CardType;
  closeCard: () => void;
}

// === HeroPanel — รูปลอยขวาบน + intro + tech stack ===
function HeroPanel() {
  return (
    <div className="text-white text-left">
      <div className="flex flex-col-reverse sm:flex-row gap-6 items-start sm:items-center mt-10">
        <div className="flex-1">
          <p className="text-blue-100 font-semibold mb-3">{profile.name}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-5 tracking-tight">
            {profile.roles.map(role => <span className="block" key={role}>{role}</span>)}
          </h2>
          <p className="text-base md:text-lg mb-6 max-w-xl leading-relaxed">
            I work with React, TypeScript and Python. In SmartDesk AI, I built a chat widget
            that cites the source of each answer. In JobRadar AI, I designed prompts that
            explain in Thai how a job matches a candidate’s skills.
          </p>
          <a href={profile.github} target="_blank" rel="noreferrer"
            className="inline-block bg-white text-blue-700 font-bold px-6 py-3 rounded-full hover:bg-blue-50">
            View GitHub →
          </a>
        </div>
        <img src={myPhoto} alt={profile.name}
          className="size-28 sm:size-40 lg:size-56 rounded-full object-cover object-[center_20%] border-4 border-white/20" />
      </div>
      <div className="mt-10 bg-blue-900/50 rounded-3xl p-5 md:p-8">
        <TechScroller />
      </div>
    </div>
  )
}

export default function ExpandedModal({ expanded, closeCard }: ModalProps) {
  // ESC ปิด + lock body scroll
  useEffect(() => {
    if (!expanded) return
    const onKey = (e: KeyboardEvent) => {
      // A native dialog handles its own Escape and restores focus to the preview.
      if (e.key === 'Escape' && !e.repeat && !e.defaultPrevented && !document.querySelector('dialog[open]')) closeCard()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [expanded, closeCard])

  // คำนวณ background สีจากการ์ดที่กด (ต้องตรงกับ HomeGrid เพื่อให้ layoutId morph เนียน)
  const bgClass =
    expanded === 'hero' ? 'bg-linear-to-br from-blue-700 via-indigo-700 to-purple-700' :
    expanded === 'projects' ? 'bg-gray-900' :
    expanded === 'about' ? 'bg-gray-100' :
    expanded === 'connect' ? 'bg-yellow-300' :
    expanded === 'certificates' ? 'bg-linear-to-br from-amber-400 via-orange-400 to-amber-500' : ''

  const lightContent = expanded === 'about' || expanded === 'connect' || expanded === 'certificates'

  return (
    <AnimatePresence>
      {expanded && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center p-3 md:p-8 pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCard}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm pointer-events-auto"
          />

          <motion.div
            key={expanded}
            layoutId={expanded}
            exit={{ opacity: 0 }}
            className={`relative w-full max-w-5xl max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-4xl md:rounded-[2.5rem] p-6 md:p-10 lg:p-14 scrollbar-none [&::-webkit-scrollbar]:hidden flex flex-col shadow-2xl pointer-events-auto ${bgClass}`}
          >
            {/* === Top-right controls === */}
            <div className="absolute top-5 right-5 md:top-6 md:right-6 flex items-center gap-2.5 z-50">
              {expanded === 'hero' && (
                <>
                  <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" className="w-9 h-9 md:w-10 md:h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md transition shadow-sm">
                    <FaLinkedinIn size={16} />
                  </a>
                  <a href={'mailto:' + profile.email} aria-label="Email" className="w-9 h-9 md:w-10 md:h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md transition shadow-sm">
                    <FaEnvelope size={16} />
                  </a>
                  <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer" className="w-9 h-9 md:w-10 md:h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md transition shadow-sm">
                    <FaGithub size={16} />
                  </a>
                </>
              )}
              <button
                onClick={closeCard}
                aria-label="Close"
                className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition shadow-sm ${
                  lightContent
                    ? 'bg-black/10 hover:bg-black/20 text-gray-900'
                    : 'bg-black/20 hover:bg-black/40 text-white'
                } ${expanded === 'hero' ? 'ml-1' : ''}`}
              >
                ✕
              </button>
            </div>

            <div className="pt-8 md:pt-5">
              {expanded === 'hero' && <HeroPanel />}
              {expanded === 'projects' && <ProjectsSection />}
              {expanded === 'about' && <AboutSection />}
              {expanded === 'connect' && <ConnectSection />}
              {expanded === 'certificates' && <CertificatesPanel onBackToPortfolio={closeCard} />}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
