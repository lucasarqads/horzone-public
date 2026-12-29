import { BLOCOS, type Bloco } from '../../data/projetos'
import { CarrosselParallax } from '../ui/CarrosselParallax'
import { Funil } from '../ui/Funil'
import { Reveal } from '../ui/Reveal'

/** Repertório — fundo fixo enquanto os blocos rolam por cima. */
export function Repertorio() {
  return (
    <section
      id="repertorio"
      aria-label="Repertório"
      className="relative z-10 overflow-x-clip bg-transparent px-6 pt-16 pb-32 text-[#f3f0ea] sm:px-8 sm:pt-24 sm:pb-40 lg:px-12 baixa:pt-10 baixa:pb-20"
    >
      <div className="relative mx-auto flex w-full max-w-[1320px] flex-col">
        <div className="flex flex-col gap-28 sm:gap-36 baixa:gap-20">
          {BLOCOS.map((b) => (
            <BlocoRepertorio key={b.id} bloco={b} />
          ))}
        </div>
      </div>
    </section>
  )
}

function BlocoRepertorio({ bloco }: { bloco: Bloco }) {
  return (
    <article id={bloco.id} aria-labelledby={`${bloco.id}-titulo`} className="scroll-mt-8 baixa:scroll-mt-5">
      <Reveal className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[1fr_minmax(0,380px)] lg:gap-10">
        <h3
          id={`${bloco.id}-titulo`}
          className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] baixa:text-[3.5rem] leading-[0.92] uppercase"
        >
          {bloco.titulo}
        </h3>
        <p className="text-[16px] leading-relaxed text-white/70 lg:pt-2 baixa:pt-0 baixa:leading-snug">{bloco.descricao}</p>
      </Reveal>

      {/* o carrossel fica fora do Reveal: o blur/filtro de entrada pegaria a área inteira (o azul em volta
          dos cards mudava de tom); os efeitos ficam só nos cards */}
      {bloco.exibicao === 'funil' ? (
        <Reveal delay={0.12}>
          <Funil etapas={bloco.etapas} rotulo={bloco.titulo} />
        </Reveal>
      ) : (
        <CarrosselParallax
          projetos={bloco.projetos}
          rotulo={bloco.titulo}
          anuncios={bloco.exibicao === 'anuncios'}
        />
      )}
    </article>
  )
}