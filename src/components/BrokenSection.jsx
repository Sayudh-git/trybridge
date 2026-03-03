import { useRef, useEffect, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

/* ═══════════════════════════════════════════════════
   Animated Counter
   Numbers in Playfair Display bold, % in Geist superscript
   ═══════════════════════════════════════════════════ */
function Counter({ target, suffix = '%' }) {
    const [display, setDisplay] = useState(0)
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-10% 0px' })

    useEffect(() => {
        if (!inView) return
        const controls = animate(0, target, {
            type: 'spring',
            bounce: 0,
            duration: 1.5,
            onUpdate(v) {
                setDisplay(Math.round(v))
            },
        })
        return () => controls.stop()
    }, [inView, target])

    return (
        <span ref={ref} className="leading-none tracking-tight block" style={{ color: '#E8E8F0' }}>
            <span className="font-serif font-bold">{display}</span>
            <span className="font-sans font-extralight align-super" style={{ fontSize: '45%' }}>{suffix}</span>
        </span>
    )
}

/* ═══════════════════════════════════════════════════
   Framework Pipeline — Sequential animated reveal
   STRATEGY → line → EXECUTION → line → RESULTS
   ═══════════════════════════════════════════════════ */
function FrameworkPipeline() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-15% 0px' })

    const words = ['STRATEGY', 'EXECUTION', 'RESULTS']
    const wordDelays = [0, 0.9, 1.8]
    const lineDelays = [0.4, 1.3]

    return (
        <div ref={ref} className="relative inline-flex items-center gap-0 mt-8 md:mt-0">
            {words.map((word, i) => (
                <div key={word} className="flex items-center">
                    {/* Word */}
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.4, delay: wordDelays[i], ease: 'easeOut' }}
                        className="font-sans text-brand-subtext text-[10px] sm:text-xs font-light uppercase whitespace-nowrap"
                        style={{ letterSpacing: '0.2em' }}
                    >
                        {word}
                    </motion.span>

                    {/* Connector line (between words only) */}
                    {i < words.length - 1 && (
                        <div className="mx-2 sm:mx-4 relative" style={{ width: 36, height: 1 }}>
                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                                transition={{ duration: 0.5, delay: lineDelays[i], ease: [0.22, 1, 0.36, 1] }}
                                style={{ originX: 0, background: '#3D1F8C' }}
                                className="absolute inset-0 h-px"
                            />
                        </div>
                    )}
                </div>
            ))}

            {/* Violet underline beneath the entire row */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
                className="absolute -bottom-3 left-0 right-0 h-[1.5px] bg-brand-accent/60"
            />
        </div>
    )
}

/* ═══════════════════════════════════════════════════
   Ambient Background Glow (Premium Graphic Element)
   ═══════════════════════════════════════════════════ */
function AmbientBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 mix-blend-screen opacity-60">
            {/* Subtle Faded Dot Grid */}
            <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                    backgroundImage: 'radial-gradient(#E8E8F0 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                    maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 80%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 80%)',
                }}
            />

            {/* Top Left Deep Violet Orb */}
            <motion.div
                animate={{
                    x: ['0%', '15%', '0%'],
                    y: ['0%', '20%', '0%'],
                    scale: [1, 1.1, 1],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-[30%] -left-[10%] w-[70vw] h-[70vw] rounded-full blur-[120px] md:blur-[160px]"
                style={{ background: 'radial-gradient(circle, rgba(61, 31, 140, 0.4) 0%, transparent 60%)' }}
            />
            {/* Bottom Right Accent Orb */}
            <motion.div
                animate={{
                    x: ['0%', '-10%', '0%'],
                    y: ['0%', '-15%', '0%'],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute top-[40%] -right-[10%] w-[60vw] h-[60vw] rounded-full blur-[140px] md:blur-[180px]"
                style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.25) 0%, transparent 70%)' }}
            />
        </div>
    )
}

/* ═══════════════════════════════════════════════════
   Main Section
   ═══════════════════════════════════════════════════ */
export default function BrokenSection() {
    const sectionRef = useRef(null)

    // Act 1 headline trigger
    const act1Ref = useRef(null)
    const act1InView = useInView(act1Ref, { once: true, margin: '-15% 0px' })

    // "Broken." shake trigger
    const brokenRef = useRef(null)
    const brokenInView = useInView(brokenRef, { once: true, margin: '-15% 0px' })

    // Divider + lower content trigger
    const lowerRef = useRef(null)
    const lowerInView = useInView(lowerRef, { once: true, margin: '-15% 0px' })

    return (
        <section
            ref={sectionRef}
            className="w-full bg-brand-bg relative overflow-hidden flex flex-col justify-center min-h-screen"
        >
            <AmbientBackground />

            <div className="w-full max-w-[1400px] px-6 sm:px-12 md:px-20 mx-auto py-16 sm:py-24 relative z-10">

                {/* ─── Act 1: The Problem ────────────────────────── */}
                <div className="w-full flex justify-start mb-[64px] sm:mb-[80px]">
                    <motion.div
                        ref={act1Ref}
                        initial={{ opacity: 0, y: 24 }}
                        animate={act1InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col w-full"
                    >
                        {/* Heading on a SINGLE line (container width removed, no break tags) */}
                        <h1 className="leading-[1.08] tracking-tight mb-8 whitespace-normal md:whitespace-nowrap" style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}>
                            <span className="font-sans font-normal text-brand-text mr-2 sm:mr-4">
                                B2B Influencer Marketing is
                            </span>
                            <motion.span
                                ref={brokenRef}
                                className="font-serif italic text-brand-accent inline-block"
                                initial={{ x: 0 }}
                                animate={brokenInView ? {
                                    x: [0, -2, 2, -2, 1, 0],
                                } : { x: 0 }}
                                transition={{ duration: 0.35, delay: 0.5, ease: 'easeInOut' }}
                            >
                                Broken
                            </motion.span>
                            <span className="font-serif italic text-brand-text">.</span>
                        </h1>
                        <p
                            className="font-sans font-light text-brand-subtext leading-relaxed text-base sm:text-lg whitespace-normal lg:whitespace-nowrap mt-2"
                        >
                            You either get clunky tools or overpriced agencies. Neither delivers growth.
                        </p>
                    </motion.div>
                </div>

                {/* ─── Act 2: The Stats ──────────────────────────── */}
                <div className="w-full flex flex-col md:flex-row items-start justify-start gap-12 md:gap-0 mb-[64px] sm:mb-[80px]">

                    <div className="w-full md:w-1/2 flex flex-col justify-start md:pr-16 md:border-r border-brand-divider border-t border-brand-divider md:border-t-0 pt-8 md:pt-0">
                        <div style={{ fontSize: 'clamp(96px, 12vw, 160px)' }}>
                            <Counter target={53} />
                        </div>
                        <p className="font-sans font-light text-brand-subtext text-base sm:text-lg mt-2 sm:mt-4 leading-relaxed whitespace-normal xl:whitespace-nowrap md:pr-4">
                            of B2B marketers struggle to find relevant influencers
                        </p>
                    </div>

                    <div className="w-full md:w-1/2 flex flex-col justify-start md:pl-16 pt-8 md:pt-0 border-t border-brand-divider md:border-t-0">
                        <div style={{ fontSize: 'clamp(96px, 12vw, 160px)' }}>
                            <Counter target={64} />
                        </div>
                        <p className="font-sans font-light text-brand-subtext text-base sm:text-lg mt-2 sm:mt-4 leading-relaxed whitespace-normal xl:whitespace-nowrap">
                            lack the resources to manage campaigns effectively
                        </p>
                    </div>
                </div>

                {/* ─── Transition Beat: Divider Line ────────────── */}
                <div ref={lowerRef} className="w-full mb-[56px] sm:mb-[72px]">
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={lowerInView ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            originX: 0,
                            background: 'linear-gradient(90deg, transparent, #2A1F4F, transparent)',
                        }}
                        className="w-full h-px"
                    />
                </div>

                {/* ─── Act 3: The Solution ───────────────────────── */}
                <div className="w-full flex flex-col xl:flex-row justify-between items-start xl:items-center gap-12 xl:gap-8 border-t border-brand-divider xl:border-t-0 pt-8 xl:pt-0">

                    {/* Solution copy with dim/highlight contrast */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={lowerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full xl:w-auto xl:max-w-none flex-shrink overflow-hidden"
                    >
                        <div className="font-sans font-light leading-relaxed text-lg sm:text-xl xl:text-[22px] mb-6 pr-4">
                            <p className="text-brand-subtext opacity-60 whitespace-normal xl:whitespace-nowrap block">Most want an integrated approach to inbound marketing.</p>
                            <p className="whitespace-normal xl:whitespace-nowrap block mt-1">
                                <span className="text-brand-subtext opacity-60">Where</span>{' '}
                                <span className="font-normal text-brand-text">Strategy + Execution + Results</span>{' '}
                                <span className="text-brand-subtext opacity-60">happen under one roof.</span>
                            </p>
                        </div>
                        <p className="font-sans font-light leading-relaxed text-lg sm:text-xl md:text-2xl whitespace-normal xl:whitespace-nowrap">
                            <span className="text-brand-subtext opacity-60">That's where we come in… all ready to</span>{' '}
                            <span className="font-serif font-bold italic text-brand-accent tracking-wide">Bridge</span>{' '}
                            <span className="text-brand-subtext opacity-60">the gap.</span>
                        </p>
                    </motion.div>

                    {/* Framework Row */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={lowerInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
                        className="w-full xl:w-auto flex-shrink-0 flex justify-start xl:justify-end relative"
                    >
                        <FrameworkPipeline />
                    </motion.div>
                </div>

            </div>
        </section>
    )
}
