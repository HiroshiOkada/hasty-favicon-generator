import { vi } from 'vitest'
import JSZip from 'jszip'
import {
  createIndexHtml,
  createSiteWebmanifest,
  getImageWatcher,
} from './index'
import { IMAGE_SIZES } from '../icons'
import { ICON16_BASE64 } from '../utils/test-data'
import { dataURIToArrayBuffer } from '../utils'

describe('createIndexHtml', () => {
  const html = createIndexHtml('<H&"1">', '#aabbcc')

  it('should include current favicon links', () => {
    expect(html).toContain('<link rel="manifest" href="site.webmanifest">')
    expect(html).toContain(
      '<link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">',
    )
    expect(html).toContain(
      '<link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png">',
    )
    expect(html).toContain(
      '<link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">',
    )
    expect(html).toContain(
      '<link rel="icon" type="image/png" sizes="48x48" href="favicon-48x48.png">',
    )
    expect(html).toContain(
      '<link rel="icon" type="image/png" sizes="96x96" href="favicon-96x96.png">',
    )
    expect(html).toContain(
      '<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">',
    )
  })

  it('should include viewport and theme-color metadata', () => {
    expect(html).toContain(
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
    )
    expect(html).toContain(
      '<meta name="theme-color" content="#aabbcc">',
    )
  })

  it('should not add cache-busting query strings', () => {
    expect(html).not.toMatch(/\?t=/)
  })

  it('should escape the caption', () => {
    expect(html).toContain('<title>favicon-&lt;H&amp;&quot;1&quot;&gt;</title>')
    expect(html).not.toContain('<H&"1">')
  })
})

describe('createSiteWebmanifest', () => {
  it('should include 192 and 512 icons', () => {
    const manifest = JSON.parse(
      createSiteWebmanifest('A"B', '#112233'),
    )
    expect(manifest.name).toBe('favicon-A"B')
    expect(manifest.theme_color).toBe('#112233')
    expect(manifest.background_color).toBe('#112233')
    expect(manifest.icons).toEqual([
      { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
    ])
  })
})

describe('getImageWatcher', () => {
  it('should generate a zip with current favicon files', async () => {
    const png = dataURIToArrayBuffer(`data:image/png;base64,${ICON16_BASE64}`)
    const images = IMAGE_SIZES.reduce(
      (acc, size) => ({ ...acc, [size]: png }),
      {},
    )
    const dispatch = vi.fn()
    const store = {
      getState: () => ({
        images,
        downloadData: null,
        caption: 'H',
        fillColor: '#00ff00',
      }),
      dispatch,
    }

    await getImageWatcher(store)()

    expect(dispatch).toHaveBeenCalledTimes(1)
    const action = dispatch.mock.calls[0][0]
    expect(action.type).toBe('SET_DOWNLOAD_DATA')

    const zip = await JSZip.loadAsync(action.data)
    expect(Object.keys(zip.files).sort()).toEqual(
      [
        'apple-touch-icon.png',
        'favicon-16x16.png',
        'favicon-32x32.png',
        'favicon-48x48.png',
        'favicon-96x96.png',
        'favicon.ico',
        'icon-192.png',
        'icon-512.png',
        'index.html',
        'site.webmanifest',
      ].sort(),
    )
    const manifest = JSON.parse(
      await zip.file('site.webmanifest').async('string'),
    )
    expect(manifest.icons.map(icon => icon.sizes)).toEqual([
      '192x192',
      '512x512',
    ])
  })
})
