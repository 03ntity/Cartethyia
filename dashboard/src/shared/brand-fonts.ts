/**
 * Varinx brand faces for the public surfaces (Landing and Share).
 *
 * Archivo carries both the condensed route codes (its width axis down to 62%)
 * and running text; Fragment Mono prints keys, routes, and figures. The console
 * keeps its own faces from `index.html`, so these load only where the brand
 * renders. The stylesheet host is already admitted by the dashboard CSP
 * (`style-src` fonts.googleapis.com, `font-src` fonts.gstatic.com).
 */
const BRAND_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Fragment+Mono&display=swap";

export function loadBrandFonts(): void {
  if (document.head.querySelector('link[data-brand-fonts="varinx"]')) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = BRAND_FONTS_HREF;
  link.dataset.brandFonts = "varinx";
  document.head.appendChild(link);
}
