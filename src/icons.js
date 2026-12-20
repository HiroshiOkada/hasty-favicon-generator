export const FAVICON_ICO_SIZES = [16, 32, 48]
export const FAVICON_PNG_SIZES = [16, 32, 48, 96]
export const APPLE_TOUCH_ICON_SIZE = 180
export const MANIFEST_ICON_SIZES = [192, 512]
export const IMAGE_SIZES = [
  ...FAVICON_PNG_SIZES,
  APPLE_TOUCH_ICON_SIZE,
  ...MANIFEST_ICON_SIZES,
]

export const createEmptyImages = () =>
  IMAGE_SIZES.reduce((images, size) => ({ ...images, [size]: null }), {})
