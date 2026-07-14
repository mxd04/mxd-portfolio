import { works } from "@/lib/portfolio-config"
import { WorkCard } from "@/components/work-card"

export function WorksGallery() {
  return (
    <section id="work" className="relative mx-auto max-w-7xl px-5 pb-32 sm:px-8">
      <div className="mb-12 text-center">
        <h2 className="text-balance font-heading text-4xl font-bold tracking-tight sm:text-6xl">
          SELECTED WORK
        </h2>
      </div>

      {/* Masonry: each card keeps the natural aspect ratio of its media. */}
      <div className="columns-1 gap-10 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {works.map((work, i) => (
          <WorkCard key={work.title} work={work} index={i} />
        ))}
      </div>
    </section>
  )
}
