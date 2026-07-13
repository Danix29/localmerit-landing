# LocalMérit — Landing de product showcase

Landing de presentación de **LocalMérit**, una app de recomendaciones turísticas
locales con recompensas por mérito. Muestra dos previsualizaciones de la app en
frames de dispositivo realistas: un iPhone con el feed 100 % orgánico y un
Android con el carril publicitario diferenciado (badge "Sin pay-to-rank" entre
ambos).

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (solo clases utility; tokens de diseño en `tailwind.config.js`)
- Tipografía: [Syne](https://fonts.google.com/specimen/Syne) 700/800 (display) +
  [Inter](https://fonts.google.com/specimen/Inter) (body), desde Google Fonts
- Sin dependencias de UI externas

## Arrancar en local

Requiere Node.js ≥ 18. **Esta máquina usa una copia portable en
`C:\Claude\.tools\node`** (no hay Node en el PATH del sistema); hay dos opciones:

```powershell
# Opción A: doble clic o ejecutar el wrapper (configura el PATH él solo)
.\dev.cmd

# Opción B: añadir el Node portable al PATH de la sesión
$env:Path = 'C:\Claude\.tools\node;' + $env:Path
npm run dev      # dev server en http://localhost:5173
npm run build    # build de producción en dist/
npm run preview  # sirve dist/
```

## Estructura

```
src/
├── App.jsx                    # Hero → Showcase → FooterCTA
└── components/
    ├── HeroSection.jsx        # Eyebrow + headline 2 líneas + CTAs (fondo #0F1C2E con puntos gold)
    ├── DeviceShowcase.jsx     # Gradiente radial, devices rotados ±4°/3°, hexágono "Sin pay-to-rank"
    ├── IPhoneFrame.jsx        # 9:19.5, radios 54/48, notch 120×34, home indicator 140px
    ├── AndroidFrame.jsx       # 9:19, radios 40/32, punch-hole 14px, sin home indicator
    ├── AppScreen.jsx          # variant: 'organic' | 'ad' · platform: 'ios' | 'android'
    └── FooterCTA.jsx          # Captura de email sobre fondo gold
```

## Accesibilidad y calidad

- Breakpoints 640 / 768 / 1024 / 1280; en <768 px los devices se apilan sin rotación
- `prefers-reduced-motion` desactiva animaciones (el hexágono solo flota con `motion-safe`)
- `:focus-visible` con outline de 2 px en todos los interactivos (gold sobre fondos
  oscuros, dark dentro del footer gold para mantener ≥ 3:1)
- Landmarks semánticos (`main`, `footer`, `section`/`nav`/`article` con `aria-label`),
  gráficos decorativos con `aria-hidden="true"`
