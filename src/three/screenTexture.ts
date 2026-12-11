import * as THREE from 'three';

const WIDTH = 1024;
const HEIGHT = 640;

const DISPLAY_FONT = '"Plus Jakarta Sans", "Outfit", system-ui, sans-serif';
const MONO_FONT = '"JetBrains Mono", ui-monospace, monospace';

function drawScreen(ctx: CanvasRenderingContext2D) {
  const w = WIDTH;
  const h = HEIGHT;
  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Base (#080616 deep midnight)
  ctx.fillStyle = '#080616';
  ctx.fillRect(0, 0, w, h);

  // Soft radial glows (Royal Blue #0F42C0 + Warm Gold #F5C46B)
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.52, 10, w * 0.5, h * 0.52, w * 0.62);
  glow.addColorStop(0, 'rgba(15, 66, 192, 0.36)');
  glow.addColorStop(0.48, 'rgba(15, 66, 192, 0.12)');
  glow.addColorStop(1, 'rgba(8, 6, 22, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const glow2 = ctx.createRadialGradient(w * 0.86, h * 0.12, 0, w * 0.86, h * 0.12, w * 0.42);
  glow2.addColorStop(0, 'rgba(245, 196, 107, 0.16)');
  glow2.addColorStop(1, 'rgba(8, 6, 22, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, w, h);

  // Micro grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 32) {
    ctx.moveTo(x + 0.5, 56);
    ctx.lineTo(x + 0.5, h - 64);
  }
  for (let y = 56; y <= h - 64; y += 32) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
  }
  ctx.stroke();

  // Top status bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.fillRect(0, 0, w, 52);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(0, 52, w, 1);

  ctx.textBaseline = 'middle';
  ctx.font = `500 17px ${MONO_FONT}`;
  ctx.fillStyle = '#9FA6B2';
  ctx.textAlign = 'left';
  // status dot
  ctx.fillStyle = '#8FD6B4';
  ctx.beginPath();
  ctx.arc(34, 26, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#C9CED6';
  ctx.fillText('UPT LAB  \u00B7  SISTEM SIAP', 50, 27);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#7E8591';
  ctx.fillText('INSTITUT WIDYA PRATAMA', w - 30, 27);

  // Corner brackets (HUD)
  ctx.strokeStyle = 'rgba(245, 196, 107, 0.38)';
  ctx.lineWidth = 2;
  const bx = 120;
  const by = 150;
  const bw = w - 240;
  const bh = 330;
  const L = 26;
  ctx.beginPath();
  ctx.moveTo(bx, by + L); ctx.lineTo(bx, by); ctx.lineTo(bx + L, by);
  ctx.moveTo(bx + bw - L, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + L);
  ctx.moveTo(bx + bw, by + bh - L); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw - L, by + bh);
  ctx.moveTo(bx + L, by + bh); ctx.lineTo(bx, by + bh); ctx.lineTo(bx, by + bh - L);
  ctx.stroke();

  // Eyebrow
  ctx.textAlign = 'center';
  ctx.font = `500 18px ${MONO_FONT}`;
  ctx.fillStyle = '#F5C46B';
  ctx.fillText('[ UPT LABORATORIUM ]', w / 2, 200);

  // Main headline
  ctx.fillStyle = 'rgba(255, 243, 227, 0.78)';
  ctx.font = `500 68px ${DISPLAY_FONT}`;
  ctx.fillText('selamat datang di', w / 2, 278);

  ctx.fillStyle = '#FAF4EB';
  ctx.font = `700 84px ${DISPLAY_FONT}`;
  const line2 = 'upt laboratorium';
  ctx.fillText(line2, w / 2 - 14, 372);
  const lineWidth = ctx.measureText(line2).width;

  // Cursor accent
  ctx.fillStyle = '#F5C46B';
  ctx.fillRect(w / 2 - 14 + lineWidth / 2 + 12, 336, 14, 70);

  // Sub label
  ctx.font = `400 19px ${MONO_FONT}`;
  ctx.fillStyle = '#B5AFC9';
  ctx.fillText('pelaksana teknis lab komputer & bahasa', w / 2, 446);

  // Bottom telemetry
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(0, h - 64, w, 1);
  ctx.font = `500 16px ${MONO_FONT}`;
  ctx.textAlign = 'left';
  const chips = ['LAB KOMPUTER', 'JARINGAN AKTIF', 'KESIAPAN 99%'];
  let cx = 34;
  for (const chip of chips) {
    const tw = ctx.measureText(chip).width + 28;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    roundRect(ctx, cx, h - 46, tw, 30, 15);
    ctx.fill();
    ctx.fillStyle = '#B7BCC6';
    ctx.fillText(chip, cx + 14, h - 30);
    cx += tw + 12;
  }
  // progress bar
  ctx.fillStyle = 'rgba(255, 243, 227, 0.1)';
  roundRect(ctx, w - 254, h - 34, 220, 6, 3);
  ctx.fill();
  ctx.fillStyle = '#F5C46B';
  roundRect(ctx, w - 254, h - 34, 168, 6, 3);
  ctx.fill();

  ctx.restore();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Builds the "welcome to upt laboratorium" screen texture.
 * Draws immediately, then redraws once the web fonts are available.
 */
export function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas context unavailable');

  drawScreen(ctx);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false; // glTF UV convention (Blender export, 0..1 planar map)
  tex.anisotropy = 8;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;

  if (typeof document !== 'undefined' && 'fonts' in document) {
    Promise.all([
      document.fonts.load(`700 86px "Plus Jakarta Sans"`),
      document.fonts.load(`500 74px "Plus Jakarta Sans"`),
      document.fonts.load(`500 18px "JetBrains Mono"`),
    ])
      .catch(() => undefined)
      .then(() => document.fonts.ready)
      .then(() => {
        drawScreen(ctx);
        tex.needsUpdate = true;
      });
  }

  return tex;
}
