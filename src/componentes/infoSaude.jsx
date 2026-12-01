import { useId, useRef } from 'react'
import { Info, X } from 'lucide-react'

import '../paginas/css/infoSaude.css'

export default function InformacaoSaude({
  texto,
  rotulo = 'Como funciona o Score de Saúde'
}) {
  const tituloId = useId()
  const dialogRef = useRef(null)

  return (
    <>
      <button
        type="button"
        className="informacao-saude-botao"
        aria-label={rotulo}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Info size={18} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        className="informacao-saude-dialogo"
        aria-labelledby={tituloId}
      >
        <header className="informacao-saude-cabecalho">
          <h2 id={tituloId}>{rotulo}</h2>

          <form method="dialog">
            <button
              type="submit"
              className="informacao-saude-botao"
              aria-label="Fechar"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </form>
        </header>

        {texto.split(/\r?\n\s*\r?\n/).map((paragrafo, indice) => (
          <p key={indice}>{paragrafo}</p>
        ))}
      </dialog>
    </>
  )
}