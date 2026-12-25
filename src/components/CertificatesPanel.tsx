import { useState } from 'react'
import { FiMaximize2 } from 'react-icons/fi'
import { profile } from '../profile'
import cx from '../assets/certificates/oracle-cx.jpg'
import scm from '../assets/certificates/oracle-scm.jpg'
import hcm from '../assets/certificates/oracle-hcm.jpg'
import erp from '../assets/certificates/oracle-erp.jpg'
import navigator from '../assets/certificates/oracle-navigator.jpg'

const foundation = (area: string, src: string) => ({
  area, src, date: 'May 15, 2025',
  title: 'Oracle Fusion Cloud Applications ' + area + ' Certified Foundations Associate',
  kind: 'Certification',
})

const credentials = [
  foundation('CX', cx), foundation('SCM', scm), foundation('HCM', hcm), foundation('ERP', erp),
  { area: 'Navigator', src: navigator, date: 'May 14, 2025', title: 'Oracle Cloud Success Navigator Essentials', kind: 'Certificate of completion' },
]

export default function CertificatesPanel() {
  const [current, setCurrent] = useState(credentials[0])
  return (
    <section className="text-slate-950">
      <p className="text-xs font-bold tracking-widest uppercase mb-3">Oracle University</p>
      <h2 className="text-3xl md:text-5xl font-black tracking-tight">Certificates</h2>
      <div className="flex flex-wrap gap-2 my-5" role="group" aria-label="Select a certificate">
        {credentials.map(c => (
          <button key={c.area} type="button" aria-pressed={c === current} onClick={() => setCurrent(c)}
            className="rounded-xl px-4 py-2 text-sm font-bold bg-white/70 hover:bg-white aria-pressed:bg-slate-950 aria-pressed:text-white cursor-pointer">
            {c.area}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-5 items-start">
        <div className="flex flex-col gap-3" aria-live="polite">
          <p className="text-sm font-medium">{current.kind} · {current.date}</p>
          <h3 className="font-bold text-xl leading-tight">{current.title}</h3>
          <p>{profile.name}</p>
          <a href={current.src} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-bold underline underline-offset-4">
            <FiMaximize2 /> Open original
          </a>
        </div>
        <a href={current.src} aria-label={'Open ' + current.area + ' certificate in a new tab'} target="_blank" rel="noreferrer"
          className="md:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden">
          <img key={current.src} className="w-full aspect-[1.295] object-contain" src={current.src} alt={current.title} />
        </a>
      </div>
    </section>
  )
}
