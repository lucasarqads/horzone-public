import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { BLOCOS, type Bloco } from '../../data/projetos'
import { CarrosselParallax } from '../ui/CarrosselParallax'
import { Funil } from '../ui/Funil'
import { Reveal } from '../ui/Reveal'

/** Repertório — fundo fixo enquanto os blocos rolam por cima. */
export function Repertorio() {
  return (
    <section
      id="repertorio"
      aria-labelledby="sistemas-titulo"
      className="relative z-10 overflow-x-clip bg-transparent px-6 pt-16 pb-32 text-[#f3f0ea] sm:px-8 sm:pt-24 sm:pb-40 lg:px-12 baixa:pt-10 baixa:pb-20"
    >
      <div className="relative mx-auto max-w-[1280px]">
        <Reveal>
          <h2
            id="sistemas-titulo"
            className="text-left font-display text-[clamp(2.25rem,7.5vw,4.5rem)] leading-[0.92] uppercase"
          >
            Sistemas que
            <br />
            <span className="text-[#a9c8ff]">gerenciam</span>
          </h2>
        </Reveal>

        <Reveal className="mt-4 sm:mt-8">
          <div className="relative mx-auto max-w-6xl">
            <div className="relative mx-auto aspect-[650/606] w-full max-w-4xl drop-shadow-[0_24px_32px_rgba(0,0,0,0.4)] xl:aspect-[1365/768]">
              <img
                className="absolute inset-0 h-full w-full object-cover object-center xl:object-fill"
                src="/monitor.png"
                alt=""
                aria-hidden="true"
              />
              <video
                className="absolute left-[5.5%] top-[13%] z-10 h-[53.9%] w-[89.1%] object-cover xl:left-[23.3%] xl:top-[13.3%] xl:h-[53.5%] xl:w-[53.4%]"
                src="/repertorio.mp4"
                autoPlay
                controls
                loop
                muted
                playsInline
                preload="auto"
                aria-label="Vídeo de apresentação do repertório"
              />
            </div>
            <div
              role="group"
              aria-label="Indicadores de uso do sistema"
              className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:divide-x sm:divide-white/20"
            >
              {METRICAS.map((metrica, index) => (
                <article key={metrica.rotulo} className="px-2 text-center">
                  <p
                    className="font-display text-[clamp(2rem,6vw,3.5rem)] leading-none text-blue-300"
                    role="img"
                    aria-label={`${metrica.sinal}${metrica.valor}%`}
                  >
                    <span className="sr-only">{metrica.sinal}{metrica.valor}%</span>
                    <span aria-hidden="true" className="inline-flex">
                      {metrica.sinal && <span>{metrica.sinal}</span>}
                      {String(metrica.valor)
                        .split('')
                        .map((digito, digitoIndex) => (
                          <DigitoRolante
                            key={`${metrica.rotulo}-${digitoIndex}`}
                            valor={Number(digito)}
                            delay={index * 0.12 + digitoIndex * 0.08}
                          />
                        ))}
                    </span>
                    <span aria-hidden="true">%</span>
                  </p>
                  <p className="mx-auto mt-2 max-w-[18ch] text-[10px] uppercase leading-tight tracking-wide text-white/75 sm:text-xs">
                    {metrica.rotulo}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-col gap-28 sm:mt-28 sm:gap-36 baixa:mt-8 baixa:gap-20">
          {BLOCOS.map((b) => (
            <BlocoRepertorio key={b.id} bloco={b} />
          ))}
        </div>
      </div>
    </section>
  )
}

const METRICAS = [
  { sinal: '+', valor: 25, rotulo: 'Crescimento no faturamento' },
  { sinal: '−', valor: 40, rotulo: 'Tempo em rotinas manuais' },
  { sinal: '', valor: 92, rotulo: 'Precisão no estoque' },
  { sinal: '+', valor: 35, rotulo: 'Retenção de clientes' },
]

function DigitoRolante({ valor, delay }: { valor: number; delay: number }) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.8 })

  return (
    <span ref={ref} className="inline-block h-[1em] w-[0.65em] overflow-hidden align-top">
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: isInView ? `-${valor * 10}%` : '0%' }}
        transition={{ duration: reduceMotion ? 0 : 1.5, delay: reduceMotion ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {Array.from({ length: 10 }, (_, numero) => (
          <span key={numero} className="h-[1em] w-full shrink-0 text-center leading-none">
            {numero}
          </span>
        ))}
      </motion.span>
    </span>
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

