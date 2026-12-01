# Glowzone Dental Centre — Official Website

A bespoke, responsive web experience for **Glowzone Dental Centre** (`مركز جلوزون لطب الأسنان`) in **Hail-Firq, Nizwa, Sultanate of Oman**.

## Clinic Details
- **Address:** Hail-Firq, Nizwa · P.O Box: 46 · P.C: 619 · Sultanate of Oman
- **Mobile / WhatsApp:** +968 9550 9063
- **Reception Line:** +968 7111 6969
- **Hours:** Saturday – Thursday · 8:00 AM – 9:00 PM (Friday Closed)
- **Instagram:** [@glowzone.dental](https://www.instagram.com/glowzone.dental/?hl=en)

## Project Structure
- `index.html` — Semantic HTML5, Schema.org `Dentist` structured data, and all clinic sections
- `styles.css` — Custom Pearl Porcelain, Midnight Teal & Glowzone Emerald/Cerulean design system with equal-height section grids
- `app.js` — GSAP + ScrollTrigger motion choreography (`prefers-reduced-motion` aware), interactive clinical department & review filter tabs, Oman timezone (`Asia/Muscat`) live status indicator, mobile drawer, and validated booking form with pre-filled WhatsApp handoff
- `vendor/` — Local GSAP (`gsap.min.js`) and `ScrollTrigger.min.js` bundles
- `assets/` — Official clinic emblem, real `@glowzone.dental` social media photos, Hail-Firq clinic exterior photo, and cohesive editorial dental photography

## Local Preview
Serve the directory with any static file server, for example:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.
