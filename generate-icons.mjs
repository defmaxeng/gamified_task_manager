// Simple icon generator - creates PNG icons using canvas
// Run with: node generate-icons.mjs

import { createCanvas } from 'canvas';
import { writeFileSync } from 'fs';

function generateIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#0a0a0f';
  roundRect(ctx, 0, 0, size, size, size * 0.15);
  ctx.fill();

  // Card background
  ctx.fillStyle = '#0f0f1a';
  roundRect(ctx, size*0.04, size*0.04, size*0.92, size*0.92, size*0.12);
  ctx.fill();

  // Border
  ctx.strokeStyle = '#7c3aed';
  ctx.lineWidth = size * 0.02;
  roundRect(ctx, size*0.04, size*0.04, size*0.92, size*0.92, size*0.12);
  ctx.stroke();

  // S letter
  ctx.fillStyle = '#fbbf24';
  ctx.font = `bold ${size * 0.55}px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#fbbf24';
  ctx.shadowBlur = size * 0.1;
  ctx.fillText('S', size / 2, size / 2);

  return canvas.toBuffer('image/png');
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

try {
  writeFileSync('./public/icon-192.png', generateIcon(192));
  writeFileSync('./public/icon-512.png', generateIcon(512));
  console.log('Icons generated successfully');
} catch (e) {
  console.error('Canvas not available, creating placeholder icons');
  // Create minimal valid PNG (1x1 purple pixel) as fallback
  const minimalPNG = Buffer.from([
    0x89,0x50,0x4E,0x47,0x0D,0x0A,0x1A,0x0A,
    0x00,0x00,0x00,0x0D,0x49,0x48,0x44,0x52,
    0x00,0x00,0x00,0x01,0x00,0x00,0x00,0x01,
    0x08,0x02,0x00,0x00,0x00,0x90,0x77,0x53,
    0xDE,0x00,0x00,0x00,0x0C,0x49,0x44,0x41,
    0x54,0x08,0xD7,0x63,0xF8,0xCF,0xC0,0x00,
    0x00,0x00,0x02,0x00,0x01,0xE2,0x21,0xBC,
    0x33,0x00,0x00,0x00,0x00,0x49,0x45,0x4E,
    0x44,0xAE,0x42,0x60,0x82
  ]);
  writeFileSync('./public/icon-192.png', minimalPNG);
  writeFileSync('./public/icon-512.png', minimalPNG);
}
