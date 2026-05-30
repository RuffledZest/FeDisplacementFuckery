"use client"

import type React from "react"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"

type NavItem = {
  label: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  {
    label: "Home",
    icon: (
      <path d="M3.6 10.4 12 3.8l8.4 6.6v9a1.4 1.4 0 0 1-1.4 1.4h-4.2v-6.2H9.2v6.2H5a1.4 1.4 0 0 1-1.4-1.4z" />
    ),
  },
  {
    label: "Search",
    icon: <path d="m20.4 20.4-4.5-4.5m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z" />,
  },
  {
    label: "Create",
    icon: <path d="M12 5v14M5 12h14" />,
  },
  {
    label: "Inbox",
    icon: <path d="M4 7.5h16v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5zm0 0 6.7 5.2a2.1 2.1 0 0 0 2.6 0L20 7.5" />,
  },
  {
    label: "Profile",
    icon: <path d="M12 12.4a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Zm-7 8c1.2-3.8 4-5.7 7-5.7s5.8 1.9 7 5.7" />,
  },
]

const displacementMap = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 78" preserveAspectRatio="none">
  <defs>
    <filter id="soften"><feGaussianBlur stdDeviation="1"/></filter>
    <linearGradient id="horizontal" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#ff8080"/>
      <stop offset=".25" stop-color="#808080"/>
      <stop offset=".75" stop-color="#808080"/>
      <stop offset="1" stop-color="#008080"/>
    </linearGradient>
    <linearGradient id="vertical" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#80ff80"/>
      <stop offset=".25" stop-color="#808080"/>
      <stop offset=".75" stop-color="#808080"/>
      <stop offset="1" stop-color="#800080"/>
    </linearGradient>
    <radialGradient id="corners" cx="50%" cy="50%" r="72%">
      <stop offset=".62" stop-color="#808080"/>
      <stop offset=".78" stop-color="#a86f80"/>
      <stop offset="1" stop-color="#5b9880"/>
    </radialGradient>
  </defs>
  <rect width="390" height="78" fill="#808080"/>
  <rect x="11" y="11" width="368" height="56" rx="28" fill="none" stroke="url(#horizontal)" stroke-width="60" filter="url(#soften)"/>
  <rect x="11" y="11" width="368" height="56" rx="28" fill="none" stroke="url(#vertical)" stroke-width="22" filter="url(#soften)" opacity=".78"/>
  <rect x="7" y="7" width="376" height="64" rx="32" fill="none" stroke="url(#corners)" stroke-width="12" filter="url(#soften)" opacity=".72"/>
</svg>
`)

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ")
}

function LiquidGlassFilter() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      <filter id="glass-edge-refraction" x="-12%" y="-45%" width="124%" height="190%" colorInterpolationFilters="sRGB">
        <feImage href={`data:image/svg+xml,${displacementMap}`} preserveAspectRatio="none" result="dispMap" />
        <feDisplacementMap in="SourceGraphic" in2="dispMap" scale="42" xChannelSelector="R" yChannelSelector="G" result="refracted" />
        <feGaussianBlur in="refracted" stdDeviation="0.8" result="softened" />
        <feColorMatrix
          in="softened"
          type="matrix"
          values="1.08 0 0 0 0
                  0 1.08 0 0 0
                  0 0 1.12 0 0
                  0 0 0 1 0"
          result="saturated"
        />
        <feComposite in="saturated" in2="SourceGraphic" operator="over" />
      </filter>
    </svg>
  )
}

export function LiquidGlassBottomNav() {
  const [active, setActive] = useState("Home")
  const navRef = useRef<HTMLDivElement>(null)

  const isDraggingRef = useRef(false)
  const wobbleTimeoutRef = useRef<number>(0)
  const lastIndexRef = useRef(0)

  // Motion setup
  const progress = useMotionValue(0)
  const isInteracting = useMotionValue(0) // 0 or 1

  // Springs for buttery smooth physics
  const springConfig = { stiffness: 450, damping: 32, mass: 0.8 }
  const smoothProgress = useSpring(progress, springConfig)
  const smoothInteracting = useSpring(isInteracting, { stiffness: 500, damping: 28 })

  // Fluid balloon scale effects
  const wrapperScale = useTransform(smoothInteracting, [0, 1], [1, 1.025])
  const wrapperY = useTransform(smoothInteracting, [0, 1], [0, -2])
  const wrapperShadow = useTransform(
    smoothInteracting,
    [0, 1],
    [
      "0px 20px 50px rgba(0,0,0,0.16), inset 0px 1px 0px rgba(255,255,255,0.35), inset 0px -1px 0px rgba(255,255,255,0.15)",
      "0px 22px 46px rgba(20,22,24,0.27), inset 0px 1px 0px rgba(255,255,255,0.45), inset 0px -1px 0px rgba(255,255,255,0.15)"
    ]
  )

  const pillScaleX = useTransform(smoothInteracting, [0, 1], [1, 1.08])
  const pillScaleY = useTransform(smoothInteracting, [0, 1], [1, 0.92])

  const activeIndex = useMemo(
    () => Math.max(0, navItems.findIndex((item) => item.label === active)),
    [active],
  )

  useEffect(() => {
    progress.set(activeIndex)
    lastIndexRef.current = activeIndex
  }, [])

  const setActiveIndex = useCallback((index: number) => {
    const nextItem = navItems[index]
    if (!nextItem || lastIndexRef.current === index) return

    lastIndexRef.current = index
    setActive(nextItem.label)

    const nav = navRef.current
    if (nav) {
      nav.classList.remove("glass-shell-wobble")
      window.clearTimeout(wobbleTimeoutRef.current)
      requestAnimationFrame(() => {
        nav.classList.add("glass-shell-wobble")
        wobbleTimeoutRef.current = window.setTimeout(() => {
          nav.classList.remove("glass-shell-wobble")
        }, 320)
      })
    }

    if ("vibrate" in navigator) {
      navigator.vibrate(8)
    }
  }, [])

  const activateFromPointer = useCallback((clientX: number) => {
    const nav = navRef.current
    if (!nav) return

    const rect = nav.getBoundingClientRect()
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width)

    const exactProgress = (x / rect.width) * navItems.length - 0.5
    const clampedProgress = Math.min(navItems.length - 1, Math.max(0, exactProgress))

    progress.set(clampedProgress)
    setActiveIndex(Math.round(clampedProgress))
  }, [progress, setActiveIndex])

  const handlePointerDown = useCallback((event: React.PointerEvent<HTMLElement>) => {
    event.preventDefault()
    isDraggingRef.current = true
    isInteracting.set(1)
    activateFromPointer(event.clientX)
  }, [activateFromPointer, isInteracting])

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (!isDraggingRef.current) return
      event.preventDefault()
      activateFromPointer(event.clientX)
    }
    const handlePointerEnd = () => {
      if (!isDraggingRef.current) return
      isDraggingRef.current = false
      isInteracting.set(0)
      progress.set(lastIndexRef.current)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: false })
    window.addEventListener("pointerup", handlePointerEnd)
    window.addEventListener("pointercancel", handlePointerEnd)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerup", handlePointerEnd)
      window.removeEventListener("pointercancel", handlePointerEnd)
    }
  }, [activateFromPointer, isInteracting, progress])

  useEffect(() => {
    return () => {
      window.clearTimeout(wobbleTimeoutRef.current)
    }
  }, [])

  return (
    <nav
      aria-label="Primary"
      className="safe-bottom fixed inset-x-0 bottom-0 z-50 mx-auto flex w-full max-w-[430px] justify-center px-4 pt-4"
    >
      <LiquidGlassFilter />

      <div className="relative h-[78px] w-full rounded-[2rem]">
        <div className="absolute inset-0 rounded-[2rem] bg-black/12 blur-2xl" />

        <motion.div
          ref={navRef}
          onPointerDown={handlePointerDown}
          style={{ scale: wrapperScale, y: wrapperY, boxShadow: wrapperShadow }}
          className="liquidGlass-wrapper relative h-full touch-none overflow-hidden rounded-[2rem] border border-white/35 bg-black/[1.13] p-2"
        >
          <div
            className={cn(
              "pointer-events-none absolute inset-0 z-0 rounded-[2rem] [backdrop-filter:url(#glass-edge-refraction)_saturate(1.35)_brightness(1.1)] [isolation:isolate]",
            )}
          />
          <div className="pointer-events-none absolute inset-0 z-[1] rounded-[2rem] bg-white/[0.14]" />
          <div className="pointer-events-none absolute inset-0 z-[1] rounded-[2rem] opacity-85 shadow-[inset_16px_14px_18px_-18px_rgba(255,255,255,0.96),inset_-16px_-14px_18px_-18px_rgba(0,0,0,0.34)]" />
          <div className="pointer-events-none absolute inset-[1px] z-[1] rounded-[1.95rem] [background:linear-gradient(135deg,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.18)_13%,transparent_30%,transparent_68%,rgba(255,255,255,0.18)_84%,rgba(255,255,255,0.56)_100%)] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] p-[1px]" />
          <div className="pointer-events-none absolute inset-[-1px] z-[1] rounded-[2.05rem] opacity-80 [background:linear-gradient(105deg,rgba(255,99,99,0.1),transparent_24%,transparent_76%,rgba(77,214,255,0.1))] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] p-[1.5px]" />
          <div className="pointer-events-none absolute inset-0 z-[2] rounded-[2rem] opacity-78 shadow-[inset_1px_1px_1px_rgba(255,255,255,0.48),inset_-1px_-1px_1px_rgba(255,255,255,0.2),inset_0_0_18px_rgba(255,255,255,0.12)]" />

          <div className="relative z-[3] flex h-full w-full items-center">
            <motion.span
              aria-hidden="true"
              style={{ x: useTransform(smoothProgress, p => `calc(${p} * 100%)`) }}
              className="pointer-events-none absolute left-0 top-1/2 flex h-[48px] w-1/5 -translate-y-1/2 items-center justify-center will-change-transform"
            >
              <motion.span
                style={{ scaleX: pillScaleX, scaleY: pillScaleY }}
                className="h-full w-[calc(100%-0.3rem)] rounded-[1.28rem] bg-black/78 shadow-[0_8px_24px_rgba(0,0,0,0.24)]"
              />
            </motion.span>

            {navItems.map((item) => {
              const isActive = item.label === active
              return (
                <button
                  key={item.label}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onPointerDown={(event) => {
                    event.stopPropagation()
                    handlePointerDown(event)
                  }}
                  onClick={() => setActiveIndex(navItems.findIndex((navItem) => navItem.label === item.label))}
                  className={cn(
                    "relative z-10 flex h-[58px] w-1/5 select-none flex-col items-center justify-center gap-1 rounded-[1.45rem] border-0 bg-transparent px-1 transition-opacity duration-150 text-black",
                    !isActive && "opacity-60",
                  )}
                >
                  <div className="relative flex size-[22px] items-center justify-center">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="absolute inset-0 size-[22px] text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="4"
                    >
                      {item.icon}
                    </svg>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="absolute inset-0 size-[22px] text-black"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <span
                    className="max-w-full truncate text-[0.66rem] font-black leading-none tracking-0"
                    style={{ textShadow: "-1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff" }}
                  >
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>
      </div>
    </nav>
  )
}
