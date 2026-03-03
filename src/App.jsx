import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import BrokenSection from './components/BrokenSection'

function App() {
    const lenisRef = useRef(null)

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            smoothWheel: true,
        })
        lenisRef.current = lenis

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
        }
    }, [])

    return (
        <main className="min-h-screen bg-brand-bg">
            <BrokenSection />
        </main>
    )
}

export default App
