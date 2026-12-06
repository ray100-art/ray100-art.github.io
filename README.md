# Brian Ndung'u · Portfolio

Personal site, live at **https://ray100-art.github.io/**.

It shows four live projects, each with a screenshot, what it does, how it was built and
links to the running site and its source:

- **ParkNairobi**: smart parking with M-Pesa payments and live bay updates
- **TrainSMART**: a registry for healthcare-worker training and certificate verification
- **DaktariAssist**: rule-based early-warning scores plus an AI second opinion for clinicians
- **DRIP**: an online store with M-Pesa and pay-on-delivery checkout

## Built with

- One hand-written `index.html` (HTML, CSS and a little JavaScript), no framework or build step
- Newsreader and Instrument Sans from Google Fonts
- Screenshots in `img/` as WebP, lazy-loaded
- Skip link, visible focus states, labelled form fields and a reduced-motion setting
- Open Graph and Twitter card tags, a 1200×630 preview image (`og-image.png`) and
  schema.org `Person` data
- Contact form sent to Formspree with `fetch`; it reports the real result and falls back to email
- Hosted on GitHub Pages; every push to `main` deploys

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Contact

[Email](mailto:ndungub058@gmail.com) · [LinkedIn](https://www.linkedin.com/in/brian-ndung-u-7a0a31345/) · [GitHub](https://github.com/ray100-art)
