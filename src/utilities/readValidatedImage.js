const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const MAX_FILE_SIZE = 5 * 1024 * 1024
const MAX_IMAGE_DIMENSION = 10000
const MAX_IMAGE_PIXELS = 40000000

export async function readValidatedImage(file) {
  if (!file || !ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Choose a PNG, JPEG or WebP image.')
  }
  if (file.size === 0 || file.size > MAX_FILE_SIZE) {
    throw new Error('Image files must be smaller than 5 MB.')
  }

  let bitmap
  try {
    bitmap = await createImageBitmap(file)
    if (
      bitmap.width > MAX_IMAGE_DIMENSION ||
      bitmap.height > MAX_IMAGE_DIMENSION ||
      bitmap.width * bitmap.height > MAX_IMAGE_PIXELS
    ) {
      throw new Error('Image dimensions are too large to preview.')
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'Image dimensions are too large to preview.') {
      throw error
    }
    throw new Error('This file is not a valid, readable image.')
  } finally {
    bitmap?.close()
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result)
      else reject(new Error('The image could not be read.'))
    }
    reader.onerror = () => reject(new Error('The image could not be read.'))
    reader.readAsDataURL(file)
  })
}