import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa'
import Navbar from '../components/Navbar'
import HomeGrid from '../components/HomeGrid'
import ExpandedModal from '../components/ExpandedModal'
import { useCard } from '../hooks/useCard'
import { profile } from '../profile'

export default function HomePage() {
  const { expanded, setExpanded, closeCard } = useCard()

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar active={expanded} onNavigate={setExpanded} />
      <main className="px-4 md:pl-32 md:pr-8 xl:px-32 pb-28 md:pb-8">
        <div className="max-w-6xl mx-auto">
          <header className="flex items-center justify-between flex-wrap gap-4 py-7 md:py-10">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">{profile.name}</h1>
            <div className="flex gap-5 font-semibold text-sm text-slate-700">
              <a href={profile.github} className="inline-flex items-center gap-2 hover:text-blue-700"><FaGithub />GitHub</a>
              <a href={profile.linkedin} className="inline-flex items-center gap-2 hover:text-blue-700"><FaLinkedinIn />LinkedIn</a>
              <a href={'mailto:' + profile.email} className="inline-flex items-center gap-2 hover:text-blue-700"><FaEnvelope />Email</a>
            </div>
          </header>
          <HomeGrid setExpanded={setExpanded} />
          <footer className="flex flex-wrap justify-between gap-3 text-slate-600 text-sm py-7">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <a className="hover:underline" href={'mailto:' + profile.email}>{profile.email}</a>
          </footer>
        </div>
      </main>
      <ExpandedModal expanded={expanded} closeCard={closeCard} />
    </div>
  )
}
