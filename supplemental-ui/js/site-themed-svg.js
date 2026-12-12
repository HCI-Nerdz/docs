const THEMED_SVG_RUNTIME = new URL('./themed-svg-element.js', import.meta.url).href;

async function upgradeThemedDiagrams() {
  document.querySelectorAll('img.themed-svg, .themed-svg img').forEach((image) => {
    image.setAttribute('data-themed-svg', '');
  });
  const { upgradeThemedSvgImages } = await import(THEMED_SVG_RUNTIME);
  upgradeThemedSvgImages(document);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', upgradeThemedDiagrams, { once: true });
} else {
  upgradeThemedDiagrams();
}
