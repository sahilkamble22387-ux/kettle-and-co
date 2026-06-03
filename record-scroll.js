const puppeteer = require('puppeteer-core');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log('Launching headless Google Chrome...');
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: {
      width: 1024,
      height: 640,
      deviceScaleFactor: 1 // Standard DPI for smaller GIF size
    }
  });

  const page = await browser.newPage();
  
  console.log('Navigating to local website http://localhost:3000/kettle-and-co...');
  await page.goto('http://localhost:3000/kettle-and-co', { waitUntil: 'networkidle0' });

  console.log('Waiting for Next.js to compile and loading screen to complete...');
  // Wait up to 30 seconds for the <main> tag to appear in the DOM
  await page.waitForSelector('main', { timeout: 30000 });
  console.log('Main content detected. Waiting 2 seconds for entry transitions to settle...');
  await new Promise(resolve => setTimeout(resolve, 2000));

  const tempDir = path.join(__dirname, 'frames_temp');
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir);
  }

  // Get total scrollable height of the page
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  const viewportHeight = 640;
  const maxScroll = totalHeight - viewportHeight;
  console.log(`Page dimensions: Total Height = ${totalHeight}px, Scrollable range = ${maxScroll}px`);

  let currentY = 0;
  let step = 0;
  const frames = [];

  console.log('Scrolling page and capturing frames...');

  // Scroll details:
  // - Hero section (approx 0 to 2500px): scroll slowly (18px step) to capture video frame scrub detail.
  // - Rest of page (2500px to end): scroll moderately (36px step) to capture layout content.
  while (currentY <= maxScroll) {
    await page.evaluate((y) => {
      window.scrollTo(0, y);
    }, currentY);

    // Wait slightly (30ms) for the Framer Motion spring scroll physics to catch up
    await new Promise(resolve => setTimeout(resolve, 30));

    const framePath = path.join(tempDir, `frame_${String(step).padStart(3, '0')}.png`);
    await page.screenshot({ path: framePath });
    frames.push(framePath);

    if (step % 20 === 0) {
      console.log(`Captured frame ${step} (Scroll Y: ${currentY}px / ${maxScroll}px)...`);
    }

    // Dynamic scroll step size
    const stepSize = currentY < 2500 ? 18 : 36;
    currentY += stepSize;
    step++;

    // Guard break if we exceed scroll bounds
    if (currentY > maxScroll && currentY - stepSize < maxScroll) {
      currentY = maxScroll; // capture final frame at absolute bottom
    }
  }

  console.log(`Finished scroll capture. Total frames: ${step}. Closing browser...`);
  await browser.close();

  // Create the public/assets path if needed (we'll save directly to public/)
  const gifDest = path.join(__dirname, 'public', 'website_scroll.gif');
  console.log('Compiling frames into high-quality GIF using ffmpeg...');

  try {
    // Generate a high-quality palette-based GIF at 20fps, scaled down to 480px width for WhatsApp optimization
    const ffmpegCmd = `ffmpeg -f image2 -framerate 20 -i "${tempDir}/frame_%03d.png" -vf "scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" -y "${gifDest}"`;
    execSync(ffmpegCmd);
    console.log(`✓ GIF successfully generated at: ${gifDest}`);
    
    // Check GIF size
    const stats = fs.statSync(gifDest);
    const sizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`GIF File Size: ${sizeInMB} MB`);
  } catch (err) {
    console.error('Error generating GIF with ffmpeg:', err.message);
  }

  // Cleanup temporary frames directory
  console.log('Cleaning up temporary frame images...');
  fs.readdirSync(tempDir).forEach((file) => {
    fs.unlinkSync(path.join(tempDir, file));
  });
  fs.rmdirSync(tempDir);
  console.log('✓ Cleanup complete.');
})();
