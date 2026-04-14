// 4x4 Bayer ordered dither matrix (normalized to 0-1 range)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

const LEVELS = 6; // quantize to 6 levels

function quantize(value: number, threshold: number): number {
  const step = 255 / (LEVELS - 1);
  const adjusted = value / 255 + (threshold - 0.5) * (1 / LEVELS);
  const level = Math.max(0, Math.min(LEVELS - 1, Math.round(adjusted * (LEVELS - 1))));
  return level * step;
}

export function applyBayerDither(
  imageData: ImageData,
  width: number,
  height: number
): ImageData {
  const data = imageData.data;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const threshold = BAYER_4X4[y % 4][x % 4];

      // Green channel bias: phosphor/night-vision tint
      const r = data[i] * 0.95;
      const g = data[i + 1] * 1.05;
      const b = data[i + 2] * 0.9;

      data[i] = quantize(r, threshold);
      data[i + 1] = quantize(g, threshold);
      data[i + 2] = quantize(b, threshold);
      // alpha unchanged
    }
  }

  return imageData;
}

export function applyBloom(
  imageData: ImageData,
  width: number,
  height: number,
  mix: number = 0.12
): ImageData {
  const src = new Uint8ClampedArray(imageData.data);
  const dst = imageData.data;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = (y * width + x) * 4;
      for (let c = 0; c < 3; c++) {
        const neighbors =
          (src[((y - 1) * width + x) * 4 + c] +
            src[((y + 1) * width + x) * 4 + c] +
            src[(y * width + (x - 1)) * 4 + c] +
            src[(y * width + (x + 1)) * 4 + c]) /
          4;
        dst[i + c] = Math.round(src[i + c] * (1 - mix) + neighbors * mix);
      }
    }
  }

  return imageData;
}

export function processImage(img: HTMLImageElement, displayWidth: number, displayHeight: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  // Render at 50% resolution for pixelated upscale
  const w = Math.floor(displayWidth / 2);
  const h = Math.floor(displayHeight / 2);
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, w, h);

  let imageData = ctx.getImageData(0, 0, w, h);
  imageData = applyBayerDither(imageData, w, h);
  imageData = applyBloom(imageData, w, h);
  ctx.putImageData(imageData, 0, 0);

  return canvas;
}
