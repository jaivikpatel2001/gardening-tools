/**
 * Source-asset pipeline: `gardening images/` to `public/images/`.
 *
 * Run with `npm run images`. Idempotent and incremental: re-run whenever new
 * source artwork lands. Slots whose source file is not there yet are listed and
 * skipped, so images can be delivered a few at a time.
 *
 * What it does per slot:
 *   1. Enforces the aspect ratio from resources/image-generation.md by
 *      cover-cropping, using sharp's attention strategy so the salient part of
 *      the frame survives the crop.
 *   2. Never upscales. The target size is clamped to what the source can
 *      actually provide at the required ratio, so no slot ships interpolated
 *      pixels.
 *   3. Encodes to WebP, except the Open Graph card, which stays JPEG because
 *      several social crawlers and messaging previews still handle WebP
 *      unreliably.
 *
 * next/image re-encodes these to AVIF or WebP per request at the size each
 * breakpoint asks for, so these files are masters, not what the browser gets.
 *
 * A newly processed tool category image is not shown on the site until its
 * `image` (with alt text describing the actual photograph) is added to that
 * category in data/toolCategories.ts.
 */
import sharp from "sharp";
import { copyFile, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

const SOURCE_DIR = "gardening images";
const OUT_DIR = "public/images";

/** @typedef {{ source: string, out: string, width: number, height: number, format?: "webp" | "jpeg", position?: string }} Slot */

/**
 * Slot table. The first batch of `source` names are the raw filenames as they
 * were delivered (several arrived with stray characters or a double extension),
 * which is why the mapping is explicit rather than inferred. Slots added later
 * use clean names that match their output.
 */
/** @type {Slot[]} */
const SLOTS = [
  // Hero and About: the manufacturer's own photographs of Kamlesh mowers, from
  // kamleshlawnmower.com. Real machines, not generated artwork, which is what
  // the brief asks the site to lead with. All are kept at or below their
  // source size because the script never upscales.
  //
  // The hero is a scroll-driven sequence: three mowers in the same evening
  // light at 4:5, then the cutting cylinder taking over the whole stage. The
  // cylinder is cropped from the centre so the blades and the clippings, not
  // the sun or the foreground grass, fill the 16:10 frame.
  { source: "hero-electric.jpg", out: "hero-electric", width: 674, height: 842 },
  { source: "hero-petrol.jpg", out: "hero-petrol", width: 674, height: 842 },
  { source: "hero-manual.jpg", out: "hero-manual", width: 674, height: 842 },
  { source: "hero-cylinder.jpg", out: "hero-cylinder", width: 1792, height: 1120, position: "centre" },
  { source: "about-mower.jpg", out: "about-mower", width: 600, height: 600 },

  // Home, beside the "What we offer" heading. A planting bench, no product of ours.
  { source: "garden-accessories.png", out: "offer-bench", width: 1448, height: 760, position: "centre" },

  // About
  { source: "about-preview.png", out: "about-preview", width: 1200, height: 1600 },


  // Why choose us
  { source: "why-choose.png", out: "why-choose", width: 1200, height: 1600 },


  // Solutions (16:10)
  { source: "tool-selection.png", out: "service-tool-selection", width: 1600, height: 1000 },
  { source: "garden-setup.png", out: "service-garden-setup", width: 1600, height: 1000 },
  { source: "tool-care.png", out: "service-tool-care", width: 1600, height: 1000 },
  { source: "professional-support.png", out: "service-professional-support", width: 1600, height: 1000 },

  // Products page overview (4:3). Formerly the "choosing tools" resource image,
  // kept and renamed when Resources was replaced by Clients: the frame is a
  // comparison of tools on a bench, which is exactly what the Products page
  // opens with. The other two resource slots were retired with the section.
  { source: "choosing-tools.png", out: "products-overview", width: 1200, height: 900 },

  // Community story (21:9)
  { source: "community-story.png", out: "community-story", width: 2520, height: 1080 },

  // Testimonials (1:1)
  { source: "testimonial-01.png", out: "testimonial-01", width: 400, height: 400 },
  { source: "testimonial-02.png", out: "testimonial-02", width: 400, height: 400 },
  { source: "`testimonial-03.png", out: "testimonial-03", width: 400, height: 400 },

  // Open Graph card
  { source: "og-home..png", out: "og-home", width: 1200, height: 630, format: "jpeg" },
];

/**
 * The client's logo, taken from their existing site (jivagreens.com). It is
 * only trimmed of transparent margin and re-saved losslessly: a trademark is
 * never recoloured, cropped into or re-drawn here. Where it sits on a dark
 * surface, the Logo component gives it a white plate instead.
 */
const LOGO = { source: "jiva-logo.png", out: "brand/jiva-logo.png" };

async function processLogo() {
  const outputPath = join(OUT_DIR, LOGO.out);
  await mkdir(join(OUT_DIR, "brand"), { recursive: true });
  const info = await sharp(join(SOURCE_DIR, LOGO.source))
    .trim()
    .png({ compressionLevel: 9 })
    .toFile(outputPath);
  console.log(`${LOGO.out.padEnd(30)} ${info.width}x${info.height}  (logo, trimmed, lossless)`);
}

/**
 * Manufacturer marks for the brand wall on the Clients page, taken from the
 * client's existing site. These are other companies' trademarks, so they are
 * copied through byte for byte: no resize, no re-encode, no crop, no trim and
 * no recolour. The wall places them on a white cell and contains them inside
 * it, which is the only handling a third-party mark gets.
 *
 * Anything dropped into `gardening images/clients/` is copied, so adding a
 * brand is a file and a `data/clients.ts` entry.
 */
const BRAND_MARK_DIR = "clients";

async function processBrandMarks() {
  const sourceDir = join(SOURCE_DIR, BRAND_MARK_DIR);
  let files;
  try {
    files = await readdir(sourceDir);
  } catch {
    return 0;
  }

  const marks = files.filter((name) => /.(png|jpe?g|svg|webp)$/i.test(name));
  if (marks.length === 0) return 0;

  await mkdir(join(OUT_DIR, BRAND_MARK_DIR), { recursive: true });
  for (const name of marks) {
    await copyFile(join(sourceDir, name), join(OUT_DIR, BRAND_MARK_DIR, name));
  }
  console.log(`${(BRAND_MARK_DIR + "/").padEnd(30)} ${marks.length} brand marks (copied unaltered)`);
  return marks.length;
}

/**
 * The client's own product photographs, from their existing site.
 *
 * These are catalogue shots rather than the staged garden photography the rest
 * of the site uses, so they get their own treatment: **contained**, never
 * cover-cropped, on a white ground at one fixed ratio. A gallery of the same
 * product from four angles has to read as one set, and half of these are
 * portrait or panoramic, so cropping them to a common ratio would cut the
 * product in half.
 *
 * Nothing is enlarged. The older sources top out around 800px, so the canvas
 * is 800 x 600 and a smaller shot sits centred within it rather than being
 * interpolated up to fill it. Several of those older shots carry a thin green
 * frame from the old site's template; `trim` takes the frame off, and leaves a
 * shot that has no frame alone apart from its white margin.
 *
 * The map the site reads, `data/productGallery.ts`, is written here from what
 * landed, so the two can never disagree. At most eight shots per product.
 */
const PRODUCT_PHOTO_DIR = "products";
const PRODUCT_PHOTO = { width: 800, height: 600 };
const PRODUCT_GALLERY_FILE = "data/productGallery.ts";
const PRODUCT_GALLERY_CAP = 8;

function titleFromSlug(slug) {
  return slug
    .split("-")
    .map((word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

async function writeProductGallery(sets) {
  const lines = [
    "import type { ImageAsset } from \"@/types/content\";",
    "",
    "/**",
    " * Product photographs from the client's own sites, by product slug.",
    " *",
    " * **Generated by `npm run images`.** Do not hand-edit: drop photographs into",
    " * `gardening images/products/<slug>/` and re-run the script, which writes the",
    " * files into `public/images/products/<slug>/` and this map from what landed.",
    " *",
    " * Catalogue shots on a white ground at one ratio, contained rather than",
    " * cover-cropped. Kept out of `data/productCategories.ts`, which is written by",
    " * hand, so either file can be regenerated or edited without touching the other.",
    " *",
    " * The alt text names the product and the position in the set, which is true",
    " * but thin, and is still waiting for a pass by someone who has looked at them.",
    " */",
    "export const productGallery: Record<string, readonly ImageAsset[]> = {",
  ];
  for (const [slug, count] of sets) {
    const title = titleFromSlug(slug);
    lines.push(`  "${slug}": [`);
    for (let index = 1; index <= Math.min(count, PRODUCT_GALLERY_CAP); index++) {
      const n = String(index).padStart(2, "0");
      lines.push(
        `    { src: "/${OUT_DIR.replace(/^public\//, "")}/${PRODUCT_PHOTO_DIR}/${slug}/${n}.webp", alt: "${title}, catalogue photograph ${index}" },`,
      );
    }
    lines.push("  ],");
  }
  lines.push("};", "");
  await writeFile(PRODUCT_GALLERY_FILE, lines.join("\n"));
}

async function processProductPhotos() {
  const sourceRoot = join(SOURCE_DIR, PRODUCT_PHOTO_DIR);
  let slugs;
  try {
    slugs = await readdir(sourceRoot, { withFileTypes: true });
  } catch {
    return 0;
  }

  let count = 0;
  /** @type {[string, number][]} */
  const sets = [];
  for (const entry of slugs) {
    if (!entry.isDirectory()) continue;

    const from = join(sourceRoot, entry.name);
    const to = join(OUT_DIR, PRODUCT_PHOTO_DIR, entry.name);
    const files = (await readdir(from)).filter((name) => /\.(jpe?g|png|webp)$/i.test(name)).sort();
    if (files.length === 0) continue;

    await mkdir(to, { recursive: true });

    for (let index = 0; index < files.length; index++) {
      const out = join(to, String(index + 1).padStart(2, "0") + ".webp");
      await sharp(join(from, files[index]))
        .trim({ threshold: 40 })
        .resize({
          width: PRODUCT_PHOTO.width,
          height: PRODUCT_PHOTO.height,
          fit: "contain",
          background: "#ffffff",
          withoutEnlargement: true,
        })
        .webp({ quality: 82 })
        .toFile(out);
      count += 1;
    }

    sets.push([entry.name, files.length]);
    console.log(`${(PRODUCT_PHOTO_DIR + "/" + entry.name).padEnd(46)} ${String(files.length).padStart(3)} photographs`);
  }

  if (sets.length > 0) await writeProductGallery(sets);
  return count;
}

/**
 * Home page showcase artwork: product tiles, the machinery banner and the leaf
 * sprig, composed from the client's photographs by `compose-showcase.py` at
 * their final size. Encoded only: no crop, and the transparent ones stay so.
 */
const SHOWCASE_DIR = "showcase";

async function processShowcase() {
  let files;
  try {
    files = (await readdir(join(SOURCE_DIR, SHOWCASE_DIR))).filter((name) => name.endsWith(".png"));
  } catch {
    return 0;
  }
  await mkdir(join(OUT_DIR, SHOWCASE_DIR), { recursive: true });
  for (const name of files) {
    await sharp(join(SOURCE_DIR, SHOWCASE_DIR, name))
      .webp({ quality: 86 })
      .toFile(join(OUT_DIR, SHOWCASE_DIR, name.replace(/\.png$/, ".webp")));
  }
  console.log(`${(SHOWCASE_DIR + "/").padEnd(30)} ${files.length} showcase images`);
  return files.length;
}

function outputName(slot) {
  return `${slot.out}.${slot.format === "jpeg" ? "jpg" : "webp"}`;
}

/**
 * Largest size at the required ratio that the source can fill without being
 * enlarged. sharp's `withoutEnlargement` is not enough on its own: with
 * `fit: cover` it silently abandons the requested ratio when the target is
 * larger than the source, which would let mismatched crops through.
 */
function fitWithinSource(target, source) {
  const ratio = target.width / target.height;
  const maxWidth = Math.min(target.width, source.width, source.height * ratio);
  return {
    width: Math.round(maxWidth),
    height: Math.round(maxWidth / ratio),
  };
}

async function processSlot(slot) {
  const inputPath = join(SOURCE_DIR, slot.source);
  const outputPath = join(OUT_DIR, outputName(slot));

  const image = sharp(inputPath);
  const meta = await image.metadata();
  const size = fitWithinSource(slot, { width: meta.width ?? 0, height: meta.height ?? 0 });

  const pipeline = image.resize({
    width: size.width,
    height: size.height,
    fit: "cover",
    // `left` keeps the hero's subject in frame: the layout bleeds that image off
    // the right edge of the viewport, so a centre crop would push the subject
    // under the fold of the plate.
    position: slot.position ?? sharp.strategy.attention,
  });

  if (slot.format === "jpeg") {
    await pipeline.jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(outputPath);
  } else {
    await pipeline.webp({ quality: 82, effort: 6 }).toFile(outputPath);
  }

  const [inStat, outStat] = await Promise.all([stat(inputPath), stat(outputPath)]);
  const capped = size.width < slot.width ? ` (capped from ${slot.width}px, source is only ${meta.width}px)` : "";

  return {
    sourceBytes: inStat.size,
    outputBytes: outStat.size,
    line:
      `${slot.out.padEnd(30)} ${String(size.width).padStart(4)}x${String(size.height).padEnd(4)} ` +
      `${String(Math.round(outStat.size / 1024)).padStart(5)} KB  (was ${Math.round(inStat.size / 1024)} KB)${capped}`,
  };
}

async function run() {
  await mkdir(OUT_DIR, { recursive: true });

  const available = new Set(await readdir(SOURCE_DIR));
  const ready = SLOTS.filter((slot) => available.has(slot.source));
  const pending = SLOTS.filter((slot) => !available.has(slot.source));

  if (available.has(LOGO.source)) await processLogo();
  await processBrandMarks();
  await processProductPhotos();
  await processShowcase();

  let sourceBytes = 0;
  let outputBytes = 0;

  for (const slot of ready) {
    const result = await processSlot(slot);
    sourceBytes += result.sourceBytes;
    outputBytes += result.outputBytes;
    console.log(result.line);
  }

  if (ready.length > 0) {
    console.log(
      `\n${ready.length} images: ${(sourceBytes / 1024 / 1024).toFixed(1)} MB to ` +
        `${(outputBytes / 1024 / 1024).toFixed(1)} MB ` +
        `(${Math.round((1 - outputBytes / sourceBytes) * 100)}% smaller)`,
    );
  }

  if (pending.length > 0) {
    console.log(`\n${pending.length} slot(s) waiting for source artwork in "${SOURCE_DIR}/":`);
    for (const slot of pending) {
      console.log(`  - ${slot.source.padEnd(32)} -> ${OUT_DIR}/${outputName(slot)}`);
    }
  }
}

run();
