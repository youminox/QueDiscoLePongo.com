#!/usr/bin/env node
/**
 * Full Final Site Audit for QueDiscoLePongo.com (300 articles, 20 WebP < 100 KB, ISR Vault).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "seo-plan.json"), "utf8"));
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_IMAGE_BYTES = 100 * 1024;
const errors = [];

const completed = PLAN.filter((p) => p.status === "completed");
if (PLAN.length !== 300) errors.push(`Plan length ${PLAN.length} != 300`);
if (completed.length !== 300) errors.push(`Completed count ${completed.length} != 300`);

const jsonFiles = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"))
  : [];
if (jsonFiles.length !== 300) errors.push(`Article JSON files on disk: ${jsonFiles.length} != 300`);

let minTransW = Infinity;
let minInfoW = Infinity;
let maxTransW = 0;
let maxInfoW = 0;
let futureLinkCount = 0;
const bySlug = new Map(PLAN.map((p) => [p.slug, p]));
const seenTitles = new Set();
const seenMetas = new Set();

for (const item of PLAN) {
  const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(fp)) {
    errors.push(`Missing file: ${item.slug}.json`);
    continue;
  }
  const a = JSON.parse(fs.readFileSync(fp, "utf8"));
  if (a.type === "transactional") {
    minTransW = Math.min(minTransW, a.wordCount || 0);
    maxTransW = Math.max(maxTransW, a.wordCount || 0);
    if ((a.wordCount || 0) < 1100) errors.push(`${a.slug}: transactional ${a.wordCount}w < 1100`);
  } else {
    minInfoW = Math.min(minInfoW, a.wordCount || 0);
    maxInfoW = Math.max(maxInfoW, a.wordCount || 0);
    if ((a.wordCount || 0) < 850) errors.push(`${a.slug}: informational ${a.wordCount}w < 850`);
    if (a.image || a.requiresImage) errors.push(`${a.slug}: informational MUST NOT have image`);
  }
  if (!item.requiresImage && a.image) errors.push(`${a.slug}: non-photo item has image ${a.image}`);
  if (seenTitles.has(a.title)) errors.push(`Duplicate article title: ${a.title}`);
  seenTitles.add(a.title);
  if (seenMetas.has(a.metaDescription)) errors.push(`Duplicate metaDescription: ${a.slug}`);
  seenMetas.add(a.metaDescription);
  for (const rs of a.relatedSlugs || []) {
    const t = bySlug.get(rs);
    if (t && t.releaseAt > a.releaseAt) futureLinkCount++;
  }
}
if (futureLinkCount > 0) errors.push(`Found ${futureLinkCount} links pointing to future vault articles`);

// Images check
const webpFiles = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
if (webpFiles.length !== 20) errors.push(`WebP image count on disk: ${webpFiles.length} != 20`);
let maxImgBytes = 0;
for (const wf of webpFiles) {
  const bytes = fs.statSync(path.join(IMAGES_DIR, wf)).size;
  maxImgBytes = Math.max(maxImgBytes, bytes);
  if (bytes >= MAX_IMAGE_BYTES) errors.push(`Image ${wf} is ${bytes} bytes (>= 100 KB)`);
}
const usedPrompts = fs.existsSync(USED_PROMPTS_PATH)
  ? JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"))
  : [];
if (usedPrompts.length !== 20) errors.push(`used-image-prompts.json has ${usedPrompts.length} != 20`);
const sigs = new Set(usedPrompts.map((u) => u.signature));
if (sigs.size !== 20) errors.push(`Expected 20 distinct image signatures, got ${sigs.size}`);

// Check server-only guard & no RootLayout global canonical
const articlesLib = fs.readFileSync(path.join(ROOT, "src", "lib", "articles.ts"), "utf8");
if (!articlesLib.includes('import "server-only"')) errors.push("src/lib/articles.ts missing server-only import");
const layoutCode = fs.readFileSync(path.join(ROOT, "src", "app", "layout.tsx"), "utf8");
if (/canonical\s*:/.test(layoutCode)) errors.push("RootLayout must NOT declare global canonical!");
if (!layoutCode.includes('lang="es"')) errors.push('RootLayout missing lang="es"!');

// Check ads.txt & Amazon tags
const adsTxt = fs.readFileSync(path.join(ROOT, "public", "ads.txt"), "utf8");
if (!adsTxt.includes("pub-1070738569472471")) errors.push("public/ads.txt missing publisher ID");
const amazonLib = fs.readFileSync(path.join(ROOT, "src", "lib", "amazon.ts"), "utf8");
if (!amazonLib.includes("charlielingan-20") || !amazonLib.includes("charlielingan-21")) {
  errors.push("src/lib/amazon.ts missing affiliate tags");
}

// Check legal owner
const legalPage = fs.readFileSync(path.join(ROOT, "src", "app", "aviso-legal", "page.tsx"), "utf8");
const siteLib = fs.readFileSync(path.join(ROOT, "src", "lib", "site.ts"), "utf8");
if (!siteLib.includes("CARLOS LINGAN BORJA") || !siteLib.includes("info@charlielingan.com") || !legalPage.includes("LEGAL_OWNER")) {
  errors.push("Legal owner CARLOS LINGAN BORJA / info@charlielingan.com missing");
}

console.log("=== QUEDISCOLEPONGO.COM FINAL SITE AUDIT ===");
console.log(`Articles completed: ${completed.length}/${PLAN.length} (files: ${jsonFiles.length})`);
console.log(`Transactional word counts: min=${minTransW}, max=${maxTransW}`);
console.log(`Informational word counts: min=${minInfoW}, max=${maxInfoW}`);
console.log(`WebP images: ${webpFiles.length}/20 (largest: ${(maxImgBytes / 1024).toFixed(1)} KB, unique sigs: ${sigs.size})`);
console.log(`Future-vault links: ${futureLinkCount}`);

if (errors.length > 0) {
  console.error(`\nAUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  - " + e);
  process.exit(1);
}
console.log("\nALL FINAL AUDIT CHECKS PASSED (0 errors)!");
