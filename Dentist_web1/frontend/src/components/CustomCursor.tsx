'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Custom glowing ivory-white dental cursor.
 *
 * Layers:
 *  1. "Dot"  — bright white 10px dot, snaps exactly to mouse
 *  2. "Ring" — 38px ring that smoothly follows with spring lag
 *  3. "Glow" — diffuse 80px bloom behind the ring
 *  4. Click  — pulse burst when user clicks
 */
export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null)
    const ringRef = useRef<HTMLDivElement>(null)
    const glowRef = useRef<HTMLDivElement>(null)
    const burstRef = useRef<HTMLDivElement>(null)

    // Raw mouse position
    const mouse = useRef({ x: -200, y: -200 })
    // Smoothed ring position
    const ring = useRef({ x: -200, y: -200 })

    const [hovering, setHovering] = useState(false)
    const [clicking, setClicking] = useState(false)

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            mouse.current = { x: e.clientX, y: e.clientY }

            // Dot snaps immediately
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`
            }
        }

        const onEnter = (e: MouseEvent) => {
            const el = e.target as HTMLElement
            const isInteractive = el.closest('a,button,input,select,textarea,[role="button"]')
            setHovering(!!isInteractive)
        }

        const onClick = (e: MouseEvent) => {
            setClicking(true)
            if (burstRef.current) {
                burstRef.current.style.transform = `translate(${e.clientX - 24}px, ${e.clientY - 24}px) scale(0)`
                burstRef.current.style.opacity = '1'
                burstRef.current.classList.remove('cursor-burst-active')
                void burstRef.current.offsetWidth // force reflow
                burstRef.current.classList.add('cursor-burst-active')
            }
            setTimeout(() => setClicking(false), 300)
        }

        window.addEventListener('mousemove', onMove)
        window.addEventListener('mouseover', onEnter)
        window.addEventListener('click', onClick)

        // Smooth ring with lerp in rAF loop
        let raf: number
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t
        const animate = () => {
            ring.current.x = lerp(ring.current.x, mouse.current.x, 0.12)
            ring.current.y = lerp(ring.current.y, mouse.current.y, 0.12)

            if (ringRef.current) {
                ringRef.current.style.transform = `translate(${ring.current.x - 19}px, ${ring.current.y - 19}px)`
            }
            if (glowRef.current) {
                glowRef.current.style.transform = `translate(${ring.current.x - 40}px, ${ring.current.y - 40}px)`
            }
            raf = requestAnimationFrame(animate)
        }
        raf = requestAnimationFrame(animate)

        return () => {
            window.removeEventListener('mousemove', onMove)
            window.removeEventListener('mouseover', onEnter)
            window.removeEventListener('click', onClick)
            cancelAnimationFrame(raf)
        }
    }, [])

    return (
        <>
            {/* ── Diffuse glow bloom ── */}
            <div
                ref={glowRef}
                style={{
                    position: 'fixed', top: 0, left: 0,
                    width: 80, height: 80,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(220,30,30,0.15) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 99997,
                    transition: 'opacity 0.3s',
                    willChange: 'transform',
                }}
            />

            {/* ── Ring (smooth follow) ── */}
            <div
                ref={ringRef}
                style={{
                    position: 'fixed', top: 0, left: 0,
                    width: hovering ? 52 : 38,
                    height: hovering ? 52 : 38,
                    borderRadius: '50%',
                    border: `2px solid rgba(220,30,30,${hovering ? 1 : 0.85})`,
                    boxShadow: hovering
                        ? '0 0 18px 6px rgba(220,30,30,0.6), 0 0 40px 12px rgba(220,30,30,0.25)'
                        : '0 0 12px 4px rgba(220,30,30,0.45), 0 0 28px 8px rgba(180,0,0,0.2)',
                    pointerEvents: 'none',
                    zIndex: 99998,
                    transition: 'width 0.25s, height 0.25s, border-color 0.25s, box-shadow 0.25s, margin 0.25s',
                    willChange: 'transform',
                    marginLeft: hovering ? -7 : 0,
                    marginTop: hovering ? -7 : 0,
                    backdropFilter: 'blur(0px)',
                }}
            />

            {/* ── Dot (instant snap) ── */}
            <div
                ref={dotRef}
                style={{
                    position: 'fixed', top: 0, left: 0,
                    width: clicking ? 4 : 10,
                    height: clicking ? 4 : 10,
                    borderRadius: '50%',
                    background: 'rgba(255,255,248,1)',
                    boxShadow: '0 0 8px 3px rgba(255,255,255,0.9), 0 0 20px 6px rgba(255,255,255,0.4)',
                    pointerEvents: 'none',
                    zIndex: 99999,
                    transition: 'width 0.15s, height 0.15s',
                    willChange: 'transform',
                    marginLeft: clicking ? 3 : 0,
                    marginTop: clicking ? 3 : 0,
                }}
            />

            {/* ── Click burst ── */}
            <div
                ref={burstRef}
                style={{
                    position: 'fixed', top: 0, left: 0,
                    width: 48, height: 48,
                    borderRadius: '50%',
                    border: '1.5px solid rgba(220,30,30,0.85)',
                    boxShadow: '0 0 16px 4px rgba(220,30,30,0.4)',
                    pointerEvents: 'none',
                    zIndex: 99996,
                    opacity: 0,
                }}
                className="cursor-burst"
            />

            <style>{`
                * { cursor: none !important; }

                .cursor-burst-active {
                    animation: cursorBurst 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                @keyframes cursorBurst {
                    0%   { transform: var(--burst-origin, translate(0,0)) scale(0.3); opacity: 0.9; }
                    100% { transform: var(--burst-origin, translate(0,0)) scale(2.2); opacity: 0; }
                }
            `}</style>
        </>
    )
}
