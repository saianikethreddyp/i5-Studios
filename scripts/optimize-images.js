import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '../public');
const MAX_WIDTH = 1920;
const QUALITY = 80;

async function optimizeImages() {
    try {
        const files = fs.readdirSync(publicDir);

        for (const file of files) {
            if (file.match(/\.(jpg|jpeg|png)$/i)) {
                const filePath = path.join(publicDir, file);
                const stats = fs.statSync(filePath);

                // Skip if file is already small (e.g., < 500KB) to avoid re-compressing small icons/logos if any
                // But for this task, most are huge, so we process all relevant ones.
                // Actually, let's just process everything that looks like a photo.

                console.log(`Processing ${file} (${(stats.size / 1024 / 1024).toFixed(2)} MB)...`);

                const buffer = await sharp(filePath)
                    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
                    .jpeg({ quality: QUALITY, mozjpeg: true }) // Convert everything to JPEG for consistency and size, or keep format?
                    // Let's keep format but compress.
                    // Actually, the plan said "Compress images".
                    // To be safe with file extensions in code, we should output to the same buffer and write back.
                    // But sharp needs to know output format.
                    // Let's detect format.
                    .toBuffer();

                // Wait, if I change png to jpg, the extension in code will be wrong.
                // So I must keep the extension.

                let pipeline = sharp(filePath).resize({ width: MAX_WIDTH, withoutEnlargement: true });

                if (file.toLowerCase().endsWith('.png')) {
                    pipeline = pipeline.png({ quality: QUALITY });
                } else {
                    pipeline = pipeline.jpeg({ quality: QUALITY, mozjpeg: true });
                }

                const outputBuffer = await pipeline.toBuffer();

                fs.writeFileSync(filePath, outputBuffer);

                const newStats = fs.statSync(filePath);
                console.log(`Done: ${file} -> ${(newStats.size / 1024 / 1024).toFixed(2)} MB`);
            }
        }
        console.log('Image optimization complete!');
    } catch (error) {
        console.error('Error optimizing images:', error);
    }
}

optimizeImages();
