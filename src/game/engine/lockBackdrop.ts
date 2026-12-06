import bgLockVaultUrl from '../../assets/images/bg_lock_vault_1796561063585.jpg';
import { drawCobblestoneFloor } from './art';

let cachedLockVaultImg: HTMLImageElement | null = null;
let lockVaultImgAttempted = false;

export function drawLockVaultBackdrop(
  c: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number
) {
  if (!lockVaultImgAttempted && typeof Image !== 'undefined') {
    lockVaultImgAttempted = true;
    const img = new Image();
    img.src = bgLockVaultUrl;
    cachedLockVaultImg = img;
  }

  c.save();
  if (cachedLockVaultImg && cachedLockVaultImg.complete && cachedLockVaultImg.naturalWidth > 0) {
    const iw = cachedLockVaultImg.naturalWidth;
    const ih = cachedLockVaultImg.naturalHeight;
    const scale = Math.max(width / iw, height / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    c.drawImage(cachedLockVaultImg, (width - dw) * 0.5, (height - dh) * 0.5, dw, dh);
    const vig = c.createRadialGradient(
      width * 0.5,
      height * 0.5,
      width * 0.16,
      width * 0.5,
      height * 0.5,
      width * 0.72
    );
    vig.addColorStop(0, 'rgba(18, 10, 12, 0.28)');
    vig.addColorStop(1, 'rgba(12, 6, 9, 0.64)');
    c.fillStyle = vig;
    c.fillRect(0, 0, width, height);
  } else {
    drawCobblestoneFloor(c, width, height, 0, {
      base: '#191015',
      tileA: 'rgba(214, 175, 115, 0.04)',
      tileB: 'rgba(0, 0, 0, 0.2)',
      seam: 'rgba(214, 175, 115, 0.065)',
      seedOffset: 11,
    });
  }

  const flicker = 0.16 + Math.sin(time * 9.5) * 0.04 + Math.cos(time * 15.2) * 0.025;
  for (const tx of [width * 0.11, width * 0.89]) {
    const tg = c.createRadialGradient(tx, height * 0.42, 4, tx, height * 0.42, width * 0.22);
    tg.addColorStop(0, `rgba(251, 146, 60, ${flicker.toFixed(3)})`);
    tg.addColorStop(1, 'rgba(251, 146, 60, 0)');
    c.fillStyle = tg;
    c.fillRect(0, 0, width, height);
  }
  c.restore();
}
