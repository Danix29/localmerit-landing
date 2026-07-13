import IPhoneFrame from './IPhoneFrame.jsx'
import AndroidFrame from './AndroidFrame.jsx'
import AppScreen from './AppScreen.jsx'

/**
 * Sección de showcase: los dos dispositivos flotando side-by-side sobre un
 * gradiente radial #0F1C2E → #1F3A5F, con caption de carril bajo cada uno y
 * el badge hexagonal "Sin pay-to-rank" centrado entre ambos.
 *
 * En <768px los dispositivos se apilan en vertical y sin rotación.
 * Sin props: composición fija de la landing.
 */
export default function DeviceShowcase() {
  return (
    <section
      id="showcase"
      aria-label="Vista previa de la app: carril orgánico frente a carril publicitario"
      className="relative overflow-hidden bg-[radial-gradient(120%_120%_at_50%_50%,#0F1C2E_0%,#1F3A5F_100%)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-12 px-6 md:flex-row md:gap-2 lg:gap-6 xl:gap-10">
        {/* iPhone — carril orgánico */}
        <figure className="flex w-[280px] flex-col items-center sm:w-[288px] lg:w-[300px] xl:w-[316px]">
          <div className="w-full md:translate-y-[-20px] md:rotate-[-4deg]">
            <IPhoneFrame className="w-full shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
              <AppScreen variant="organic" platform="ios" />
            </IPhoneFrame>
          </div>
          <figcaption className="mt-7 md:mt-3">
            <span className="inline-block rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-emerald-300">
              CARRIL ORGÁNICO
            </span>
          </figcaption>
        </figure>

        {/* Badge hexagonal flotante entre los dos dispositivos */}
        <div className="z-10 shrink-0 motion-safe:animate-float md:-mx-9 md:self-center lg:-mx-7">
          <div className="relative flex h-[124px] w-[112px] items-center justify-center">
            <svg
              viewBox="0 0 112 124"
              className="absolute inset-0 h-full w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
              aria-hidden="true"
            >
              <polygon points="56,3 106,32 106,92 56,121 6,92 6,32" fill="#1F3A5F" stroke="#C9962C" strokeWidth="3" />
              <polygon
                points="56,13 97,37 97,87 56,111 15,87 15,37"
                fill="none"
                stroke="#F0D080"
                strokeWidth="1"
                opacity="0.5"
              />
            </svg>
            <p className="relative px-3 text-center font-display text-[13px] font-bold leading-tight text-white">
              Sin
              <br />
              <span className="text-goldLt">pay-to-rank</span>
            </p>
          </div>
        </div>

        {/* Android — carril publicitario */}
        <figure className="flex w-[280px] flex-col items-center sm:w-[288px] lg:w-[300px] xl:w-[316px]">
          <div className="w-full md:translate-y-[10px] md:rotate-[3deg]">
            <AndroidFrame className="w-full shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
              <AppScreen variant="ad" platform="android" />
            </AndroidFrame>
          </div>
          <figcaption className="mt-7 md:mt-5">
            <span className="inline-block rounded-full border border-red-400/40 bg-red-400/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-red-300">
              CARRIL PUBLICITARIO
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
