import { Jimp } from 'jimp';
import chalk from 'chalk';

/**
 * Optimizes an image buffer for web embedding to drastically reduce Base64 HTML size.
 * Only processes buffers larger than the threshold.
 * 
 * @param buffer Original image buffer
 * @param thresholdBytes Minimum size to trigger compression (default: 200KB)
 * @param maxWidth Maximum width in pixels (default: 1200)
 * @returns Object containing the optimized buffer and the resulting extension
 */
export async function optimizeImageForWeb(
  buffer: Buffer,
  originalExt: string,
  thresholdBytes = 200 * 1024,
  maxWidth = 1200
): Promise<{ buffer: Buffer; ext: string }> {
  if (!buffer || buffer.length < thresholdBytes) {
    return { buffer, ext: originalExt };
  }

  try {
    const image = await Jimp.read(buffer);
    
    // Resize if the image is wider than maxWidth
    if (image.bitmap.width > maxWidth) {
      image.resize({ w: maxWidth });
    }

    // If the image uses transparency, converting it to JPEG will turn transparent pixels black.
    // In this case, we skip compression and return the original PNG buffer.
    if (image.hasAlpha()) {
      return { buffer, ext: originalExt };
    }

    // Set JPEG quality to 70% and convert to JPEG format for max compression
    // Note: in jimp v1, quality isn't applied globally to the image object before getBuffer, 
    // it's passed into getBuffer or we just get a jpeg buffer.
    const optimizedBuffer = await image.getBuffer('image/jpeg', { quality: 70 });
    
    // If somehow the optimization made it larger (rare but possible), return original
    if (optimizedBuffer.length >= buffer.length) {
      return { buffer, ext: originalExt };
    }
    
    return { buffer: optimizedBuffer, ext: 'jpeg' };
  } catch (error) {
    // Silently fallback to the original buffer on read errors (e.g., unsupported format like SVG)
    return { buffer, ext: originalExt };
  }
}
