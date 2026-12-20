import JSZip from 'jszip'
import { createIconFromPngs, escapeHtml } from '../utils'
import { setDownloadData } from '../actions'
import {
  APPLE_TOUCH_ICON_SIZE,
  FAVICON_ICO_SIZES,
  FAVICON_PNG_SIZES,
  IMAGE_SIZES,
  MANIFEST_ICON_SIZES,
} from '../icons'

export function createIndexHtml(caption, fillColor) {
  const safeCaption = escapeHtml(caption)
  const themeColor = escapeHtml(fillColor)

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="${themeColor}">
    <title>favicon-${safeCaption}</title>
    <link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">
    <link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png">
    <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="48x48" href="favicon-48x48.png">
    <link rel="icon" type="image/png" sizes="96x96" href="favicon-96x96.png">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <link rel="manifest" href="site.webmanifest">
  </head>
  <body>
    <h1>favicon-${safeCaption}</h1>
    <p>
      <img src="favicon-16x16.png" alt="16x16 favicon png" width="16" height="16">
      <img src="favicon-32x32.png" alt="32x32 favicon png" width="32" height="32">
      <img src="favicon-48x48.png" alt="48x48 favicon png" width="48" height="48">
      <img src="favicon-96x96.png" alt="96x96 favicon png" width="96" height="96">
      <img src="apple-touch-icon.png" alt="180x180 apple touch icon png" width="180" height="180">
    </p>
  </body>
</html>`
}

export function createSiteWebmanifest(caption, fillColor) {
  const name = `favicon-${caption}`
  return JSON.stringify(
    {
      name,
      short_name: name,
      start_url: './',
      display: 'standalone',
      theme_color: fillColor,
      background_color: fillColor,
      icons: MANIFEST_ICON_SIZES.map(size => ({
        src: `icon-${size}.png`,
        sizes: `${size}x${size}`,
        type: 'image/png',
      })),
    },
    null,
    2,
  )
}

export function getImageWatcher(store) {
  return () => {
    const { images, downloadData, caption, fillColor } = store.getState()

    if (downloadData || IMAGE_SIZES.some(size => !images[size])) {
      return
    }

    const zip = new JSZip()

    zip.file('apple-touch-icon.png', images[APPLE_TOUCH_ICON_SIZE])

    FAVICON_PNG_SIZES.forEach(size =>
      zip.file(`favicon-${size}x${size}.png`, images[size]),
    )

    MANIFEST_ICON_SIZES.forEach(size =>
      zip.file(`icon-${size}.png`, images[size]),
    )

    const pngs = FAVICON_ICO_SIZES.reduce(
      (acc, size) => ({ ...acc, [size]: images[size] }),
      {},
    )
    const icon = createIconFromPngs(pngs)
    zip.file('favicon.ico', icon)
    zip.file('site.webmanifest', createSiteWebmanifest(caption, fillColor))
    zip.file('index.html', createIndexHtml(caption, fillColor))

    return zip
      .generateAsync({ type: 'arraybuffer' })
      .then(data => store.dispatch(setDownloadData(data)))
  }
}
