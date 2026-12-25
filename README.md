<div align="center">

<a href="https://vezorex.shop/"><img src="docs/readme-banner.svg" alt="Bharat Unfolded — Discover India, a colorful travel journal" width="100%" /></a>

<img src="apple-touch-icon.png" alt="Bharat Unfolded logo" width="120" />

# Bharat Unfolded 🇮🇳

**A closer look at India.**

An independent travel and heritage journal for discovering India's destinations, cultures, regional stories and practical travel tools.

[**Explore the live website →**](https://vezorex.shop/) · [Browse destinations](https://vezorex.shop/destinations.html) · [Report an issue](https://github.com/Bharat-unfolded/Bharat-Unfolded/issues)

[![GitHub stars](https://img.shields.io/github/stars/Bharat-unfolded/Bharat-Unfolded?style=flat-square&color=E6B45D)](https://github.com/Bharat-unfolded/Bharat-Unfolded/stargazers)
[![GitHub Pages website](https://img.shields.io/badge/Live-vezorex.shop-23654B?style=flat-square)](https://vezorex.shop/)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

![28 states](https://img.shields.io/badge/28-STATES-F39C35?style=for-the-badge&labelColor=73412C) ![8 union territories](https://img.shields.io/badge/8-UNION_TERRITORIES-31B6A1?style=for-the-badge&labelColor=17675E) ![94 public pages](https://img.shields.io/badge/94-PUBLIC_PAGES-BA83BE?style=for-the-badge&labelColor=684C89)

</div>

<p align="center">
  <a href="https://vezorex.shop/"><img src="docs/screenshots/home.jpg" alt="Live Bharat Unfolded homepage with destination search and India Gate hero" width="100%" /></a>
  <br><sub>Homepage · live website capture, December 2026</sub>
</p>

## 🌈 What makes Bharat Unfolded different?

India's travel information is scattered across many sources. Bharat Unfolded brings regional destinations, heritage, food, festivals and planning tools into one place, including lesser-known places beyond the usual tourist circuits.

| Explore | What you can do |
| --- | --- |
| [🗺️ Interactive India map](https://vezorex.shop/#india-map) | Open a guide for every state and union territory. |
| [🏛️ Destination guides](https://vezorex.shop/destinations.html) | Discover temples, monuments, natural landscapes and local places. |
| [📍 Nearby places](https://vezorex.shop/nearby-tourist-places.html) | Search by city or optionally use your location to find nearby attractions. |
| [🧳 AI trip planner](https://vezorex.shop/travel-tools.html) | Build an itinerary and explore travel resources for free. |
| [💸 Trip budget calculator](https://vezorex.shop/trip-budget.html) | Estimate transport, accommodation, food and sightseeing costs. |
| [📰 News and stories](https://vezorex.shop/news-stories.html) | Read regional news, heritage stories and India-wide updates. |
| [🎨 Drone Art Studio](https://vezorex.shop/drone-art.html) | Turn a photo into a creative simulated drone-light animation. |
| [📸 Photo Album Studio](https://vezorex.shop/photo-album.html) | Create a personalized 16 × 12 photo album in the browser. |
| [🔮 Future Places](https://vezorex.shop/future-places.html) | India's upcoming temples, corridors and mega projects. |
| [🎉 Festival calendar](https://vezorex.shop/festival-calendar.html) | Major festivals of India, month by month. |
| [🍛 Food & flavours](https://vezorex.shop/food-flavours.html) | Regional dishes and food stories from every corner. |
| [🛡️ Travel safety](https://vezorex.shop/travel-safety.html) | Practical safety tips and emergency help for travellers. |
| [🐱 Meow Musafir](https://vezorex.shop/) | Our little cat companion who climbs cards and shares travel lines. |

<p align="center">
  <a href="https://vezorex.shop/states/bihar.html"><img src="docs/screenshots/bihar.jpg" alt="Bihar guide showing the History of Bihar section and heritage guide navigation" width="100%" /></a>
  <br><sub>Regional guide · Bihar</sub>
</p>

## ⚡ Built for the web

- **Frontend:** HTML, CSS and vanilla JavaScript; responsive layouts for phones, tablets and computers.
- **Deployment:** GitHub Pages with a custom domain; no build step for the core static site.
- **Progressive web app:** Web app manifest, service worker and supported-device home screen installation.
- **Travel features:** Destination search, interactive map, optional browser geolocation and an AI-assisted planner backed by an online service.
- **Quality checks:** GitHub Actions for SEO metadata, sitemap validity, canonical-domain health and Lighthouse audits.
- **Fast on phones:** Images are served from the site itself (no slow external image links), compressed and lazy-loaded; heavy data loads only when needed.
- **Hindi-friendly assistant:** The on-site AI assistant understands Hindi and Hinglish place searches and can speak answers aloud.
- **Android app:** An offline Android build with bundled pages and photos is in development for the Play Store.

## 🧩 Source code at a glance

```text
Bharat-Unfolded/
├── index.html             # Home and discovery
├── states/                # 28 state guides
├── union-territories/     # 8 union territory guides
├── places/                # Individual destination articles
├── assets/                # Shared styles, scripts, images and data
├── travel-tools.html      # AI trip planner
├── drone-art.html         # Creative photo-to-animation studio
├── photo-album.html       # Photo book maker
├── manifest.webmanifest   # PWA metadata
├── sw.js                  # Service worker
└── .github/workflows/     # Automated quality checks
```

## 🚀 Preview locally

A standard local HTTP server can preview the static pages. If you already have an authorized copy of the source, run this from its root:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). Features that depend on external services, location permission, the production domain or HTTPS may behave differently locally.

## 💬 Help us improve

Have you found a broken link, incorrect travel fact, accessibility issue or a destination that deserves more attention?

1. Check the [existing issues](https://github.com/Bharat-unfolded/Bharat-Unfolded/issues).
2. Open an issue with the affected page, device/browser and a brief explanation. For content corrections, please include a reliable source.
3. Discuss larger changes with the maintainer before beginning work.

For suggestions about India's villages, temples and lesser-known places, visit the [contact page](https://vezorex.shop/contact.html).

## 📜 Credits & rights

Founded and maintained by **Vikash Kumar**. Map data and other third-party resources retain their respective terms and attributions, including the [India map notice](assets/india-map-LICENSE.txt). The repository is public; no repository-wide open-source license has been declared. Please seek the maintainer's permission for reuse or redistribution of project material.

[Privacy policy](https://vezorex.shop/privacy-policy.html) · [Terms](https://vezorex.shop/terms.html) · [About Bharat Unfolded](https://vezorex.shop/about.html)

---

<div align="center">

### Enjoy exploring India with us?

If you find the project useful or want to follow its progress, consider giving the repository a **⭐ Star**. Your support helps more people discover Bharat Unfolded.

[![Explore Bharat Unfolded](https://img.shields.io/badge/EXPLORE-BHARAT_UNFOLDED-1B8F77?style=for-the-badge&logo=googlechrome&logoColor=white)](https://vezorex.shop/)
[![Star on GitHub](https://img.shields.io/badge/Give_a-STAR-FFB53E?style=for-the-badge&logo=github&logoColor=white&labelColor=244E53)](https://github.com/Bharat-unfolded/Bharat-Unfolded)

Made with care in India 🇮🇳

</div>
