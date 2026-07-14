import { ChevronDown } from "lucide-react"
import { AmbientBackground } from "@/components/ambient-background"
import { ScrollNav } from "@/components/scroll-nav"
import { Hero } from "@/components/hero"
import { WorksGallery } from "@/components/works-gallery"
import { contact, profile } from "@/lib/portfolio-config"
import { BrandsSection } from "@/components/brands-section"
import { Reveal } from "@/components/reveal"

export default function Page() {
  return (
    <>

      <AmbientBackground />

      
      <ScrollNav />

    
      <main className="relative">
        {/* Intro zone — the morphing logo lives here (centered, fixed) */}
        <section className="relative flex h-screen flex-col items-center justify-end pb-16">
          <div className="animate-fade-up flex flex-col items-center gap-2 text-muted-foreground">
          </div>
        </section>

        <Hero />


        

        <BrandsSection />
     
        

        <WorksGallery />

<>
  <div
    className="pointer-events-none fixed inset-x-0 bottom-0 h-56 z-50 backdrop-blur-2xl"
    style={{
      WebkitMaskImage:
        "linear-gradient(to top, black, rgba(0,0,0,.9) 30%, rgba(0,0,0,.5) 60%, transparent)",
      maskImage:
        "linear-gradient(to top, black, rgba(0,0,0,.9) 30%, rgba(0,0,0,.5) 60%, transparent)",
    }}
  />

  <div className="pointer-events-none fixed inset-x-0 bottom-0 h-56 z-40 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
</>
        <footer className="relative border-t border-border/60 px-6 py-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {profile.name}. All rights
              reserved.
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="transition-colors hover:text-foreground"
            >
              {contact.email}
            </a>
          </div>
        </footer>
      </main>
    </>
  )

  
}
