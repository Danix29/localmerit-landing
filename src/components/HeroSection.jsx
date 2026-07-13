/**
 * Hero de la landing: eyebrow gold, headline en dos líneas exactas
 * (blanco / gold), subheadline y doble CTA sobre fondo #0F1C2E con
 * textura de puntos gold (radial-gradient cada 32px en pseudo-element).
 *
 * Sin props: composición fija de la landing.
 */
export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-dark before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(rgba(201,150,44,0.06)_1px,transparent_1px)] before:[background-size:32px_32px] before:content-['']"
    >
      <div className="relative mx-auto max-w-7xl px-6 py-24 text-center sm:py-28 lg:py-36">
        <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-gold sm:text-sm">
          Madrid · Piloto 2026
        </p>

        <h1
          id="hero-title"
          className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl xl:text-[50px] xl:leading-[1.08]"
        >
          <span className="block text-white">Conoce Madrid</span>
          <span className="block text-gold">como lo ve alguien que vive allí.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[520px] text-base font-normal text-white/65 sm:text-lg">
          Recomendaciones de vecinos que se ganan su reputación con mérito, no
          pagando. Descubre los sitios que los propios madrileños no quieren
          que cierren.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#apuntate"
            className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-dark transition-colors hover:bg-goldLt sm:text-base"
          >
            Apúntate gratis
          </a>
          <a
            href="#showcase"
            className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/45 hover:bg-white/5 sm:text-base"
          >
            Ver cómo funciona
          </a>
        </div>
      </div>
    </section>
  )
}
