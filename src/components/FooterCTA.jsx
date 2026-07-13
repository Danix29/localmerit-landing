import { useEffect, useRef, useState } from 'react'

/**
 * CTA final con captura de email inline sobre fondo gold: input de email +
 * botón navy "Apuntarme" y trust copy. La confirmación vive en una live
 * region (`role="status"`) siempre montada — solo cambia su contenido al
 * enviar — y recibe el foco programáticamente para que el foco de teclado
 * no se pierda al desmontarse el formulario.
 *
 * Sin props.
 */
export default function FooterCTA() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const statusRef = useRef(null)

  useEffect(() => {
    if (sent && statusRef.current) statusRef.current.focus()
  }, [sent])

  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  function handleSubmit(event) {
    event.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <footer id="apuntate" aria-labelledby="footer-cta-title" className="bg-gold">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
        <h2 id="footer-cta-title" className="font-display text-3xl font-extrabold text-dark sm:text-4xl">
          Sé de los primeros en descubrir Madrid con mérito
        </h2>

        {/* Live region siempre montada: los lectores de pantalla anuncian el cambio de contenido */}
        <p
          ref={statusRef}
          role="status"
          tabIndex={-1}
          className={
            sent
              ? 'mx-auto mt-8 max-w-md rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white'
              : 'sr-only'
          }
        >
          {sent ? `¡Hecho! Te escribiremos a ${email} cuando abramos el piloto.` : ''}
        </p>

        {!sent && (
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="footer-email" className="sr-only">
              Tu correo electrónico
            </label>
            <input
              id="footer-email"
              type="email"
              required
              autoComplete="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full flex-1 rounded-full border-0 bg-white px-5 py-3.5 text-sm text-dark placeholder:text-mid"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-dark"
            >
              Apuntarme
            </button>
          </form>
        )}

        <p className="mt-4 text-sm font-medium text-dark">
          Sin spam. Sin tarjeta. Solo te avisamos cuando esté listo.
        </p>
      </div>
    </footer>
  )
}
