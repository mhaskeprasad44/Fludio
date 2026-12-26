import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import ffmpegPath from 'ffmpeg-static';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);
const ROOT = process.cwd();
const VIDEOS_DIR = path.join(ROOT, 'public', 'videos');
const IMAGES_DIR = path.join(ROOT, 'public', 'images');
const POSTERS_DIR = path.join(IMAGES_DIR, 'video-posters');

fs.mkdirSync(POSTERS_DIR, { recursive: true });

async function runFfmpeg(args) {
  await execFileAsync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', ...args], {
    maxBuffer: 10 * 1024 * 1024,
  });
}

async function extractVideoPosterWebp(videoRelPath, outputName, seekSec = '00:00:01') {
  const inputPath = path.join(ROOT, 'public', videoRelPath);
  const tmpPng = path.join(POSTERS_DIR, `${outputName}.tmp.png`);
  const outWebp = path.join(POSTERS_DIR, `${outputName}.webp`);
  if (!fs.existsSync(inputPath)) {
    console.warn(`[poster] Missing video: ${videoRelPath}`);
    return;
  }
  try {
    await runFfmpeg(['-ss', seekSec, '-i', inputPath, '-frames:v', '1', '-q:v', '2', tmpPng]);
    await sharp(tmpPng)
      .resize({ width: 720, height: 405, fit: 'cover', position: 'centre' })
      .webp({ quality: 80 })
      .toFile(outWebp);
    fs.unlinkSync(tmpPng);
    const kb = (fs.statSync(outWebp).size / 1024).toFixed(1);
    console.log(`[poster] Extracted ${outputName}.webp (${kb} KB) from ${videoRelPath}`);
  } catch (err) {
    console.warn(`[poster] Failed for ${outputName}:`, err.message);
    if (fs.existsSync(tmpPng)) fs.unlinkSync(tmpPng);
  }
}

async function convertImagePosterWebp(imageRelPath, outputName, width = 720, height = 405) {
  const inputPath = path.join(ROOT, 'public', imageRelPath);
  const outWebp = path.join(POSTERS_DIR, `${outputName}.webp`);
  if (!fs.existsSync(inputPath)) {
    console.warn(`[poster] Missing image: ${imageRelPath}`);
    return;
  }
  await sharp(inputPath)
    .rotate()
    .resize({ width, height, fit: 'cover', position: 'centre' })
    .webp({ quality: 82 })
    .toFile(outWebp);
  const kb = (fs.statSync(outWebp).size / 1024).toFixed(1);
  console.log(`[poster] Converted ${outputName}.webp (${kb} KB) from ${imageRelPath}`);
}

async function optimizeHeroMedia() {
  // 1. Hero poster WebP
  const heroJpg = path.join(IMAGES_DIR, 'musical_fountain_hero.jpg');
  const heroPosterWebp = path.join(IMAGES_DIR, 'hero-poster.webp');
  if (fs.existsSync(heroJpg)) {
    await sharp(heroJpg)
      .rotate()
      .resize({ width: 1440, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(heroPosterWebp);
    console.log(`[hero] hero-poster.webp: ${(fs.statSync(heroPosterWebp).size / 1024).toFixed(1)} KB`);
  }

  // 2. Hero background video (14.07 MB -> ~1.5-2 MB, muted, 720p, faststart)
  const heroSrc = path.join(IMAGES_DIR, '0_People_Diverse_1280x672.mp4');
  const heroDst = path.join(VIDEOS_DIR, 'hero-bg-optimized.mp4');
  if (fs.existsSync(heroSrc)) {
    const beforeMB = fs.statSync(heroSrc).size / 1024 / 1024;
    await runFfmpeg([
      '-i', heroSrc,
      '-an',
      '-vf', "scale='min(1280,iw)':-2,fps=24",
      '-c:v', 'libx264',
      '-profile:v', 'main',
      '-level', '3.1',
      '-pix_fmt', 'yuv420p',
      '-crf', '29',
      '-preset', 'fast',
      '-movflags', '+faststart',
      heroDst,
    ]);
    const afterMB = fs.statSync(heroDst).size / 1024 / 1024;
    console.log(`[hero] Compressed hero video: ${beforeMB.toFixed(2)} MB -> ${afterMB.toFixed(2)} MB`);
  }

  // Remove unused multi-dozen-MB raw videos from public/images/ so they aren't copied into static out/
  for (const unused of [
    '0_Abstract_Background_3840x2160.mp4',
    '0_Fountain_Water_1280x720.mp4',
    '0_People_Diverse_1280x672.mp4',
  ]) {
    const p = path.join(IMAGES_DIR, unused);
    if (fs.existsSync(p)) {
      const mb = (fs.statSync(p).size / 1024 / 1024).toFixed(2);
      fs.unlinkSync(p);
      console.log(`[cleanup] Removed raw hero video from public/images/${unused} (${mb} MB saved)`);
    }
  }
}

async function generateHomepagePosters() {
  await convertImagePosterWebp(
    'images/realtime-projects/fludio-architectural-sheetfall-waterfall-wall-cascade-01.jpeg',
    'precision-waterwall-cascade'
  );
  // Fresh crisp frame from video (replaces sideways printed sheet)
  await extractVideoPosterWebp(
    'videos/fludio-interactive-dry-deck-plaza-fountain-video-01.mp4',
    'interactive-sub-surface-jets',
    '00:00:01'
  );
  // Clean lit architectural water curtain photo (replaces Facebook screenshot)
  await convertImagePosterWebp(
    'images/realtime-projects/fludio-digital-water-curtain-programmable-display-02.jpeg',
    'interactive-rainfall-graphical-printing'
  );
  await convertImagePosterWebp(
    'images/realtime-projects/fludio-solar-floating-lake-aerator-system-01.jpeg',
    'solar-floating-lake-aeration'
  );
  await extractVideoPosterWebp(
    'videos/fludio-solid-water-column-geyser-fountain-video-01.mp4',
    'cascade-column-jet-fountain',
    '00:00:02'
  );
  await extractVideoPosterWebp(
    'videos/fludio-stainless-steel-ring-fountain-water-display-video-01.mp4',
    'ss304l-concentric-ring-display',
    '00:00:02'
  );
}

async function compressSingleVideo(filePath) {
  const beforeBytes = fs.statSync(filePath).size;
  const tmpOut = `${filePath}.opt.mp4`;
  try {
    await runFfmpeg([
      '-i', filePath,
      '-vf', "scale='min(1280,iw)':'min(720,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2",
      '-c:v', 'libx264',
      '-profile:v', 'main',
      '-pix_fmt', 'yuv420p',
      '-crf', '28',
      '-preset', 'veryfast',
      '-movflags', '+faststart',
      '-c:a', 'aac',
      '-b:a', '96k',
      '-ac', '2',
      tmpOut,
    ]);
    const afterBytes = fs.statSync(tmpOut).size;
    if (afterBytes > 0 && afterBytes < beforeBytes * 0.92) {
      fs.renameSync(tmpOut, filePath);
      return {
        name: path.basename(filePath),
        beforeMB: beforeBytes / 1024 / 1024,
        afterMB: afterBytes / 1024 / 1024,
        replaced: true,
      };
    } else {
      fs.unlinkSync(tmpOut);
      return {
        name: path.basename(filePath),
        beforeMB: beforeBytes / 1024 / 1024,
        afterMB: beforeBytes / 1024 / 1024,
        replaced: false,
      };
    }
  } catch (err) {
    if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
    console.warn(`[video] Error compressing ${path.basename(filePath)}:`, err.message);
    return { name: path.basename(filePath), beforeMB: beforeBytes / 1024 / 1024, afterMB: beforeBytes / 1024 / 1024, replaced: false };
  }
}

async function compressHeavyVideos() {
  const thresholdBytes = 3 * 1024 * 1024; // Compress all videos > 3 MB
  const files = fs
    .readdirSync(VIDEOS_DIR)
    .filter((f) => f.endsWith('.mp4') && f !== 'hero-bg-optimized.mp4')
    .map((f) => path.join(VIDEOS_DIR, f))
    .filter((p) => fs.statSync(p).size >= thresholdBytes)
    .sort((a, b) => fs.statSync(b).size - fs.statSync(a).size);

  console.log(`[videos] Found ${files.length} videos >= 3 MB to compress (4 concurrent workers)...`);

  let totalBefore = 0;
  let totalAfter = 0;
  let replacedCount = 0;
  let idx = 0;

  const CONCURRENCY = 4;
  async function worker() {
    while (idx < files.length) {
      const current = files[idx++];
      const res = await compressSingleVideo(current);
      totalBefore += res.beforeMB;
      totalAfter += res.afterMB;
      if (res.replaced) {
        replacedCount++;
        console.log(
          `[video] ${res.name}: ${res.beforeMB.toFixed(2)} MB -> ${res.afterMB.toFixed(2)} MB (-${(
            ((res.beforeMB - res.afterMB) / res.beforeMB) *
            100
          ).toFixed(0)}%)`
        );
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  console.log(
    `\n[videos] Summary: ${replacedCount}/${files.length} videos compressed. ${totalBefore.toFixed(1)} MB -> ${totalAfter.toFixed(1)} MB (saved ${(totalBefore - totalAfter).toFixed(1)} MB).`
  );
}

async function main() {
  console.log('=== Fludio Media Optimization ===');
  await optimizeHeroMedia();
  await generateHomepagePosters();
  await compressHeavyVideos();
  console.log('=== Done ===');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
