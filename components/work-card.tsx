"use client"

import { useEffect, useRef, useState } from "react"
import type { Work } from "@/lib/portfolio-config"
import { cn } from "@/lib/utils"

export function WorkCard({ work, index }: { work: Work; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <article
      ref={ref}
      className={cn(
        "group mb-5 block break-inside-avoid overflow-hidden rounded-3xl",
        "transition-all duration-700 ease-out will-change-transform",
        "hover:z-10 hover:scale-[1.03] hover:shadow-[0_24px_70px_-24px_var(--primary)]",
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
      )}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      {work.type === "video" ? (
        <video
          className="block h-auto w-full"
          src={work.src}
          poster={work.poster}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        // Plain img so the card naturally adopts the image's real dimensions.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={work.src || "/placeholder.svg"}
          alt={work.title}
          loading="lazy"
          className="block h-auto w-full"
        />
      )}
    </article>
  )
}