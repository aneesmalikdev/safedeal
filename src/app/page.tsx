import { Architecture } from "@/components/sections/Architecture";
import { Guardrails } from "@/components/sections/Guardrails";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="min-h-screen bg-background text-foreground">
        <Hero />
        <Architecture />
        <Guardrails />
      </main>
      <Footer />
    </>
  );
}
