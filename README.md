<div align="center">

<img src="imagenes/utilizado/sello-montana.png" alt="María del Diego Barquín" width="96">

# ev-psicologia

**Website for a health psychology practice in Palma, Mallorca**

<sub>Designed and developed by <a href="https://estudivila.com/">Estudi Vilà</a></sub>

<br>

![Status](https://img.shields.io/badge/status-in%20progress-A8613F?style=for-the-badge)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![No dependencies](https://img.shields.io/badge/dependencies-none-lightgrey?style=flat-square)

<br>

[About](#about) · [Features](#features) · [Design](#design) · [Structure](#project-structure) · [Local setup](#running-locally) · [Roadmap](#roadmap)

<br>

<img src="imagenes/utilizado/captura-escritorio.jpg" alt="Desktop view of the home page" width="72%">
&nbsp;
<img src="imagenes/utilizado/captura-movil.jpg" alt="Mobile view of the home page" width="20%">

</div>

<br>

## About

A custom static website for a general health psychologist who works from a gender perspective, with acceptance and commitment therapy and mindfulness, in Palma and online.

The aim is a calm, trustworthy and easy-to-read site that works just as well on a phone as on a desktop, with no unnecessary weight.

The site is currently a **work in progress under client review**. The domain hosts a private workspace (PIN-protected and hidden from search engines) with the navigable prototype and the design proposals.

<br>

## Features

| | |
|---|---|
| **Responsive** | Layout adapted to mobile, tablet (portrait and landscape) and desktop |
| **Sections** | Home · About me · Areas of work · Women's Circle · How we start · Contact · In the media · Sessions and fees · Collaborations |
| **Contact** | WhatsApp and a free initial call, one tap away |
| **Reviews** | Link to the psychologist's Doctoralia profile |
| **Accessible** | Alt text, ARIA labels, keyboard focus states and respect for reduced-motion settings |
| **Lightweight** | Plain HTML, CSS and JS, with no frameworks and no build step |

<br>

## Design

| Role | Value |
|---|---|
| Ink | ![](https://img.shields.io/badge/-%20%20%20%20-22303C?style=flat-square) `#22303C` |
| Accent | ![](https://img.shields.io/badge/-%20%20%20%20-A8613F?style=flat-square) `#A8613F` |
| Green | ![](https://img.shields.io/badge/-%20%20%20%20-4F5E4B?style=flat-square) `#4F5E4B` |
| Background | ![](https://img.shields.io/badge/-%20%20%20%20-FBF8F1?style=flat-square) `#FBF8F1` |
| Headings | Fraunces · Cormorant Garamond |
| Body text | Source Sans 3 · Jost |
| Handwritten notes | Nothing You Could Do |

The visual identity (logo, palette and typography) was created specifically for this practice.

<br>

## Project structure

```
ev-psicologia/
├── index.html              # Workspace home: four folders
├── logos.html              # Logo proposals
├── fotos.html              # Photo selection
├── estructuras.html        # Earlier proposals: structures and hero images
├── estructuras/
│   ├── estructura-1/       # Navigable prototype of the website
│   └── estructura-2/       # Grey wireframe (not linked)
├── web_start/              # First version of structure 1
├── imagenes/
│   └── utilizado/          # Every image the site uses (one flat folder)
├── css/                    # Workspace styles
├── js/                     # Workspace scripts (PIN, galleries)
└── CNAME
```

<br>

## Running locally

```bash
git clone https://github.com/Dani87dev/ev-psicologia.git
cd ev-psicologia
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The workspace asks for an access PIN.

<br>

## Deployment

Every push to `main` is published automatically with GitHub Pages. The custom domain is managed through the `CNAME` file.

<br>

## Roadmap

- [x] Logo and visual identity
- [x] Navigable prototype
- [x] Doctoralia reviews link
- [ ] Final texts and photos
- [ ] Public launch

<br>

## Credits

- Photos from [Pexels](https://www.pexels.com/), under the Pexels license.
- Fonts from [Google Fonts](https://fonts.google.com/).
- Logos and screenshots of media outlets and partner organisations belong to their respective owners.

<br>

---

<div align="center">

<sub>© 2026 <a href="https://estudivila.com/">Estudi Vilà</a> · All rights reserved.<br>The code and design of this website may not be copied, reused or redistributed without permission.</sub>

</div>
