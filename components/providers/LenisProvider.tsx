'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Refresh ScrollTrigger after client-side route changes so pinned sections
  // recalculate their scroll positions correctly on new pages.
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [pathname])

  useEffect(() => {
    // Only smooth scroll on desktop
    const isMobile = window.matchMedia('(max-width: 1023px)').matches
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isMobile || prefersReduced) return

    const lenis = new Lenis({
      lerp: 0.1,        // spring-like interpolation — more natural than duration-based
      smoothWheel: true,
    })

    // Sync Lenis scroll position with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // Store reference — MUST be the same fn passed to both add() and remove()
    const rafFn = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(rafFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(rafFn) // exact same reference — actually removes it now
    }
  }, [])

  return <>{children}</>
}
