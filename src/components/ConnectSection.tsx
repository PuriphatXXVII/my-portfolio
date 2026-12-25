import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { profile } from '../profile'

export default function ConnectSection() {
  return (
    <div className="text-gray-900">
      <p className="text-yellow-900 text-xs font-bold tracking-[.22em] uppercase mb-4">Get in touch</p>
      <h2 className="text-4xl md:text-6xl font-black tracking-tight">Let’s connect.</h2>
      <p className="text-lg mt-4 max-w-xl leading-relaxed">
        I’m based in Pathum Thani, Thailand, and looking for {profile.roles.join(' and ')} roles.
        Email me about an opening or connect with me on LinkedIn.
      </p>
      <div className="grid gap-3 mt-8 max-w-xl">
        {[
          { label: profile.email, href: 'mailto:' + profile.email, icon: FaEnvelope },
          { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn },
          { label: 'GitHub', href: profile.github, icon: FaGithub },
        ].map(({ label, href, icon: Icon }) => (
          <a key={href} href={href} target={href.startsWith('https') ? '_blank' : undefined}
            rel="noreferrer" className="flex items-center gap-3 bg-white rounded-2xl px-4 py-4 font-bold hover:bg-yellow-50 shadow-sm">
            <Icon className="shrink-0" size={20} />
            <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
            <FiArrowUpRight className="ml-auto shrink-0" />
          </a>
        ))}
      </div>
    </div>
  )
}
