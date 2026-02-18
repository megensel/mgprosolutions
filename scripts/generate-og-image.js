const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const WIDTH = 1200;
const HEIGHT = 630;

async function generateOgImage() {
  const outputPath = path.join(__dirname, '../public/images/og-image.png');
  const logoPath = path.join(__dirname, '../public/images/logo-white.png');

  // Check if logo exists
  if (!fs.existsSync(logoPath)) {
    console.error('Logo not found at:', logoPath);
    process.exit(1);
  }

  // Create SVG overlay with text and gradient background
  const svgOverlay = `
    <svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0A2A43"/>
          <stop offset="30%" style="stop-color:#122745"/>
          <stop offset="100%" style="stop-color:#1770C8"/>
        </linearGradient>
        <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:#39B7FF"/>
          <stop offset="100%" style="stop-color:#FF7C2D"/>
        </linearGradient>
        <filter id="blur1" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="60"/>
        </filter>
        <filter id="blur2" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="80"/>
        </filter>
      </defs>
      
      <!-- Background -->
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bgGradient)"/>
      
      <!-- Grid pattern -->
      <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      </pattern>
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)"/>
      
      <!-- Gradient orbs -->
      <circle cx="1100" cy="100" r="250" fill="#1770C8" opacity="0.4" filter="url(#blur1)"/>
      <circle cx="100" cy="550" r="300" fill="#FF7C2D" opacity="0.25" filter="url(#blur2)"/>
      
      <!-- Main text -->
      <text x="${WIDTH/2}" y="340" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="52" font-weight="700" fill="white">
        AI &amp; Automation for
      </text>
      <text x="${WIDTH/2}" y="405" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="52" font-weight="700" fill="url(#textGradient)">
        Small Business
      </text>
      
      <!-- Subtitle -->
      <text x="${WIDTH/2}" y="470" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="26" fill="rgba(255,255,255,0.85)">
        Enterprise technology. Small business pricing.
      </text>
      
      <!-- Tagline badge -->
      <rect x="${WIDTH/2 - 200}" y="510" width="400" height="50" rx="25" fill="rgba(23, 112, 200, 0.4)" stroke="rgba(57, 183, 255, 0.3)" stroke-width="1"/>
      <text x="${WIDTH/2}" y="543" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="18" font-weight="500" fill="rgba(255,255,255,0.9)">
        🚀 Transform Your Operations Today
      </text>
    </svg>
  `;

  try {
    // Load and resize logo
    const logo = await sharp(logoPath)
      .resize(240, null, { fit: 'inside' })
      .toBuffer();
    
    const logoMetadata = await sharp(logo).metadata();

    // Create the base image with SVG
    const baseImage = await sharp(Buffer.from(svgOverlay))
      .png()
      .toBuffer();

    // Composite logo on top
    await sharp(baseImage)
      .composite([
        {
          input: logo,
          top: 80,
          left: Math.round((WIDTH - logoMetadata.width) / 2),
        },
      ])
      .png()
      .toFile(outputPath);

    console.log('✅ OG image generated:', outputPath);
  } catch (error) {
    console.error('Error generating OG image:', error);
    process.exit(1);
  }
}

generateOgImage();
