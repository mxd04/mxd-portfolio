type Brand = {
  name: string;
  url: string;
  wordmarkClass: string;
  hoverTextClass: string;
  hoverGlowClass: string;
};

const brands: Brand[] = [
  {
    name: "Cipiraw",
    url: "https://www.instagram.com/cipiraw",
    wordmarkClass: "lowercase tracking-tight",
    hoverTextClass: "hover:text-teal-300",
    hoverGlowClass:
      "hover:drop-shadow-[0_0_20px_rgba(45,212,191,0.55)]",
  },
  {
    name: "Tony Saik",
    url: "https://www.instagram.com/tonysaik",
    wordmarkClass: "italic tracking-tight",
    hoverTextClass: "hover:text-violet-400",
    hoverGlowClass:
      "hover:drop-shadow-[0_0_20px_rgba(167,139,250,0.55)]",
  },
  {
    name: "Alexandru Bălan",
    url: "https://www.instagram.com/coloab",
    wordmarkClass: "tracking-wide",
    hoverTextClass: "hover:text-pink-400",
    hoverGlowClass:
      "hover:drop-shadow-[0_0_20px_rgba(236,72,153,0.55)]",
  },
  {
    name: "Golden Studio",
    url: "https://goldenstudio.ro",
    wordmarkClass: "tracking-tight",
    hoverTextClass: "hover:text-yellow-300",
    hoverGlowClass:
      "hover:drop-shadow-[0_0_20px_rgba(250,204,21,0.55)]",
  },
  {
    name: "MTB",
    url: "https://www.youtube.com/@MeritaTotiBaniiMTB",
    wordmarkClass: "tracking-tight",
    hoverTextClass: "hover:text-white",
    hoverGlowClass:
      "hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.55)]",
  },
   {
    name: "AUTOKLASS BRASOV",
    url: "https://www.brasov.autoklass.ro/",
    wordmarkClass: "tracking-tight",
    hoverTextClass: "hover:text-white",
    hoverGlowClass:
      "hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.55)]",
  },
  {
    name: "Under The Mountains",
    url: "https://underthemountains.ro/",
    wordmarkClass: "tracking-tight",
    hoverTextClass: "hover:text-blue-400",
    hoverGlowClass:
      "hover:drop-shadow-[0_0_20px_rgba(0,162,255,0.55)]",
  },
  {
    name: "FRYDAY.",
    url: "https://fryday.ro/",
    wordmarkClass: "tracking-tight",
    hoverTextClass: "hover:text-red-400",
    hoverGlowClass:
      "hover:drop-shadow-[0_0_20px_rgba(255,0,0,0.55)]",
  },
];

function BrandPill({ brand }: { brand: Brand }) {
  return (
    <a
      href={brand.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group
        whitespace-nowrap
        rounded-full
        bg-gradient-to-b
        backdrop-blur-xl
        px-8
        py-5
        text-base
        md:text-xl
        font-black
        uppercase
        text-white/30
        transition-all
        duration-300
        hover:scale-105
        hover:-translate-y-1
        hover:border-white/20
        hover:bg-white/[0.08]
        ${brand.wordmarkClass}
        ${brand.hoverTextClass}
        ${brand.hoverGlowClass}
      `}
    >
      {brand.name}
    </a>
  );
}

export function BrandsSection() {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-24 px-6">
      <div className="max-w-3xl mx-auto text-center mb-20">
        <h2 className="font-black uppercase leading-[0.95] tracking-tight text-[34px] md:text-[56px] text-white">
          Colaborări cu branduri
          <br />
          și creatori de <span className="text-blue-400">top</span>.
        </h2>

        <p className="mt-6 text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
          Peste <span className="font-semibold text-white">1M+</span> urmăritori
          cumulați pe toate platformele creatorilor și brandurilor cu care am
          colaborat.
        </p>
      </div>

      <div className="mx-auto max-w-7xl flex flex-col items-center gap-8">

        {/* Randul 1 */}
        <div className="flex flex-wrap justify-center gap-6">
          <BrandPill brand={brands[0]} />
          <BrandPill brand={brands[1]} />
          <BrandPill brand={brands[2]} />
        </div>

        {/* Randul 2 */}
        <div className="flex flex-wrap justify-center gap-6">
          <BrandPill brand={brands[3]} />
          <BrandPill brand={brands[4]} />
        </div>

        {/* Randul 3 */}
        <div className="flex flex-wrap justify-center gap-6">
          <BrandPill brand={brands[5]} />
          <BrandPill brand={brands[6]} />
        </div>

      </div>
    </section>
  );
}