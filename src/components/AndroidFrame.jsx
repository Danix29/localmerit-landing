/**
 * Frame de dispositivo Android estilo Pixel.
 *
 * Especificación: aspect ratio 9:19, border-radius 40px exterior / 32px
 * interior, borde 10px sólido #2a2a2a, punch-hole circular de 14px centrado
 * en la status bar y navegación gestual (sin home indicator físico).
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children - Contenido de la pantalla (p. ej. <AppScreen />).
 * @param {string} [props.className] - Clases extra para el chasis (ancho, sombras...).
 */
export default function AndroidFrame({ children, className = '' }) {
  return (
    <div
      data-device="android"
      className={`relative aspect-[9/19] rounded-[40px] border-[10px] border-[#2a2a2a] bg-[#2a2a2a] ${className}`}
    >
      {/* Botones laterales (derecha, estilo Pixel) */}
      <span aria-hidden="true" className="absolute -right-[13px] top-[20%] h-14 w-[3px] rounded-r-md bg-[#3a3a3a]" />
      <span aria-hidden="true" className="absolute -right-[13px] top-[35%] h-9 w-[3px] rounded-r-md bg-[#3a3a3a]" />

      {/* Pantalla */}
      <div
        data-part="screen"
        className="relative h-full w-full overflow-hidden rounded-[32px] bg-bg shadow-[inset_0_0_12px_rgba(0,0,0,0.2)]"
      >
        {/* Status bar: hora a la izquierda, iconos a la derecha */}
        <div className="absolute inset-x-0 top-0 z-20 flex h-[34px] items-center justify-between px-5 text-[10px] font-semibold text-dark">
          <span>9:41</span>
          <span className="flex items-center gap-[5px]" aria-hidden="true">
            <svg width="12" height="9" viewBox="0 0 12 9" fill="currentColor">
              <path d="M6 8.6 8 6.5a2.9 2.9 0 0 0-4 0L6 8.6Z" />
              <path d="M2.4 4.9a5.1 5.1 0 0 1 7.2 0L11 3.5a7.4 7.4 0 0 0-10 0l1.4 1.4Z" opacity="0.65" />
            </svg>
            <svg width="10" height="9" viewBox="0 0 10 9" fill="currentColor">
              <path d="M10 0 0 9h10V0Z" />
            </svg>
            <svg width="16" height="9" viewBox="0 0 16 9" fill="none">
              <rect x="0.5" y="0.5" width="13" height="8" rx="2" stroke="currentColor" opacity="0.5" />
              <rect x="2" y="2" width="9" height="5" rx="1" fill="currentColor" />
              <path d="M15.5 3v3a1.6 1.6 0 0 0 0-3Z" fill="currentColor" opacity="0.5" />
            </svg>
          </span>
        </div>

        {/* Punch-hole 14px centrado en la status bar */}
        <span
          data-part="punch-hole"
          aria-hidden="true"
          className="absolute left-1/2 top-[10px] z-30 h-[14px] w-[14px] -translate-x-1/2 rounded-full bg-[#111111] ring-2 ring-black/40"
        />

        {children}
      </div>
    </div>
  )
}
