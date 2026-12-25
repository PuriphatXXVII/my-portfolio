import { motion } from 'framer-motion'
import { FiArrowUpRight, FiAward, FiMapPin, FiMail } from 'react-icons/fi'
import myPhoto from '../assets/myphoto.jpg'
import type { CardType } from '../hooks/useCard'
import { profile } from '../profile'

interface HomeGridProps {
  setExpanded: (card: CardType) => void
}

const panels = [
  {
    id: 'about', label: 'About me', title: 'Computer Science', icon: FiMapPin,
    text: 'Bangkok University. ' + profile.educationStatus,
    color: 'bg-linear-to-br from-slate-100 via-slate-100 to-blue-100',
  },
  {
    id: 'certificates', label: 'Certificates', title: 'Oracle Cloud', icon: FiAward,
    text: 'Four Fusion Cloud certifications and a Success Navigator course certificate.',
    color: 'bg-linear-to-br from-orange-200 via-orange-300 to-amber-300',
  },
  {
    id: 'connect', label: 'Contact', title: 'Let’s connect', icon: FiMail,
    text: 'Based in Pathum Thani, Thailand. Reach me by email or on LinkedIn.',
    color: 'bg-linear-to-br from-yellow-200 to-yellow-300',
  },
] as const

const selectedWork = [
  ['SmartDesk AI', 'Support chat with citations'],
  ['Pixel Studio', 'AI design reviews'],
]

const card = 'group flex flex-col text-left rounded-[2rem] p-6 lg:p-8 cursor-pointer relative overflow-hidden focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-indigo-600'
const arrow = <FiArrowUpRight aria-hidden className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={22} />

export default function HomeGrid({ setExpanded }: HomeGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
      <motion.button
        layoutId="hero"
        onClick={() => setExpanded('hero')}
        className={card + ' @container md:col-span-3 lg:col-span-2 justify-between gap-7 text-white bg-linear-to-br from-blue-700 via-indigo-700 to-purple-700'}
      >
        <span aria-hidden className="absolute right-[-15%] top-[-40%] size-[90%] rounded-full bg-cyan-300/25 blur-3xl" />
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="size-2.5 rounded-full bg-emerald-300" /> Available for work
        </span>
        <span className="relative flex flex-col @md:flex-row gap-5 items-start @md:items-center justify-between">
          <img src={myPhoto} alt="Puriphat Srikamnoi" className="@md:order-last size-24 @md:size-[24cqw] rounded-full object-cover object-[center_20%] ring-4 ring-white/30" />
          <span className="font-extrabold tracking-[-0.045em] leading-[1.12] text-[clamp(1.25rem,8.45cqw,2.4rem)] @md:text-[6.3cqw]">
            {profile.roles.map(role => <span key={role} className="block">{role}</span>)}
          </span>
        </span>
        <span className="max-w-lg text-base text-blue-50 leading-relaxed">
          I build web apps and design prompts that help people check AI answers, compare jobs and review interfaces.
        </span>
        <span className="inline-flex self-start gap-2 items-center rounded-full bg-white text-indigo-800 font-bold px-5 py-3 text-sm">
          Explore my skills {arrow}
        </span>
      </motion.button>

      <motion.div
        layoutId="projects"
        className={card + ' md:col-span-3 lg:col-span-1 bg-linear-to-br from-slate-900 via-slate-900 to-indigo-950 text-white justify-between gap-6'}
      >
        <button onClick={() => setExpanded('projects')} className="flex flex-col gap-5 cursor-pointer text-left">
        <span className="flex justify-between items-center text-3xl font-bold tracking-tight">
          Projects {arrow}
        </span>
        <span className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
          {selectedWork.map(([name, purpose], index) => (
            <span key={name} className="flex items-start gap-3 border-t border-white/15 pt-4">
              <span className="font-mono text-sm text-indigo-300 pt-1">0{index + 1}</span>
              <span>
                <span className="block text-lg font-bold">{name}</span>
                <span className="text-sm text-slate-300">{purpose}</span>
              </span>
            </span>
          ))}
        </span>
        <span className="text-indigo-200 text-sm font-semibold">Browse all projects →</span>
        </button>
        <a href="?demo=pixel-studio" className="inline-flex self-start items-center gap-2 rounded-full bg-violet-200 hover:bg-white text-slate-950 px-4 py-2 font-bold text-sm">Try Pixel Studio {arrow}</a>
      </motion.div>

      {panels.map(({id, label, title, text, icon: Icon, color}) => (
        <motion.button key={id} layoutId={id} onClick={() => setExpanded(id)}
          className={card + ' gap-3 text-slate-950 ' + color}>
          <span className="flex items-center justify-between mb-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider"><Icon size={18} /> {label}</span>
            {arrow}
          </span>
          <span className="text-2xl lg:text-[1.7rem] font-extrabold leading-tight tracking-tight">{title}</span>
          <span className="text-base leading-relaxed text-slate-800">{text}</span>
        </motion.button>
      ))}
    </div>
  )
}
