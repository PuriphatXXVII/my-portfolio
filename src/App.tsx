import HomePage from './pages/HomePage'
import PixelDemo from './components/PixelDemo'

export default function App() {
  const demo = new URLSearchParams(window.location.search).get('demo')
  return demo === 'pixel-studio' ? <PixelDemo /> : <HomePage />
}
