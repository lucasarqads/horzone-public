import backgroundServicos from '../../assets/backgroundservicos.png'

/**
 * Fundo de imagem do Repertório.
 */
export function FundoRepertorio() {
  return (
    <div className="size-full bg-black">
      <img src={backgroundServicos} alt="" className="size-full object-cover" />
    </div>
  )
}
