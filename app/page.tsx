import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Prizes } from "@/components/prizes"
import { Rewards } from "@/components/rewards"
import { Benefits } from "@/components/benefits"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import NavBar from "@/components/navbar"

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden">
      <NavBar />
      <Hero />
      <Prizes />
      <Rewards />
      <Benefits />
      <CTA />
      <Footer />
    </main>
  )
}
