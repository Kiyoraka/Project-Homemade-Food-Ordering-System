# Desktop image assets

Real photographs of Mama, the kitchen, and dishes go here. Until they
arrive, the site uses CSS gradient placeholders in the media areas
(see `.dish-card__media`, `.hero__media`, `.about-gallery__tile` in
`../css/components.css` and `../css/pages.css`).

## Expected file paths (from `js/data.js`)

```
img/cook.jpg
img/dishes/nasi-lemak.jpg
img/dishes/rendang.jpg
img/dishes/ayam-merah.jpg
img/dishes/sambal-udang.jpg
img/dishes/kuih-keria.jpg
img/dishes/sayur-lodeh.jpg
img/dishes/acar-buah.jpg
img/dishes/sambal-belacan.jpg
img/dishes/bubur-cha-cha.jpg
img/dishes/teh-tarik.jpg
img/dishes/bandung.jpg
img/dishes/kuih-lapis.jpg
```

## Recommended dimensions

- `cook.jpg`: 800 x 1000 (4:5 portrait, served by `.hero__media`)
- `dishes/*.jpg`: 600 x 450 (4:3 landscape, served by `.dish-card__media`
  and `.menu-row__media`)

## Generic placeholder

`placeholder.svg` is a soft terracotta-amber gradient that any HTML
`<img>` tag can fall back to via `onerror` if needed:

```html
<img src="img/dishes/nasi-lemak.jpg"
     onerror="this.src='img/placeholder.svg'"
     alt="Nasi Lemak Special">
```

The CSS gradient placeholders already cover the common case — this SVG
exists for the explicit-fallback case if `<img>` tags are ever added.
