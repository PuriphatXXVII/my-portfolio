import { useState } from 'react'
import { FiArrowLeft, FiArrowUpRight, FiCheck, FiRotateCcw } from 'react-icons/fi'
import screenshot from '../assets/Pixelstudio/Criticloop2.jpg'
import comparison from '../assets/Pixelstudio/Modelbattle1.jpg'

// Reproduce the pricing-card fixtures and scoring rule from Pixel Studio web/lib/battle.ts.
// These are example layouts, never a ranking of real AI models.
const common = ['Unlimited projects', 'Priority support', 'Analytics dashboard']
const samples = [
  { name: 'Rose', color: 'bg-rose-400', features: ['Unlimited projects', 'Priority 24/7 support', 'Advanced analytics dashboard', 'Full REST + webhook API access', 'Custom domains & SSO'] },
  { name: 'Amber', color: 'bg-amber-300', features: [...common, 'Team seats'] },
  { name: 'Teal', color: 'bg-teal-300', features: [...common, 'API access', 'Team seats'] },
  { name: 'Mint', color: 'bg-emerald-300', features: [...common, 'API access'] },
]

export default function PixelDemo() {
  const [battle, setBattle] = useState(false)
  const [revised, setRevised] = useState(false)
  const [selected, setSelected] = useState(0)
  const [name, setName] = useState('Starter')
  const [price, setPrice] = useState('19')
  const [action, setAction] = useState('Get started')
  const sample = samples[selected]
  const features = battle ? sample.features : samples[3].features
  const score = battle ? Math.min(9, 4 + features.length) : revised ? 8 : 6
  const field = 'w-full mt-1 rounded-lg border border-white/20 bg-slate-950 px-3 py-2 text-white text-base focus:outline-violet-300'
  const toggle = 'cursor-pointer rounded-xl text-sm font-bold p-3 text-slate-300 aria-pressed:bg-violet-300 aria-pressed:text-slate-950 hover:bg-white/10'
  return (
    <main className="min-h-screen bg-[#0c0d15] text-slate-100">
      <div className="max-w-5xl mx-auto px-5 md:px-10 py-7">
        <nav className="flex justify-between gap-4 text-sm font-semibold text-violet-200">
          <a className="flex items-center gap-2 hover:underline" href="./"><FiArrowLeft />Portfolio</a>
          <a className="flex items-center gap-2 hover:underline" href="https://github.com/PuriphatXXVII/pixel-studio/tree/main/web">Original code <FiArrowUpRight /></a>
        </nav>
        <header className="mt-9 mb-6">
          <p className="text-sm font-semibold text-violet-300">Interactive sample</p>
          <h1 className="font-black text-4xl md:text-5xl tracking-tight my-3">Pixel Studio</h1>
          <p className="max-w-2xl text-slate-300 leading-relaxed">
            Edit a pricing card, review a revision or compare four layouts. This browser demo uses
            example templates and simulated scores. It runs locally without AI calls or API keys.
          </p>
        </header>
        <div className="grid md:grid-cols-2 gap-5">
          <section className="rounded-3xl p-5 md:p-7 bg-white/5 border border-white/10">
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-black/30">
              <button className={toggle} aria-pressed={!battle} onClick={() => setBattle(false)}>Critic loop</button>
              <button className={toggle} aria-pressed={battle} onClick={() => setBattle(true)}>Model battle</button>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-sm text-slate-300">
              <label className="col-span-2">Plan name
                <input className={field} value={name} maxLength={24} onChange={e => setName(e.target.value)} />
              </label>
              <label>USD / mo
                <input className={field} value={price} inputMode="numeric" onChange={e => setPrice(e.target.value.replace(/[^0-9]/g, '').slice(0,4))} />
              </label>
              <label className="col-span-3">Button text
                <input className={field} value={action} maxLength={26} onChange={e => setAction(e.target.value)} />
              </label>
            </div>
            {battle ? (
              <div className="mt-6">
                <h2 className="text-lg font-bold">Compare variants</h2>
                <p className="mt-1 text-sm text-slate-300">The sample gives four base points plus one per feature, up to nine. These scores measure feature count only.</p>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {samples.map((item, i) => (
                    <button key={item.name} aria-pressed={selected === i} onClick={() => setSelected(i)}
                      className="rounded-xl bg-black/20 p-3 text-sm flex gap-2 items-center cursor-pointer border border-white/10 aria-pressed:border-violet-300">
                      <span className={'size-2 rounded-full ' + item.color} />{item.name}
                      <span className="ml-auto">{Math.min(9, 4 + item.features.length)}/10</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-6">
                <h2 className="text-lg font-bold">{revised ? '02  /  Revision' : '01  /  First draft'}</h2>
                <p className="text-slate-300 text-sm mt-2 mb-4" aria-live="polite">
                  {revised ? 'The brighter button and extra space make the action stand out. The sample now meets the 8/10 target.' : 'The action blends into the card. Increase the contrast and add space above the button.'}
                </p>
                <button onClick={() => setRevised(!revised)} className="flex items-center gap-2 rounded-xl bg-violet-300 text-slate-950 py-3 px-5 font-bold cursor-pointer hover:bg-violet-200">
                  {revised ? <><FiRotateCcw /> Show first draft</> : <>Apply feedback <FiArrowUpRight /></>}
                </button>
              </div>
            )}
          </section>
          <section className="bg-linear-to-br from-violet-200 via-slate-100 to-indigo-200 rounded-3xl p-5 md:p-8 flex flex-col text-slate-950">
            <div className="flex justify-between text-sm font-bold mb-6 gap-3" aria-live="polite">
              <span>{battle ? sample.name + ' variant' : 'Card preview'}</span><span>Sample score {score}/10</span>
            </div>
            <div className="m-auto w-full max-w-xs bg-[#15151d] rounded-3xl p-6 text-white shadow-2xl [overflow-wrap:anywhere]">
              <p className="text-slate-300 font-medium">{name.trim() || 'Starter'}</p>
              <p className="font-bold text-4xl mt-2">${price || '0'}<span className="font-normal text-base text-slate-300"> / mo</span></p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {features.map(feature => <li className="flex gap-2 items-start" key={feature}><FiCheck className="mt-1 text-emerald-300 shrink-0"/>{feature}</li>)}
              </ul>
              <div className={'rounded-xl text-center font-bold ' + (battle || revised ? 'mt-7 py-3 px-2 text-slate-950 ' + (battle ? sample.color : 'bg-rose-400') : 'mt-2 p-2 text-slate-300 bg-slate-700')}>
                {action.trim() || 'Get started'}
              </div>
            </div>
            <p className="text-center text-xs text-slate-600 mt-6">Design preview only</p>
          </section>
        </div>
        <section className="mt-10 mb-8">
          <h2 className="font-bold text-2xl">Inside the original app</h2>
          <p className="text-sm text-slate-300 mt-2">In the full application, Playwright renders the design and a vision model reviews the screenshot. Open a capture to inspect the results.</p>
          <div className="grid sm:grid-cols-2 mt-5 gap-5">
            {[screenshot, comparison].map((src,i) => <a key={src} href={src} target="_blank" rel="noreferrer"><img className="rounded-xl w-full" src={src} alt={i ? 'Original model battle' : 'Original screenshot review'} /></a>)}
          </div>
        </section>
      </div>
    </main>
  )
}
