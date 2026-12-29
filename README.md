<div align="center">

<img src="docs/social-preview.png" alt="LocalMérit — Landing de presentación de producto" width="100%" />

<br /><br />

[![Demo en vivo](https://img.shields.io/badge/Demo_en_vivo-danix29.github.io%2Flocalmerit--landing-E6A82E?style=for-the-badge&labelColor=0F1E36)](https://danix29.github.io/localmerit-landing/)
[![CI](https://img.shields.io/github/actions/workflow/status/Danix29/localmerit-landing/ci-pages.yml?branch=master&style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=0F1E36)](https://github.com/Danix29/localmerit-landing/actions/workflows/ci-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-E6A82E?style=for-the-badge&labelColor=0F1E36)](LICENSE)

<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/UI_Deps-0_externas-10B981?style=flat-square" alt="Zero UI deps" />
</p>

[Capturas](#-capturas) · [Sistema de diseño](#-sistema-de-diseño) · [Ejecución](#-ejecución-en-local) · [Prototipo nomad →](https://github.com/Danix29/nomad)

</div>

---

> [!NOTE]
> Esta es la **landing de producto** (marca *LocalMérit*). El prototipo web interactivo con el mapa, check-ins y simulador del pool de mérito vive en **[Danix29/nomad](https://github.com/Danix29/nomad)** ([probar en vivo](https://danix29.github.io/nomad/)).

## 📸 Capturas

<table>
<tr>
<td width="50%" align="center" valign="top">
  <img src="docs/screenshots/hero.png" alt="Hero de LocalMérit" width="100%" /><br />
  <sub><b>Hero principal</b> · propuesta de valor en Madrid piloto 2026</sub>
</td>
<td width="50%" align="center" valign="top">
  <img src="docs/screenshots/devices.png" alt="Comparativa iPhone y Android sin pay-to-rank" width="100%" /><br />
  <sub><b>Comparativa en dispositivos</b> · carril orgánico (iPhone) vs. carril publicitario (Android)</sub>
</td>
</tr>
</table>

---

## 🎨 Sistema de diseño

| Token | Valor | Uso |
|---|---|---|
| Navy base | `#0F1E36` | Fondo editorial principal |
| Dorado acento | `#E6A82E` | CTA principal y énfasis de mérito |
| Tipografía display | **[Syne](https://fonts.google.com/specimen/Syne)** `700 / 800` | Titulares de alto impacto |
| Tipografía cuerpo | **[Inter](https://fonts.google.com/specimen/Inter)** | Lectura limpia y microcopy |
| Componentes UI | CSS puro + Tailwind 3 | Sin librerías externas de UI |

---

## 🚀 Ejecución en local

Requiere **Node.js ≥ 18**.

```bash
npm install
npm run dev      # Servidor de desarrollo en http://localhost:5173
npm run build    # Build de producción en dist/
npm run preview  # Previsualizar el build localmente
```

## 📄 Licencia

Distribuido bajo la licencia **[MIT](LICENSE)**.
