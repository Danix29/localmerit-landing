/**
 * Frame de dispositivo estilo iPhone 15 Pro.
 *
 * Especificación: aspect ratio 9:19.5, border-radius 54px exterior / 48px
 * interior, borde 12px sólido #1a1a1a con inner shadow suave, notch dinámico
 * centrado de 120×34px (radius 20px), status bar con hora "9:41" e iconos de
 * señal/batería a la derecha, y home indicator inferior de 140px (radius 3px).
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children - Contenido de la pantalla (p. ej. <AppScreen />).
 * @param {string} [props.className] - Clases extra para el chasis (ancho, sombras...).
 */
export default function IPhoneFrame({ children, className = '' }) {
  return (
    <div
      data-device="iphone"
      className={`relative aspect-[9/19.5] rounded-[54px] border-[12px] border-[#1a1a1a] bg-[#1a1a1a] ${className}`}
    >
      {/* Botones laterales */}
      <span aria-hidden="true" className="absolute -left-[15px] top-[17%] h-7 w-[3px] rounded-l-md bg-[#2f2f2f]" />
      <span aria-hidden="true" className="absolute -left-[15px] top-[26%] h-12 w-[3px] rounded-l-md bg-[#2f2f2f]" />
      <span aria-hidden="true" className="absolute -left-[15px] top-[39%] h-12 w-[3px] rounded-l-md bg-[#2f2f2f]" />
      <span aria-hidden="true" className="absolute -right-[15px] top-[30%] h-16 w-[3px] rounded-r-md bg-[#2f2f2f]" />

      {/* Pantalla */}
      <div
        data-part="screen"
        className="relative h-full w-full overflow-hidden rounded-[48px] bg-bg shadow-[inset_0_0_14px_rgba(0,0,0,0.22)]"
      >
        {/* Status bar: hora a la izquierda, señal/wifi/batería a la derecha */}
        <div className="absolute inset-x-0 top-0 z-20 flex h-[54px] items-center justify-between px-7 text-[11px] font-semibold text-dark">
          <span>9:41</span>
          <span className="flex items-center gap-[5px]" aria-hidden="true">
            <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
              <rect x="0" y="6" width="3" height="4" rx="0.8" />
              <rect x="4.3" y="4" width="3" height="6" rx="0.8" />
              <rect x="8.6" y="2" width="3" height="8" rx="0.8" />
              <rect x="12.9" y="0" width="3" height="10" rx="0.8" />
            </svg>
            <svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor">
              <path d="M7.5 9.6 9.9 7.2a3.4 3.4 0 0 0-4.8 0L7.5 9.6Z" />
              <path
                d="M3.4 4.7a5.8 5.8 0 0 1 8.2 0l1.7-1.7a8.2 8.2 0 0 0-11.6 0l1.7 1.7Z"
                opacity="0.75"
              />
            </svg>
            <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
              <rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke="currentColor" opacity="0.4" />
              <rect x="2" y="2" width="14" height="7" rx="1.5" fill="currentColor" />
              <path d="M22 3.5v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" opacity="0.4" />
            </svg>
          </span>
        </div>

        {/* Notch dinámico (Dynamic Island) 120×34, radius 20 */}
        <div
          data-part="notch"
          aria-hidden="true"
          className="absolute left-1/2 top-[10px] z-30 h-[34px] w-[120px] -translate-x-1/2 rounded-[20px] bg-[#1a1a1a]"
        />

        {children}

        {/* Home indicator: línea blanca 140px, radius 3px */}
        <span
          data-part="home-indicator"
          aria-hidden="true"
          className="absolute bottom-[8px] left-1/2 z-30 h-[5px] w-[140px] -translate-x-1/2 rounded-[3px] bg-white"
        />
      </div>
    </div>
  )
}
