import { BentoSection } from "@/components/BentoSection";
import { CollectiveSection } from "@/components/CollectiveSection";
import { Hero } from "@/components/Hero";
import { MarqueeTape } from "@/components/MarqueeTape";
import { NavBar } from "@/components/NavBar";
import { RitualSection } from "@/components/RitualSection";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-ink pb-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(204,255,0,0.07),_transparent_50%)]" />
        <div
          className="absolute inset-0 mix-blend-screen opacity-40"
          style={{
            backgroundImage:
              "url('https://grainy-gradients.vercel.app/noise.svg')",
            backgroundSize: "cover",
            backgroundRepeat: "repeat",
          }}
        />
      </div>

      <NavBar />
      <main className="relative z-10 flex w-full flex-col items-center">
        <Hero />
        <MarqueeTape />
        <BentoSection />
        <RitualSection />
        <CollectiveSection />
      </main>

      <footer className="relative z-10 mt-20 flex w-full flex-col items-center gap-4 text-center text-[10px] uppercase tracking-[0.4em] text-acid/50">
        <span className="h-px w-40 bg-acid/30" />
        <p>Kiran Tea © {new Date().getFullYear()} — brewed in Darjeeling</p>
        <p>drop curated for vercel launch — agents only</p>
      </footer>
    </div>
  );
}
