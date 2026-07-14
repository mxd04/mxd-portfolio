"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Mail, MessageCircle } from "lucide-react"
import { contact, profile } from "@/lib/portfolio-config"

interface NavLink {
  label: string
  href: string
  Icon: React.ElementType
  external: boolean
}

// Iconițe definite manual pentru a evita erorile de import TypeScript
function Linkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

export function ScrollNav() {
  const sanitizedPhone = contact.phone.replace(/[^\d]/g, "")
  
  const leftLinks: NavLink[] = [
    { label: "LinkedIn", href: contact.linkedin, Icon: Linkedin, external: true },
    { label: "GitHub", href: (contact as any).github || "#", Icon: GithubIcon, external: true },
  ]

  const rightLinks: NavLink[] = [
    { label: "Email", href: `mailto:${contact.email}`, Icon: Mail, external: false },
    { label: "WhatsApp", href: `https://wa.me/${sanitizedPhone}`, Icon: MessageCircle, external: true },
  ]

  const logoRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(1)
  const geo = useRef({ dockScale: 1, dockX: 0, dockY: 40 })

  const measure = useCallback(() => {
    const el = logoRef.current
    const nav = navRef.current
    if (!el || !nav) return
    const naturalH = el.offsetHeight
    const dockScale = 40 / naturalH
    const navRect = nav.getBoundingClientRect()
    const dockX = navRect.left + navRect.width / 2 
    const dockY = navRect.top + navRect.height / 2
    geo.current = { dockScale, dockX, dockY }
  }, [])

  const apply = useCallback((s: number) => {
    const el = logoRef.current
    if (!el) return
    const { dockScale, dockX, dockY } = geo.current
    const scale = dockScale + (1 - dockScale) * s
    const x = dockX + (window.innerWidth / 2 - dockX) * s
    const y = dockY + (window.innerHeight / 2 - dockY) * s
    el.style.left = `${x}px`
    el.style.top = `${y}px`
    el.style.transform = `translate(-50%, -50%) scale(${scale})`
  }, [])

  const update = useCallback(() => {
    const p = 1 - Math.min(window.scrollY / (window.innerHeight * 0.65), 1)
    setProgress(p)
    apply(p)
  }, [apply])

  useEffect(() => {
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", () => { measure(); update() })
    measure(); update()
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update) }
  }, [measure, update])

  const chromeOpacity = Math.min(Math.max((1 - progress - 0.45) / 0.35, 0), 1)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-6 z-50">
      <div ref={navRef} className="relative mx-auto flex w-fit items-center gap-6 px-6 py-4">
        <div 
          className="absolute inset-0 rounded-full bg-black/30 backdrop-blur-md transition-opacity duration-300" 
          style={{ opacity: chromeOpacity }} 
        />
        
        <nav className="relative z-10 flex items-center gap-4" style={{ opacity: chromeOpacity, pointerEvents: chromeOpacity > 0.6 ? "auto" : "none" }}>
          {leftLinks.map((link) => (
            <a key={link.label} href={link.href} target={link.external ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/90 transition-all hover:text-white">
              <link.Icon className="size-4" />
              <span className="hidden sm:inline">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="relative z-10 w-20" />

        <nav className="relative z-10 flex items-center gap-4" style={{ opacity: chromeOpacity, pointerEvents: chromeOpacity > 0.6 ? "auto" : "none" }}>
          {rightLinks.map((link) => (
            <a key={link.label} href={link.href} target={link.external ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/90 transition-all hover:text-white">
              <link.Icon className="size-4" />
              <span className="hidden sm:inline">{link.label}</span>
            </a>
          ))}
        </nav>
      </div>

      <button 
        ref={logoRef} 
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
        className="pointer-events-auto fixed left-1/2 top-1/2 z-40 font-heading text-[clamp(4rem,17vw,13rem)] font-semibold text-foreground" 
        style={{ transformOrigin: "center", transform: "translate(-50%, -50%)" }}
      >
        <span className="bg-gradient-to-br from-foreground to-primary bg-clip-text text-transparent">
          {profile.logo}
        </span>
      </button>
    </header>
  )
}