import { Navbar } from './components/sections/Navbar'
import { HeroSobre } from './components/sections/HeroSobre'
import { Sobre } from './components/sections/Sobre'
import { Repertorio } from './components/sections/Repertorio'
import { Plano } from './components/sections/Plano'
import { Adicionais } from './components/sections/Adicionais'
import { Footer } from './components/sections/Footer'
import { FundoRepertorio } from './components/ui/FundoRepertorio'
import { WhatsappFlutuante } from './components/ui/WhatsappFlutuante'
import { useLenis } from './lib/useLenis'

export default function App() {
  useLenis()

  return (
    <>
      <Navbar />
      <main>
        <HeroSobre />
        <div className="relative isolate -mt-[100svh]">
          <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
            <div className="sticky top-0 h-lvh w-full overflow-hidden">
              <FundoRepertorio />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/15 to-black/30" />
            </div>
          </div>
          <Sobre />
          <Repertorio />
          <Plano />
          <Adicionais />
          <Footer />
        </div>
      </main>
      <WhatsappFlutuante />
    </>
  )
}