import Image from "next/image";
import { profile } from "@/lib/portfolio-config";


const CONTACT_WHATSAPP = "40752753039";
const CONTACT_EMAIL = "alex.mxldo@gmail.com";

const badges = [
  { label: "VIDEO", label2: "EDITOR", sub: "", shape: "pill" as const, bg: "bg-teal-400", className: "top-[5%] left-[2%] md:left-[12%] w-32 h-32 md:w-40 md:h-40", delay: "0s" },
  { label: "SHORT-FORM", label2: "LONG-FORM", shape: "circle" as const, bg: "bg-yellow-300", className: "top-[40%] left-[0%] md:left-[8%] w-36 md:w-44 -rotate-3", delay: "1.2s" },
  { label: "MOTION", label2: "GRAPHICS", shape: "pill" as const, bg: "bg-orange-500", text: "text-white", className: "bottom-[10%] left-[5%] md:left-[18%] w-36 md:w-44 rotate-2", delay: "2.4s" },
  { label: "SMOOTH", label2: "ANIMATIONS", shape: "pill" as const, bg: "bg-pink-500", text: "text-white", className: "top-[10%] right-[2%] md:right-[15%] w-36 md:w-48 -rotate-6", delay: "0.5s" },
  { label: "BEST PRICES IN RO", label2: "", shape: "pill" as const, bg: "bg-teal-400", className: "top-[45%] right-[0%] md:right-[5%] w-36 md:w-44 rotate-2", delay: "1.8s" },
  { label: "OVER 5 YEARS", label2: "OF EXPERIENCE", shape: "circle" as const, bg: "bg-lime-400", className: "bottom-[15%] right-[5%] md:right-[20%] w-28 h-28 md:w-36 md:h-36", delay: "3s" },
];

function Badge({ label, label2, sub, shape, bg, text = "text-black", className, delay }: any) {
  return (
    <div className={`absolute z-20 ${className}`}>
      <div 
        className={`flex flex-col items-center justify-center text-center font-extrabold uppercase leading-[1.15] px-4 py-3 shadow-xl ${bg} ${text} ${shape === "circle" ? "rounded-full aspect-square w-full h-full" : "rounded-3xl w-full"}`}
        style={{ 
          animation: `float-x 4s ease-in-out infinite alternate`,
          animationDelay: delay
        }}
      >
        <span className="text-xs md:text-sm">{label}</span>
        {label2 && <span className="text-xs md:text-sm">{label2}</span>}
        {sub && <span className="text-[8px] md:text-[10px] font-bold mt-1.5 normal-case opacity-90 leading-tight max-w-[100px]">{sub}</span>}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative bg-[#0c0c0c] text-[#EFEFEF] w-full overflow-hidden pt-32 pb-16">

      {/* Video de fundal - doar pe desktop/tabletă, dreapta, cu fade dinspre stânga spre negru */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-[65%] z-0 pointer-events-none">
        <video
          className="w-full h-full object-cover opacity-70"
          src="/videos/hero-background.mp4" // TODO: înlocuiește cu clipul tău (pune fișierul în /public/videos)
          poster="/videos/hero-background-poster.jpg" // TODO: un cadru din clip, ca fallback cât se încarcă videoclipul
          autoPlay
          loop
          muted
          playsInline
          preload="none"
        />
        {/* fade orizontal: se topește în negru spre stânga */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0c0c] via-[#0c0c0c]/60 to-transparent" />
        {/* fade vertical ușor, ca marginile de sus/jos să nu taie brusc */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/50 via-transparent to-[#0c0c0c]/70" />
      </div>

      {/* Fallback pe mobil: fără video (economisim date/baterie), doar un glow discret care păstrează atmosfera */}
      <div
        className="md:hidden absolute -top-10 -right-24 w-[75%] aspect-square rounded-full z-0 pointer-events-none blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(96,12,241,0.35), transparent 70%)",
        }}
      />
      
      <style>{`
        @keyframes float-x {
          0% { transform: translateX(-15px); }
          100% { transform: translateX(15px); }
        }
      `}</style>

      <div className="relative flex items-center justify-between px-8 pt-6 pb-2">
        <span className="font-black text-sm tracking-[0.2em] uppercase relative z-10">{profile.name}</span>
      </div>

      <div className="relative px-8 pt-2 z-10">
        <h1 className="font-black uppercase leading-[0.85] tracking-tighter text-[64px] md:text-[110px] -mt-2">
          {profile.title}
        </h1>
      </div>

      {/* Sumar și CTA de contact */}
      <div className="relative flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-20 px-8 pt-8 pb-12 z-10">
        <p className="text-gray-400 max-w-md lg:max-w-lg text-sm md:text-base lg:text-lg leading-relaxed shrink-0">{profile.summary}</p>

        {/* CTA de contact */}
        <div className="relative w-full max-w-[420px] lg:mx-auto shrink-0">
          <div className="rounded-[2.25rem] border border-white/10 bg-white/[0.04] backdrop-blur-2xl shadow-[0_8px_40px_0_rgba(0,0,0,0.5)] p-7 md:p-8">
            <div className="flex items-center gap-2 mb-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
              </span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Disponibil pentru proiecte</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-none mb-6">
              Hai să vorbim
            </h3>

            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/${CONTACT_WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-full bg-teal-400 text-black px-5 py-4 shadow-lg hover:scale-[1.02] active:scale-[0.99] transition-transform"
              >
                <span className="flex items-center justify-center w-11 h-11 rounded-full bg-black/10 shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-black" width="20" height="20">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12.004 2C6.478 2 2 6.477 2 12c0 1.876.516 3.632 1.412 5.13L2 22l4.995-1.377A9.955 9.955 0 0 0 12.004 22C17.53 22 22 17.523 22 12S17.53 2 12.004 2zm0 18.13c-1.663 0-3.214-.487-4.516-1.324l-.323-.203-3.008.829.827-2.932-.212-.335A8.11 8.11 0 0 1 3.87 12c0-4.485 3.65-8.13 8.134-8.13 4.484 0 8.134 3.645 8.134 8.13 0 4.485-3.65 8.13-8.134 8.13z"/>
                  </svg>
                </span>
                <div className="flex flex-col leading-tight flex-1">
                  <span className="text-sm md:text-base font-black uppercase tracking-tight">WhatsApp</span>
                  <span className="text-xs font-semibold opacity-70 normal-case">Scrie-mi un mesaj</span>
                </div>
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-black/60 stroke-2 group-hover:translate-x-1 transition-transform shrink-0">
                  <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-center gap-4 rounded-full bg-pink-500 text-white px-5 py-4 shadow-lg hover:scale-[1.02] active:scale-[0.99] transition-transform"
              >
                <span className="flex items-center justify-center w-11 h-11 rounded-full bg-white/15 shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" width="20" height="20">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </span>
                <div className="flex flex-col leading-tight flex-1 min-w-0">
                  <span className="text-sm md:text-base font-black uppercase tracking-tight">Email</span>
                  <span className="text-xs font-semibold opacity-80 normal-case truncate">{CONTACT_EMAIL}</span>
                </div>
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white/70 stroke-2 group-hover:translate-x-1 transition-transform shrink-0">
                  <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[500px] md:h-[500px] mt-8 flex items-center justify-center">
        <div 
          className="absolute top-0 bottom-0 -left-[120%] md:-left-[20%] w-[110%] md:w-[85%] rounded-full shadow-2xl z-0"
          style={{
            background: `radial-gradient(circle at 80% 50%, rgba(96, 12, 241, 0.4), transparent 50%), #1a1a1a`
          }}
        />
        
        <div className="relative w-64 h-64 md:w-[400px] md:h-[400px] rounded-full overflow-hidden border border-white/10 shadow-xl z-20">
          <Image 
            src={profile.photo || "/placeholder.svg"} 
            alt={profile.name} 
            fill 
            priority
            className="object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out" 
          />
        </div>

        {badges.map((b, i) => (
          <Badge key={i} {...b} />
        ))}
      </div>
    </section>
  );
}