#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueDiscoLePongo.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `quediscolepongo-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quediscolepongo-images";
const TOKEN = process.env.QDLP_IMG_TOKEN || "qdlp-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm editorial eye-level hardware workbench framing",
  "50mm shallow depth-of-field macro highlighting brushed aluminum heatsink fins and gold contacts",
  "three-quarter wide minimalist studio desk perspective",
  "clean 45-degree diagonal tech review product angle",
  "85mm crisp detail shot focusing on matte PCB traces and M.2 edge connector",
  "overhead flat-lay organized PC upgrade components layout",
  "low-angle shot looking across anodized metallic storage drives on dark slate",
  "side-profile framing emphasizing slim solid-state drive thickness and USB-C port",
  "relaxed candid three-quarter creator workstation framing beside an open laptop",
  "tight horizontal editorial framing anchored beside precision screwdriver bits",
];

const LIGHTINGS = [
  "soft diffused morning window daylight across clean metallic surfaces",
  "crisp neutral 5000K architectural studio lighting with subtle specular reflections",
  "warm late-afternoon golden-hour light raking across matte desk grain",
  "cool balanced overhead workshop key light with gentle cyan ambient bounce",
  "bright Scandinavian natural skylight illumination with clean soft shadows",
  "subtle directional side-lighting revealing anodized aluminum and knurled metal textures",
  "warm evening desk lamp accent blended with clean contemporary studio fill",
];

const SETTINGS = [
  "minimalist light oak computer engineering desk",
  "dark matte graphite anti-static PC builder workbench",
  "modern walnut video editor workstation with clean cable management",
  "sleek brushed concrete minimalist studio table",
  "bright Scandinavian home office desk near a tall window",
  "contemporary living room media console next to sleek dark hardware",
  "clean white architectural drafting desk with precision trays",
  "warm dark ash wood developer desk beside an anodized laptop",
  "industrial matte black aluminum hardware testing bench",
  "airy travertine stone creator desk with subtle natural light",
];

const PALETTES = [
  "deep charcoal, anodized silver, copper gold pins, soft cyan accent",
  "natural oak, graphite matte black, brushed aluminum, cool slate",
  "rich walnut, gunmetal gray, warm brass detail, crisp off-white",
  "obsidian black, titanium silver, subtle amber reflection, concrete gray",
  "pale birch wood, midnight navy, satin steel, crisp ivory",
  "dark slate, brushed copper heatpipe tone, charcoal matte, soft blue-gray",
  "cool arctic silver, matte black PCB, titanium gray, pure white",
  "warm sandstone, anodized charcoal, muted teal accent, satin aluminum",
  "deep espresso wood, gunmetal black, brushed chrome, warm greige",
  "cool stone gray, matte obsidian, pale aluminum, subtle emerald LED hint",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 140; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 139) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "precisely staged for authentic real-world editorial computer hardware review photography";
  const prompt = `${subject}, ${chosen.angle}, set on a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 26) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 26, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

function syncImageIntoArticleJson(slug, info, altText) {
  const artPath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(artPath)) return;
  try {
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    art.requiresImage = true;
    art.image = info.imagePath;
    art.imageWidth = info.width;
    art.imageHeight = info.height;
    art.imageAlt = art.imageAlt || altText;
    fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
  } catch {
    // ignore if article not written yet
  }
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      const info = {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
      syncImageIntoArticleJson(item.slug, info, item.title);
      return info;
    }
  }

  const existingDiskCount = countExistingImagesOnDisk();
  const existingLoggedSlugs = new Set(usedPrompts.map((u) => u.slug));
  if (
    existingDiskCount >= MAX_TOTAL_IMAGES ||
    (!existingLoggedSlugs.has(item.slug) && existingLoggedSlugs.size >= MAX_TOTAL_IMAGES)
  ) {
    throw new Error(
      `STRICT IMAGE CAP REACHED (${existingDiskCount}/${MAX_TOTAL_IMAGES} on disk, ${existingLoggedSlugs.size}/${MAX_TOTAL_IMAGES} logged): Blocking API call for ${item.slug}`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-qdlp-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(String(err.message || err))) {
        throw err;
      }
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data) throw lastErr || new Error(`Image API failed for ${item.slug}`);

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  fs.writeFileSync(outPath, opt.buffer);

  const nextUsed = usedPrompts.filter((u) => u.slug !== item.slug);
  nextUsed.push({
    slug: item.slug,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    model: data.model || "gpt-image-2.5-flare",
    quality: data.quality || "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(nextUsed);

  const info = {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    cached: false,
  };
  syncImageIntoArticleJson(item.slug, info, item.title);
  return info;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const requestedSlugs = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const imageItems = plan.filter((x) => x.type === "transactional" && x.requiresImage === true);
  const targets =
    requestedSlugs.length > 0
      ? imageItems.filter((x) => requestedSlugs.includes(x.slug))
      : imageItems;

  console.log(`Generating/verifying ${targets.length} image(s) (cap ${MAX_TOTAL_IMAGES})...`);
  let used = loadUsedPrompts();
  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const info = await generateImageForItem(item, imageItems.indexOf(item), used);
    used = loadUsedPrompts();
    console.log(
      `  [${i + 1}/${targets.length}] ${item.slug}.webp -> ${(info.bytes / 1024).toFixed(1)} KB (${info.width}x${info.height}) ${
        info.cached ? "(cached)" : "(generated)"
      }`
    );
  }
  console.log(`Total WebP images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
}
