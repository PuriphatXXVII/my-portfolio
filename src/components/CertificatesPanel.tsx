import { useRef, useState } from 'react'
import { FiArrowLeft, FiMaximize2, FiX, FiZoomIn, FiZoomOut } from 'react-icons/fi'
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

export default function CertificatesPanel({ onBackToPortfolio }: { onBackToPortfolio: () => void }) {
  const viewer = useRef<HTMLDialogElement>(null)
  const [magnified, setMagnified] = useState(false)
  const openViewer = () => {
    setMagnified(false)
    viewer.current?.showModal()
  }
  const closeViewer = () => viewer.current?.close()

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
          <button type="button" onClick={openViewer} aria-haspopup="dialog"
            className="inline-flex self-start cursor-zoom-in items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800">
            <FiMaximize2 /> Enlarge certificate
          </button>
        </div>
        <button type="button" onClick={openViewer} aria-haspopup="dialog" aria-label={'Enlarge ' + current.area + ' certificate'}
          className="md:col-span-2 cursor-zoom-in bg-white rounded-2xl shadow-lg overflow-hidden">
          <img key={current.src} className="w-full aspect-[1.295] object-contain" src={current.src} alt={current.title} />
        </button>
      </div>

      <dialog ref={viewer} aria-label={current.area + ' certificate preview'}
        className="fixed inset-0 m-auto h-dvh w-screen max-w-none max-h-none bg-transparent text-white backdrop:bg-slate-950/90 backdrop:backdrop-blur-sm">
        <div className="flex flex-col h-full">
          <div className="flex items-center gap-2 px-3 sm:px-6 py-2 bg-slate-950/80">
            <button type="button" onClick={() => { closeViewer(); onBackToPortfolio() }}
              className="inline-flex items-center gap-2 text-sm font-semibold rounded-full px-3 py-3 cursor-pointer hover:bg-white/15">
              <FiArrowLeft size={18} /> Back to portfolio
            </button>
            <span className="hidden sm:block mx-auto text-sm font-medium text-slate-200">Oracle · {current.area}</span>
            <button type="button" aria-label={magnified ? 'Fit to screen' : 'Zoom in'}
              onClick={() => setMagnified(v => !v)}
              className="ml-auto sm:ml-0 rounded-full cursor-pointer p-3 hover:bg-white/15">
              {magnified ? <FiZoomOut size={21} /> : <FiZoomIn size={21} />}
            </button>
            <button type="button" aria-label="Close preview" onClick={closeViewer}
              className="inline-flex items-center gap-2 rounded-full cursor-pointer bg-white text-slate-950 p-3 text-sm font-bold sm:px-4">
              <FiX size={19} /><span className="hidden sm:inline">Close</span>
            </button>
          </div>
          <div key={String(magnified)} className="flex flex-1 min-h-0 overflow-auto overscroll-contain p-2 sm:p-4"
            onClick={event => { if (event.target === event.currentTarget) closeViewer() }}>
            <button type="button" aria-label={magnified ? 'Fit image' : 'Magnify image'}
              onClick={() => setMagnified(v => !v)}
              className={'m-auto shrink-0 ' + (magnified ? 'cursor-zoom-out' : 'cursor-zoom-in')}>
              <img src={current.src} alt={current.title}
                className={'rounded-lg max-w-none h-auto ' + (magnified
                  ? 'w-[min(200vw,230dvh)]'
                  : 'w-[min(calc(100vw-2rem),calc(129dvh-8.5rem))]')} />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
