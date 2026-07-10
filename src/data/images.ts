// Site-level images. Local files in /public/img (downloaded from Unsplash,
// Unsplash License — free to use). To swap, drop a new file in public/img and
// update the path here. Product photos live in products.ts.
// Prefix a public-dir path with Vite's base so it resolves under the deploy
// subfolder. Plain string paths (unlike imports) aren't rewritten by Vite.
export const asset = (p: string) =>
  import.meta.env.BASE_URL.replace(/\/$/, "") + p;

export const images = {
  hero: asset("/img/hero.jpg"), // store / market atmosphere for the homepage hero
  store: asset("/img/store.jpg"), // shop interior for the "our store" sections
};
