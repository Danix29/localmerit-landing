<div align="center">

# LocalMérit — Product Showcase Landing

**Landing de presentación de LocalMérit (`nomad`): recomendaciones turísticas hechas por residentes con recompensas por mérito.**<br />
Muestra dos previsualizaciones en marcos de dispositivo realistas: un iPhone con el feed 100 % orgánico y un Android con el carril publicitario claramente separado (*"Sin pay-to-rank"*).

[![Demo en vivo](https://img.shields.io/badge/Demo_en_vivo-danix29.github.io%2Flocalmerit--landing-111111?style=for-the-badge)](https://danix29.github.io/localmerit-landing/)
[![CI](https://github.com/Danix29/localmerit-landing/actions/workflows/ci-pages.yml/badge.svg)](https://github.com/Danix29/localmerit-landing/actions/workflows/ci-pages.yml)
[![React 18](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

Prototipo funcional interactivo: **[nomad](https://github.com/Danix29/nomad)** · **[Probar la app](https://danix29.github.io/nomad/)**

</div>

---

## Capturas

| Hero | Comparativa en dispositivos |
|:---:|:---:|
| ![Hero de LocalMérit](docs/screenshots/hero.png) | ![Previsualización en iPhone y Android](docs/screenshots/devices.png) |

---

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** con tokens de diseño en `tailwind.config.js`
- **Tipografía:** [Syne](https://fonts.google.com/specimen/Syne) (display) + [Inter](https://fonts.google.com/specimen/Inter) (body)
- Sin dependencias externas de UI

## Ejecución en local

Requiere **Node.js ≥ 18**.

```bash
npm install
npm run dev      # Servidor de desarrollo en http://localhost:5173
npm run build    # Build de producción en dist/
npm run preview  # Previsualizar el build localmente
```

## Relación con `nomad`

Este repositorio contiene la **landing de producto** (marca original *LocalMérit*). El prototipo web interactivo con el modelo de mérito, el mapa y el simulador de reparto del pool vive en **[Danix29/nomad](https://github.com/Danix29/nomad)**.

## Licencia

Distribuido bajo la licencia [MIT](LICENSE).
