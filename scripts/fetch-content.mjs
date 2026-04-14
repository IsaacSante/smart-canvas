#!/usr/bin/env node
/**
 * Reads content.md, downloads all images to src/assets/,
 * and prints the local filenames mapped to each topic.
 */

import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const assetsDir = resolve(root, "src/assets");
const contentPath = resolve(root, "content.md");

mkdirSync(assetsDir, { recursive: true });

const raw = readFileSync(contentPath, "utf-8");

// Parse content.md into topics
// Structure: topic name, then URLs (images + youtube), separated by blank lines
const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);

const topics = [];
let current = null;

for (const line of lines) {
  if (!line.startsWith("http")) {
    // It's a topic name
    current = { name: line, images: [], videos: [] };
    topics.push(current);
  } else if (current) {
    if (line.includes("youtube.com/watch")) {
      current.videos.push(line);
    } else {
      current.images.push(line);
    }
  }
}

console.log("Parsed topics:", topics.map((t) => `${t.name} (${t.images.length} imgs, ${t.videos.length} vids)`));

// Download images
async function downloadImage(url, filename) {
  console.log(`  Downloading ${filename}...`);
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    },
    redirect: "follow",
  });
  if (!res.ok) {
    console.error(`  FAILED ${filename}: ${res.status} ${res.statusText}`);
    return false;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const outPath = resolve(assetsDir, filename);
  writeFileSync(outPath, buf);
  console.log(`  Saved ${filename} (${(buf.length / 1024).toFixed(0)} KB)`);
  return true;
}

function guessExt(url) {
  // Strip query params for extension detection
  const clean = url.split("?")[0];
  if (clean.endsWith(".png")) return "png";
  if (clean.endsWith(".webp")) return "webp";
  return "jpg";
}

function youtubeEmbedUrl(watchUrl) {
  const match = watchUrl.match(/[?&]v=([^&]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : watchUrl;
}

const results = [];

for (const topic of topics) {
  const slug = topic.name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/_+$/, "");
  const entry = { name: topic.name, slug, images: [], videos: [] };

  for (let i = 0; i < topic.images.length; i++) {
    const ext = guessExt(topic.images[i]);
    const filename = `${slug}_${i + 1}.${ext}`;
    const ok = await downloadImage(topic.images[i], filename);
    entry.images.push(ok ? filename : null);
  }

  for (const v of topic.videos) {
    entry.videos.push(youtubeEmbedUrl(v));
  }

  results.push(entry);
}

// Write manifest for reference
const manifestPath = resolve(assetsDir, "content-manifest.json");
writeFileSync(manifestPath, JSON.stringify(results, null, 2));
console.log("\nManifest written to src/assets/content-manifest.json");
console.log("\nResults:");
console.log(JSON.stringify(results, null, 2));
