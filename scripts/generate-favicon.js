const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

async function buildFaviconAssets() {
  const srcPath = 'C:/Users/tuetu/.gemini/antigravity/brain/53250eb4-a5e4-48d3-9c5a-459a716acc67/.user_uploaded/media_1796056843307_ba48fad0.jpg';
  const publicDir = path.resolve(__dirname, '../public');
  const appDir = path.resolve(__dirname, '../src/app');

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  console.log('Loading source image:', srcPath);
  // Bud bounding box: left: 160, top: 26, width: 326, height: 333
  const budBbox = await sharp(srcPath)
    .extract({ left: 160, top: 26, width: 326, height: 333 })
    .toBuffer();

  const { data, info } = await sharp(budBbox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Flood fill from corners to identify connected black background
  const visited = new Uint8Array(info.width * info.height);
  const queue = [
    0,
    info.width - 1,
    (info.height - 1) * info.width,
    (info.height - 1) * info.width + info.width - 1
  ];
  for (const q of queue) visited[q] = 1;

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    const cx = curr % info.width;
    const cy = Math.floor(curr / info.width);

    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < info.width - 1 ? curr + 1 : -1,
      cy > 0 ? curr - info.width : -1,
      cy < info.height - 1 ? curr + info.width : -1
    ];

    for (const n of neighbors) {
      if (n === -1 || visited[n]) continue;
      const idx = n * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      // Max RGB threshold for pure dark background
      if (r < 28 && g < 28 && b < 28) {
        visited[n] = 1;
        queue.push(n);
      }
    }
  }

  // Clear visited background pixels and apply anti-aliasing feathering to edges
  for (let i = 0; i < info.width * info.height; i++) {
    if (visited[i]) {
      data[i * 4 + 3] = 0;
    }
  }

  // Feather edge pixels: any non-visited pixel with brightness < 45 that touches a visited pixel gets soft alpha
  for (let y = 1; y < info.height - 1; y++) {
    for (let x = 1; x < info.width - 1; x++) {
      const idx = y * info.width + x;
      if (!visited[idx]) {
        const hasVisitedNeighbor =
          visited[idx - 1] || visited[idx + 1] ||
          visited[idx - info.width] || visited[idx + info.width];
        if (hasVisitedNeighbor) {
          const pi = idx * 4;
          const r = data[pi], g = data[pi + 1], b = data[pi + 2];
          const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
          if (brightness < 45) {
            data[pi + 3] = Math.min(255, Math.max(0, Math.round((brightness / 45) * 255)));
          }
        }
      }
    }
  }

  // Center on 400x400 transparent canvas
  const cleanedBudBuffer = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 }
  }).png().toBuffer();

  const centeredBud = await sharp({
    create: {
      width: 400,
      height: 400,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([{ input: cleanedBudBuffer, left: 37, top: 33 }])
    .png()
    .toBuffer();

  // 1. Save static PNGs
  const png128 = await sharp(centeredBud)
    .resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  fs.writeFileSync(path.join(publicDir, 'favicon.png'), png128);
  console.log('Saved public/favicon.png (128x128):', png128.length, 'bytes');

  const png32 = await sharp(centeredBud)
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  fs.writeFileSync(path.join(publicDir, 'favicon-32x32.png'), png32);
  console.log('Saved public/favicon-32x32.png (32x32):', png32.length, 'bytes');

  // 2. Generate 36 rotating frames (64x64 for crisp retina display)
  const numFrames = 36;
  const frameBuffers = [];
  const frameSize = 64;

  for (let i = 0; i < numFrames; i++) {
    const angle = (i * 360) / numFrames;
    const rotated = await sharp(centeredBud)
      .rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .resize(frameSize, frameSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    frameBuffers.push(rotated);
  }

  // 3. Composite into animated GIF
  const compositeInputs = frameBuffers.slice(1).map((buf, idx) => ({
    input: buf,
    top: (idx + 1) * frameSize,
    left: 0
  }));

  const stacked = await sharp(frameBuffers[0])
    .extend({
      bottom: frameSize * (numFrames - 1),
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .composite(compositeInputs)
    .png()
    .toBuffer();

  const gifBuffer = await sharp(stacked, { animated: true })
    .gif({
      pageHeight: frameSize,
      loop: 0,
      delay: 50 // 50ms per frame = 20 fps, 1.8s per rotation
    })
    .toBuffer();

  fs.writeFileSync(path.join(publicDir, 'favicon.gif'), gifBuffer);
  console.log('Saved public/favicon.gif (animated):', gifBuffer.length, 'bytes');

  // 4. Update src/app/favicon.ico
  // Simple ICO container with PNG payload (supported by all modern browsers)
  // An ICO containing a 32x32 PNG is valid standard format
  const icoHeader = Buffer.alloc(6);
  icoHeader.writeUInt16LE(0, 0); // Reserved
  icoHeader.writeUInt16LE(1, 2); // Type 1 = Icon
  icoHeader.writeUInt16LE(1, 4); // 1 image

  const icoEntry = Buffer.alloc(16);
  icoEntry.writeUInt8(32, 0); // width 32
  icoEntry.writeUInt8(32, 1); // height 32
  icoEntry.writeUInt8(0, 2);  // color count (0 = >=8bpp)
  icoEntry.writeUInt8(0, 3);  // reserved
  icoEntry.writeUInt16LE(1, 4); // color planes
  icoEntry.writeUInt16LE(32, 6); // bpp
  icoEntry.writeUInt32LE(png32.length, 8); // size of image data
  icoEntry.writeUInt32LE(22, 12); // offset of image data (6 + 16 = 22)

  const icoBuffer = Buffer.concat([icoHeader, icoEntry, png32]);
  fs.writeFileSync(path.join(appDir, 'favicon.ico'), icoBuffer);
  console.log('Saved src/app/favicon.ico:', icoBuffer.length, 'bytes');

  // 5. Generate precomputed base64 frames file for instantaneous client rotation
  const clientFramesCount = 24; // 15 degrees per frame
  const clientBase64Frames = [];
  for (let i = 0; i < clientFramesCount; i++) {
    const angle = (i * 360) / clientFramesCount;
    const frame32 = await sharp(centeredBud)
      .rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    clientBase64Frames.push(`data:image/png;base64,${frame32.toString('base64')}`);
  }

  const framesTsContent = `// Auto-generated by scripts/generate-favicon.js
// 24 pre-rendered frames of 32x32 transparent rotating cannabis bud
export const FAVICON_FRAMES: readonly string[] = ${JSON.stringify(clientBase64Frames, null, 2)} as const;
`;

  const framesFilePath = path.resolve(__dirname, '../src/components/layout/favicon-frames.ts');
  fs.writeFileSync(framesFilePath, framesTsContent);
  console.log('Saved src/components/layout/favicon-frames.ts with 24 frames');
}

buildFaviconAssets().catch(err => {
  console.error('Build failed:', err);
  process.exit(1);
});
