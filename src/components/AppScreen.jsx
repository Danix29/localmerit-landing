/** Datos de las recommendation cards del feed. */
const FEED_CARDS = [
  {
    title: 'Café La Bicicleta',
    neighborhood: 'Malasaña · Café de especialidad',
    guide: 'Lucía R.',
    thumb: 'from-navy to-accent',
  },
  {
    title: 'Taberna El Doble',
    neighborhood: 'Conde Duque · Vermut y conservas',
    guide: 'Marcos V.',
    thumb: 'from-gold to-goldLt',
  },
  {
    title: 'Mercado de San Ildefonso',
    neighborhood: 'Malasaña · Street food',
    guide: 'Ana T.',
    thumb: 'from-accent to-navy',
  },
]

/** Iconos decorativos del bottom nav. */
const NAV_ICONS = {
  Descubrir: (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10" cy="10" r="7.4" />
      <path d="m12.9 7.1-1.9 3.9-3.9 1.9 1.9-3.9 3.9-1.9Z" />
    </svg>
  ),
  Mapa: (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 17.6S4.4 12.8 4.4 8.6a5.6 5.6 0 0 1 11.2 0c0 4.2-5.6 9-5.6 9Z" />
      <circle cx="10" cy="8.6" r="2" />
    </svg>
  ),
  Mérito: (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="m10 2.8 2.2 4.4 4.9.7-3.5 3.5.8 4.8L10 14l-4.4 2.3.8-4.9L2.9 7.9l4.9-.7L10 2.8Z" />
    </svg>
  ),
  Perfil: (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="10" cy="6.6" r="2.9" />
      <path d="M3.9 17.2a6.1 6.1 0 0 1 12.2 0" />
    </svg>
  ),
}

/**
 * Card de recomendación orgánica del feed.
 *
 * @param {object} props
 * @param {string} props.title - Nombre del sitio recomendado.
 * @param {string} props.neighborhood - Subtítulo de barrio (p. ej. "Malasaña · Café de especialidad").
 * @param {string} props.guide - Nombre del Guía Local que recomienda.
 * @param {string} [props.thumb] - Clases de gradiente para la miniatura decorativa.
 */
function RecommendationCard({ title, neighborhood, guide, thumb = 'from-navy to-accent' }) {
  return (
    <article className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-black/5">
      <div className="flex items-start gap-2.5">
        <span aria-hidden="true" className={`h-11 w-11 shrink-0 rounded-lg bg-gradient-to-br ${thumb}`} />
        <div className="min-w-0">
          <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[8px] font-bold tracking-wider text-emerald-700">
            RECOMENDADO
          </span>
          <p className="mt-1 truncate text-[12.5px] font-semibold leading-tight text-dark">{title}</p>
          <p className="truncate text-[10px] text-mid">{neighborhood}</p>
        </div>
      </div>
      <p className="mt-2 text-[9.5px] font-medium text-accent">Recomendado por {guide}, Guía Local</p>
    </article>
  )
}

/**
 * Mini-UI del feed de LocalMérit para renderizar dentro de un frame de dispositivo.
 *
 * Pantalla A ('organic'): feed 100% orgánico con badge de Guía Local.
 * Pantalla B ('ad'): misma base con el carril publicitario diferenciado
 * (label "PUBLICIDAD", card de borde rojo discontinuo y disclaimer).
 *
 * @param {object} props
 * @param {'organic' | 'ad'} props.variant - Variante del feed.
 * @param {'ios' | 'android'} [props.platform='ios'] - Ajusta los paddings a la zona
 *   de status bar / notch y al home indicator del frame contenedor.
 */
export default function AppScreen({ variant, platform = 'ios' }) {
  const isAd = variant === 'ad'
  const isIos = platform === 'ios'
  const cards = isAd ? FEED_CARDS.slice(0, 2) : FEED_CARDS

  return (
    <div className={`flex h-full flex-col bg-bg ${isIos ? 'pt-[58px]' : 'pt-[42px]'}`}>
      {/* Topbar */}
      <div className="px-4">
        <p className="text-[9px] font-semibold tracking-[0.22em] text-mid">MADRID · MALASAÑA</p>
        <p className="mt-0.5 text-[19px] font-bold leading-tight text-dark">Descubrir</p>
        {/* Tabs del mock: aria-hidden para no crear landmarks falsos */}
        <div aria-hidden="true" className="mt-2 flex gap-1.5">
          <span className="rounded-full bg-navy px-3 py-1 text-[9.5px] font-semibold text-white">Para ti</span>
          <span className="rounded-full bg-white px-3 py-1 text-[9.5px] font-medium text-mid ring-1 ring-black/5">Cerca</span>
          <span className="rounded-full bg-white px-3 py-1 text-[9.5px] font-medium text-mid ring-1 ring-black/5">Guías</span>
        </div>
      </div>

      {/* Badge banner de mérito */}
      <div className="mx-4 mt-3 rounded-xl bg-navy p-3">
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 shrink-0 text-gold" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 1.6 12.6 7l5.9.6-4.4 4 1.3 5.8L10 14.3l-5.4 3.1 1.3-5.8-4.4-4L7.4 7 10 1.6Z" />
          </svg>
          <p className="text-[11px] font-bold text-white">Guía Local</p>
          <span className="ml-auto text-[10px] font-semibold text-goldLt">68%</span>
        </div>
        <div
          role="progressbar"
          aria-label="Progreso hacia el siguiente nivel de Guía Local"
          aria-valuenow={68}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15"
        >
          <div className="h-full w-[68%] rounded-full bg-gold" />
        </div>
      </div>

      {/* Feed */}
      <div className="mt-3 flex-1 space-y-2.5 overflow-hidden px-4">
        <RecommendationCard {...cards[0]} />

        {isAd && (
          <div>
            <p className="mb-1 text-[8px] font-semibold tracking-[0.2em] text-mid/70">PUBLICIDAD</p>
            <article className="rounded-xl border-2 border-dashed border-red-400 bg-red-50 p-3">
              <span className="inline-block rounded-full bg-red-100 px-2 py-0.5 text-[8px] font-bold tracking-wider text-red-700">
                PUBLICIDAD
              </span>
              <p className="mt-1.5 text-[12.5px] font-semibold leading-snug text-dark">
                Restaurante Horizonte — 2×1 en cócteles
              </p>
              <p className="mt-1.5 text-[8.5px] font-medium leading-snug text-red-600">
                ⚠ Este espacio no afecta al ranking de recomendaciones
              </p>
            </article>
          </div>
        )}

        {cards.slice(1).map((card) => (
          <RecommendationCard key={card.title} {...card} />
        ))}
      </div>

      {/* Bottom nav del mock: aria-hidden para no crear landmarks falsos */}
      <div
        aria-hidden="true"
        className={`grid grid-cols-4 bg-navy px-2 pt-2 ${isIos ? 'pb-[26px]' : 'pb-2.5'}`}
      >
        {Object.keys(NAV_ICONS).map((label, index) => (
          <span
            key={label}
            className={`flex flex-col items-center gap-0.5 py-1 text-[8px] font-medium ${
              index === 0 ? 'text-gold' : 'text-white/55'
            }`}
          >
            {NAV_ICONS[label]}
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
