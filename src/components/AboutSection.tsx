import { profile } from '../profile'

export default function AboutSection() {
  return (
    <div className="text-gray-900">
      <p className="text-blue-700 uppercase tracking-widest font-bold text-xs mb-4">About me</p>
      <h2 className="text-4xl md:text-6xl font-black tracking-tight">{profile.name}</h2>
      <p className="text-gray-600 text-xl mt-3 font-semibold">{profile.roles.join(' & ')}</p>
      <div className="grid lg:grid-cols-5 gap-6 mt-8">
        <div className="lg:col-span-3 text-lg leading-relaxed space-y-5">
          <p>
            I build web applications with TypeScript, React and Python. I’m especially interested in how
            people check an AI response before acting on it.
          </p>
          <p>
            In SmartDesk AI, I built a chat widget that shows the documents behind an answer.
            In JobRadar AI, I flag job listings for a second look when two models disagree about the fit.
          </p>
          <h3 className="font-bold text-xl">Frontend development and UI design</h3>
          <p>
            For a transformer health assessment prototype for the Electricity Generating Authority
            of Thailand (EGAT), I designed and built screens for reviewing equipment records,
            checking health indicators and planning maintenance.
          </p>
        </div>
        <aside className="lg:col-span-2 rounded-3xl bg-white p-6 self-start">
          <h3 className="font-bold text-xl">Education</h3>
          <p className="mt-3 text-blue-700 font-semibold">Bangkok University</p>
          <p className="font-medium">B.Sc. in Computer Science</p>
          <p className="mt-1 text-gray-600">School of Information Technology and Innovation</p>
          <p className="mt-3 text-gray-600">2022 – 2026</p>
          <p className="mt-1">{profile.educationStatus}</p>
          <h3 className="mt-6 font-bold text-xl">Languages</h3>
          <p className="mt-2">Thai (native), English (fluent)</p>
        </aside>
      </div>
    </div>
  )
}
