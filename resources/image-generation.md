# Jiva Greens Image Generation Manifest

Every image slot on the site. Slot names, dimensions, aspect ratios and composition rules are **fixed**. Do not change them without an explicit instruction.

---

## Pipeline

```text
gardening images/<source>.png   ->   npm run images   ->   public/images/<slot>.webp
```

1. Drop generated source artwork into `gardening images/` at the highest resolution you can produce, using the **source filename** listed for the slot.
2. Run `npm run images`. Slots whose source has not arrived yet are listed and skipped, so images can be delivered a few at a time.
3. For a new product category image, add `image` (with alt text describing the actual photograph) to that category in `data/productCategories.ts`. Until then the category still appears in the complete range index and on the Products page, just not as a photo card.
4. Extra photographs for a category page gallery go on the same category as `gallery` entries. The gallery falls back to the single `image` when there are none, and never pads itself with pictures of something else.

The script enforces each slot's aspect ratio by cover-cropping with sharp's attention strategy, never upscales, and encodes to WebP. The Open Graph card stays JPEG, because several social crawlers and messaging previews still handle WebP unreliably.

**Generate large.** The script cannot invent pixels. A slot whose source is smaller than its target ships at the smaller size, and the run prints `capped from ...`. Several current slots are capped for exactly this reason.

`public/images/` is generated output. Never hand-edit it; re-run the script.

---

## Visual direction

This is an **Indian gardening brand** serving homeowners, terrace and balcony gardeners, kitchen gardeners, farmers, nurseries, housing societies, institutions and professional landscapers. The photography has to look like it was shot in India.

### Base prompt (every slot)

> Photorealistic editorial photography shot in India. Natural daylight, warm low-angle sun, soft shadows. Shallow depth of field with a genuinely blurred background. Moderate saturation, slightly warm colour temperature, true-to-life greens. Realistic materials, realistic skin texture and natural expressions. Premium lifestyle-brand composition with clean negative space. Full-frame camera, 35 to 85mm lens.
>
> **Setting cues to draw on where the slot calls for a place:** Indian terrace and balcony gardens, courtyard and compound-wall gardens, kitchen gardens, apartment society landscaping, nursery polyhouses and shade-net houses, farm plots and bunds, tulsi, curry leaf, hibiscus, bougainvillea, marigold, jasmine, mango and neem trees, red laterite or black cotton soil, terracotta pots, jute grow bags.
>
> **Negative / avoid:** any text, lettering, signage, logos, watermarks, brand marks, stickers, printed slogans on clothing or aprons, printed labels on products. Cartoon, illustration, painting, 3D render, CGI, waxy or plastic skin, toy-like products. HDR, heavy vignette, heavy filters, oversaturated neon greens, cold blue light. Cluttered frames, generic Western stock-photo styling, European cypress, lavender or cottage-garden scenery, white studio backgrounds, showrooms, price tags, packaging, barcodes, shop shelves, checkout counters.

**Why the negatives matter:** this is a brand site, not a shop, so anything that reads as retail packaging breaks the positioning. And **baked-in text is the single most damaging failure mode**: several slots sit behind live headings, where lettering inside the photograph competes with the real typography and cannot be translated, restyled or made accessible.

---

## Current asset status

| Status | Slots | Issue |
|---|---|---|
| **Ship as is** | `hero-main`, `hero-detail`, `og-home` | Clean, no text. `og-home` has the right negative space in its left third. |
| **Regenerate (September 2026 audit)** | all 4 featured products, `why-choose`, `products-overview` | Rendered at full size in the homepage variants and in the Products hero, these carry **legible baked-in lettering**: slogans on crates, on the watering can body and on the spade blade, printed labels under the tools in `products-overview`, a leaf mark engraved on handles. Use the section 6 prompts, which now name each product exactly. |
| **Supplied, never generated** | the five brand marks | Delivered 20 September 2026 and live. See section 8b. They are trademarks: copied byte for byte, never drawn, traced, recoloured or re-encoded. |
| **Needed (new products)** | `tool-khurpi`, `tool-hedge-shears`, `tool-lawn-mower`, `tool-brush-cutter` | Four products added to `data/products.ts` after the product review. They stay off every photo grid until these arrive. |
| **Live, regeneration optional** | the 5 photographed hand-tool products | Good images, but they show Western tools (spade and fork, not phawda and gaiti) and do not form one series with the 9 new category shots below. Regenerate them with the series prompts if the grid should read as one shoot. |
| **Needed** | 15 of the 27 products | No image yet. Listed everywhere and shown as typographic cards; they become photo cards once delivered. The full pending list is in section 4. |
| **Acceptable, low priority** | `testimonial-01`, `testimonial-02`, `testimonial-03` | Subjects read as South Asian, which is right. Each carries small baked-in lettering on an apron or sign, illegible at the 44px display size. |
| **Regenerate** | `community-story`, the 4 solution images, `about-preview` | Western or Mediterranean settings, and the scene shots carry **large, legible baked-in signage**. `community-story` is the worst: it sits full bleed behind the "Growing Better Gardens Together" heading and its signs read through the scrim. |

`hero-main` is a Mediterranean garden (cypress, dry-stone wall, rolling hills). It is a beautiful frame that satisfies every composition rule, but it is not India. Regenerating it is a judgement call rather than a defect.

---

## Slots

### 1. Hero main plate

| | |
|---|---|
| **Source** | `gardening images/hero-main.png` |
| **Output** | `public/images/hero-main.webp` |
| **Ratio** | 3:2 |
| **Target** | 2400 x 1600 |
| **Alt** | A hand trowel and fork with hardwood handles resting on dark soil beside herb seedlings in a garden bed at sunrise |

**Subject:** An Indian kitchen garden or terrace bed in early-morning light. Foreground: premium gardening tools (hardwood-handled trowel and hand fork, forged steel heads) resting on dark soil beside a tray of seedlings. Mid-ground: healthy leafy plants, tulsi and curry leaf, dew still on the leaves. Background: a soft-focus Indian garden with a compound wall, terracotta pots and a trellis.

**Critical:** the most important image on the site. It bleeds off the right edge of the viewport on desktop, so **keep the subject in the left-to-centre half of the frame**. The pipeline crops this slot from the left for the same reason.

---

### 2. Hero overlapping detail plate

| | |
|---|---|
| **Source** | `gardening images/hero-detail.png` |
| **Output** | `public/images/hero-detail.webp` |
| **Ratio** | 4:5 |
| **Target** | 1000 x 1250 |
| **Alt** | Close-up of a pair of bypass pruning secateurs held over green foliage |

**Subject:** Tight vertical close-up of bypass secateurs with a timber handle and forged blade, held in a gardener's hand over green foliage. Very shallow depth of field, only the blade and the front of the hand sharp. Warm rim light along the metal edge.

---

### 3. About preview (regenerate)

| | |
|---|---|
| **Source** | `gardening images/about-preview.png` |
| **Output** | `public/images/about-preview.webp` |
| **Ratio** | 3:4 |
| **Target** | 1200 x 1600 |
| **Alt** | A gardener in an apron kneeling to plant seedlings in a raised timber bed on a bright afternoon |

**Subject:** Vertical editorial portrait of an Indian gardener at work, kneeling beside a raised bed on a terrace or in a courtyard garden, planting seedlings, sleeves rolled, soil on their hands, tools resting on the bed edge. The face may be partly turned away; this is about the work, not a headshot. Warm afternoon light, an established Indian garden softly blurred behind. **Plain apron and clothing, no printed text.**

---

### 4. Product series: withdrawn

There are no generated product photographs any more. On 24 December 2026 the client asked for every product to be shown only in their own catalogue photographs, so the `product-<slug>` slots were removed from `scripts/process-images.mjs` and their outputs deleted. Product imagery comes exclusively from `gardening images/products/<slug>/`, which `npm run images` copies into `public/images/products/` and lists in `data/productGallery.ts`. A product with no photograph renders a typographic card until the client supplies one. Do not generate a product image under any name.

### 5. Why Choose Us

| | |
|---|---|
| **Source** | `gardening images/why-choose.png` |
| **Output** | `public/images/why-choose.webp` |
| **Ratio** | 3:4 |
| **Target** | 1200 x 1600 |
| **Alt** | Macro detail of a forged steel tool head joined to a seasoned hardwood handle |

**Subject:** Vertical macro study of build quality: the join where a forged head meets its wooden handle. Visible grain, a riveted or socketed ferrule, fine tooling marks in the metal. Dramatic but soft directional light. This image has to say durability without a word of copy.

---

### 6. Featured product showcase

Eight slots: the four live products (regenerate, their current files carry lettering) and the four added after the September 2026 product review. Each prompt names the exact product, because the image has to show **that** tool: a khurpi, not "a gardening tool"; a rotary lawn mower, not "a garden machine".

| | |
|---|---|
| **Ratio** | 1:1 |
| **Target** | 1200 x 1200 (generate 2400 x 2400) |
| **Output** | `public/images/<slot>.webp` |

#### Set rules (every prompt below)

- **One series.** Same light, grade and camera language across all eight, so the grid reads as one commissioned shoot.
- **Surface.** Hand tools rest on undyed handloom linen laid over a weathered teak potting bench on an Indian terrace. Machinery stands on the ground it works: lawn, bund or plot. Never a white studio sweep.
- **Light.** Late-morning sun from camera left through light shade: warm, soft-edged shadows falling right, a gentle highlight along steel edges.
- **Camera.** Full-frame. 50mm for hand tools, three-quarter view from about 30 degrees above. 35mm at knee height for machinery. f/4, background falling off softly.
- **Composition.** The product whole and uncropped, filling 55 to 65 percent of the frame, centred slightly low. **Keep the top third calm and even** for overlaid labels and hover states.
- **Products.** Unbranded. Forged steel with honest tooling marks and a light oil sheen; seasoned sheesham or ash handles with visible grain. Machinery in the house colourway: deep botanical green housing, charcoal grey and brushed steel details, matte finish.
- **Negative, in addition to the base negatives:** any text, engraving, stamped marks, logos, model numbers or warning stickers; slogans on crates, boxes, cans or cloth; wooden crates with lettering; orange, yellow or red manufacturer colourways; packaging; price tags; people or hands; CGI or toy-like finish.

#### Prompts

| Slot and source | Product | Prompt | Alt text |
|---|---|---|---|
| `tool-pruning-shears` <br> source: `pruning-shears.png` | Bypass Pruning Secateurs | Photorealistic 1:1 product photograph of **bypass pruning secateurs**: a curved hardened carbon-steel upper blade that passes beside a thicker hooked lower blade, a brass pivot bolt, a coiled steel return spring between the handles and a small sliding safety catch, two seasoned sheesham handles with brass rivets. Closed at about 20 degrees, lying diagonally on undyed linen over a weathered teak bench, a cut sprig of hibiscus with two leaves beside the blade. Terrace garden softly blurred behind, terracotta pots out of focus. Late-morning warm light from the left, soft shadow falling right, 50mm lens, three-quarter view from 30 degrees above, f/4. Product fills 60 percent of the frame, top third calm. No text or engraving anywhere. | Bypass pruning secateurs with sheesham handles lying on linen beside a sprig of hibiscus |
| `tool-hand-trowel` <br> source: `hand-trowel.png` | Hardwood Hand Trowel | Photorealistic 1:1 product photograph of a **hand trowel**: a narrow, slightly dished forged-steel blade with a pointed tip, a solid round socket and a turned ash handle with a plain steel ferrule. Lying on undyed linen over a teak bench with a light scatter of dark potting soil, one folded jute grow bag at the edge of the frame. Same light, lens, angle and grade as the secateurs. Product fills 60 percent of the frame, top third calm. Plain handle with no carved or burnt marks, no text. | A forged steel hand trowel with an ash handle on soil-dusted linen |
| `tool-garden-spade` <br> source: `garden-spade.png` | Forged Garden Spade | Photorealistic 1:1 product photograph of a **forged garden spade** cropped to its head and lower shaft: a flat rectangular forged blade with a slightly curved cutting edge, rolled treads along the top edge for boot pressure and a long solid socket joining an ash shaft. Resting at a diagonal on a terrace floor of red Kota stone beside a heap of dark black cotton soil. Same light and grade, 50mm, 30 degrees from above. Blade fills 60 percent of the frame. **Plain steel blade with no engraving or printed words.** | The forged blade and socket of a garden spade beside a heap of black soil |
| `tool-watering-can` <br> source: `watering-can.png` | Galvanised Watering Can | Photorealistic 1:1 product photograph of a **galvanised steel watering can**, about 9 litres: a round body with a soldered seam, a top carrying handle and a rear handle, a long spout ending in a round brass rose with fine holes. Standing side-on on the teak bench beside two small terracotta pots of chilli seedlings, a few water droplets on the metal. Same light, 50mm at bench height, f/4. Can fills 60 percent of the frame. **Plain galvanised surface with nothing painted, stamped or printed on it.** | A galvanised watering can with a brass rose beside pots of chilli seedlings |
| `tool-khurpi` <br> source: `khurpi.png` | Forged Khurpi | Photorealistic 1:1 product photograph of a **khurpi, the Indian hand hoe and weeder**: a flat, roughly triangular hand-forged steel blade about 12 cm long, set at an angle to a short tang that enters a round, slightly waisted sheesham handle with a steel collar. The blade shows hammer marks and a bright honed edge. Lying on linen over the teak bench beside a small tuft of pulled weeds with soil on the roots, a jute grow bag of spinach blurred behind. Same light, 50mm, 30 degrees from above. Product fills 60 percent of the frame. Not a trowel and not a Western hoe. No text. | A hand-forged khurpi with a sheesham handle beside freshly pulled weeds |
| `tool-hedge-shears` <br> source: `hedge-shears.png` | Drop-Forged Hedge Shears | Photorealistic 1:1 product photograph of **drop-forged hedge shears**: two long straight carbon-steel blades of about 25 cm with a finely wavy cutting edge, a central bolt with a tension nut, a notch near the pivot for thicker stems and two long ash handles with rubber shock buffers. Blades slightly open, lying diagonally across the flat top of a neatly clipped ixora hedge, fresh clippings on the leaves. Bungalow garden blurred behind. Same light and grade, 50mm, 30 degrees from above. Shears fill 60 percent of the frame. Not secateurs and not a powered trimmer. No text. | Drop-forged hedge shears lying open on top of a freshly clipped hedge |
| `tool-lawn-mower` <br> source: `lawn-mower.png` | Rotary Electric Lawn Mower | Photorealistic 1:1 product photograph of a **rotary electric lawn mower**: a low deck in deep botanical green with a charcoal grey rear grass-collection box, four wheels with a single-lever height adjuster, a folding tubular steel handle with a trigger switch bar and a neatly coiled grey power cable. Standing three-quarter on at the edge of a half-mown lawn in an Indian housing society garden, a crisp line between mown and unmown grass leading in from the lower left, low hedges and palms blurred behind. Same warm light, 35mm at knee height, f/4. Mower fills 60 percent of the frame, top third calm. Unbranded, no stickers. | A green rotary electric lawn mower at the edge of a half-mown society lawn |
| `tool-brush-cutter` <br> source: `brush-cutter.png` | Petrol Brush Cutter | Photorealistic 1:1 product photograph of a **petrol brush cutter**: a compact two-stroke engine in deep botanical green and charcoal with a recoil starter and fuel tank, a long straight aluminium shaft, a bike-style handlebar with a throttle grip, a padded shoulder harness and, at the far end, a gear head with a three-tooth steel blade under a charcoal guard. Lying diagonally across the boundary between tall uncut grass and a freshly cleared strip on a farm bund in Maharashtra, a neem tree blurred behind. Same warm light, 35mm at knee height. The whole machine in frame, filling 60 percent of it. Unbranded, no stickers, no orange. | A petrol brush cutter lying where tall grass meets a freshly cleared strip on a farm bund |

After a new product image arrives, add `image` (the src and the alt text above) to that product in `data/products.ts`. Nothing else changes: it then appears on every photo grid that shows featured products.

---

### 7. Solutions (regenerate)

These four illustrate the gardening solutions shown on Home, on About and across the variants. There is no Services page, so they never appear on their own: each is always beside the copy that explains it.

All four: **16:10**, **1600 x 1000**. More human than the product shots: people, hands, conversation, activity. One consistent grade across the set. **All clothing and signage plain, no printed slogans, no lettering anywhere in frame.**

| Output | Source | Alt | Subject |
|---|---|---|---|
| `service-tool-selection.webp` | `tool-selection.png` | Two people examining a selection of gardening tools together at a workbench | Two Indian people at a counter or workbench going over a selection of tools together, one pointing at a handle. Advisory, unhurried, warm. |
| `service-garden-setup.webp` | `garden-setup.png` | A new raised garden bed being assembled and filled with soil | A terrace or courtyard garden being set up: grow bags and a raised bed part-filled, tools and soil around it, work visibly in progress. |
| `service-tool-care.webp` | `tool-care.png` | Hands sharpening and oiling a garden tool blade at a workbench | Hands cleaning, sharpening and oiling a blade with a whetstone, oiled cloth and wire brush. Close and tactile. |
| `service-professional-support.webp` | `professional-support.png` | A professional gardening team working together on a landscaped residential garden | A small Indian landscaping crew at work in an apartment society or bungalow garden, two or three people, wide enough to read as a crew. **Plain uniforms, no printed text.** |

---

### 8. Products page and client logos

#### 8a. Products page overview (regenerate)

Replaces the three Resources slots, retired when Resources was replaced by Clients. `resource-essential-tools` and `resource-clean-maintain` are gone; `resource-choosing-tools` was kept and renamed `products-overview`, because a bench of tools laid out for comparison is exactly what the Products page opens with.

| | |
|---|---|
| **Source** | `gardening images/choosing-tools.png` |
| **Output** | `public/images/products-overview.webp` |
| **Ratio** | 4:3 |
| **Target** | 1200 x 900 |
| **Alt** | Several gardening tools laid out side by side on a bench for comparison |

**Subject:** Several Indian gardening tools laid out for comparison on a weathered teak bench, viewed from above at a slight angle: a khurpi, a hand trowel, bypass secateurs, a hand cultivator and a pair of gloves, with visibly different handle types and blade shapes. Late-afternoon light from camera left.

**Critical:** the current asset carries **printed labels under the tools**. It sits beside the Products page heading, so that lettering has to go.

#### 8b. Brand wall (supplied, never generated)

The Clients page carries a wall of the manufacturer brands the business stocks. Five marks were supplied on 20 September 2026 and are live: STIHL, Falcon Garden Tools, Concorde, Milan and Kamlesh Lawn Mowers.

**These are brands, not customers.** The client's old site files them under `images/clients/`, but the marks are unmistakably manufacturers. They are presented on the site as the brands stocked, which is both true and the stronger claim. Customer logos, if any are ever supplied and approved, belong in a separate list rather than mixed into this one.

**Never generate, draw, trace or recolour one of these.** They are trademarks belonging to other companies. `npm run images` copies everything in `gardening images/clients/` into `public/images/clients/` **byte for byte**: no resize, no re-encode, no crop, no trim. The wall then places each mark on a white cell, contains it inside that cell, and serves it `unoptimized` so the exact supplied file reaches the browser.

| | |
|---|---|
| **Source** | `gardening images/clients/<brand-slug>.<ext>` |
| **Output** | `public/images/clients/<brand-slug>.<ext>`, copied unaltered |
| **Format** | Whatever the brand supplies. Transparent PNG or SVG is best; the five current marks are 160 x 85 JPEGs on white, which is why the cells are white in both themes |
| **Alt** | The company name, for example: Logo of STIHL |

The wall contains each mark inside its own cell and never crops or stretches it, so a wide lockup and a square badge can sit side by side, and it caps the rendered width at 130px so the small originals are never scaled up into softness. Marks are shown in their own colours: no greyscale filter, because a trademark is placed, not treated.

**Adding a brand** is one file in `gardening images/clients/` and one entry in `brandMarks` in [data/clients.ts](../data/clients.ts).

---

### 9. Community and brand story (regenerate, highest priority)

| | |
|---|---|
| **Source** | `gardening images/community-story.png` |
| **Output** | `public/images/community-story.webp` |
| **Ratio** | 21:9 (ultrawide panoramic) |
| **Target** | 2520 x 1080 |
| **Alt** | A wide view of a thriving community garden with raised beds and gardeners at work in golden evening light |

**Subject:** Wide panoramic of a thriving Indian community or society garden at golden hour: rows of raised beds and grow bags, climbing frames heavy with gourds, marigold and hibiscus in flower, a few people working at a distance, long warm shadows.

**Two hard requirements:**

1. **No text or signage anywhere in the frame.** This image sits full bleed behind a white heading on a dark green scrim, and the current asset is full of readable wooden signs that show straight through.
2. **Keep the centre third simple and even in tone**, with no high-contrast hotspots through the middle, or the headline becomes unreadable. Detail belongs at the left and right edges.

---

### 10. Testimonials

All three: **1:1**, **400 x 400**. Small circular avatars: tight, warm, unposed. Vary age and appearance. Each must match the person described in [data/testimonials.ts](../data/testimonials.ts).

| Output | Source | Person | Alt |
|---|---|---|---|
| `testimonial-01.webp` | `testimonial-01.png` | Woman, terrace gardener, Kochi | Portrait of a smiling gardener holding a potted plant in a flowering garden |
| `testimonial-02.webp` | `testimonial-02.png` | Older man, kitchen gardener, Pune | Portrait of a smiling older gardener standing beside raised vegetable beds |
| `testimonial-03.webp` | `` `testimonial-03.png `` | Younger man, landscape contractor, Chandigarh | Portrait of a landscaping professional leaning on a tool handle at a work site |

**Subject:** Natural outdoor head-and-shoulders portrait of an Indian gardener, garden softly blurred behind, warm daylight, relaxed and genuine expression. No studio backdrop, no corporate headshot styling, **no printed text on aprons or clothing**.

---

### 11. Open Graph share image

| | |
|---|---|
| **Source** | `gardening images/og-home..png` |
| **Output** | `public/images/og-home.jpg` (**JPEG, not WebP**) |
| **Ratio** | 1.91:1 |
| **Target** | 1200 x 630 |

**Subject:** A cinematic wide crop of garden tools laid on soil in warm light, with clear open space in the **left third** where a title could sit. No text in the image.

**Where it appears:** Google, X, LinkedIn, Slack and WhatsApp link previews. It is the first impression for anyone who receives a link, so it deserves the same care as the hero.

---

### 12. 404 illustration (optional)

The 404 page already ships with an animated SVG scene drawn in code: a garden path whose footprint trail wanders off toward a crooked "404" signpost. It needs no image. Use this prompt only if you want a richer illustrated backdrop to replace or sit behind it.

| | |
|---|---|
| **Source** | `gardening images/not-found-garden-path.png` |
| **Ratio** | 15:14 (matches the 600 by 560 scene) |
| **Target** | 1800 x 1680 |
| **Alt** | Not needed: decorative, hidden from assistive technology |

**Prompt:**

> Premium soft-matte 3D diorama illustration for a gardening brand's 404 page, 15:14. A small, calm Indian garden scene on a gentle mound: a winding pale stone stepping-stone path curves from the bottom centre toward the upper right and fades out, while a faint line of footprints wanders off the path to the left toward a crooked wooden signpost with a blank arrow-shaped board tilted about nine degrees, one plank snapped and lying in the grass at its foot. A small hand trowel lies dropped in the grass beside the path. Clusters of tulsi and fern-like fronds in the foreground corners, a low hill line and a soft warm sun glow in the upper right. Palette of botanical deep green, sage, cream and warm wood, matching hex tones #155A28, #A8C98D, #DCE9C9, #F3F1E7, #B88A5C. Soft global illumination, gentle ambient occlusion, clay-like matte materials with subtle texture, no harsh specular highlights. Isolated on a flat #F7F7EF background with generous empty space around the scene.
>
> **Negative:** any text or numbers on the sign (the "404" is added live on the page), logos, cartoon faces or characters, glossy plastic, neon colours, busy backgrounds, dramatic shadows, photographic realism, cluttered props.

---

## Checklist before running `npm run images`

- [ ] Source files are in `gardening images/` under the exact source names above
- [ ] Sources are at or above the target size, so nothing ships capped
- [ ] No text, signage, logos, watermarks or printed slogans anywhere in any frame
- [ ] The product category series (section 4) reads as one consistent shoot, with machinery in the green and charcoal house colourway
- [ ] The featured product set (section 6) reads as one consistent shoot
- [ ] The solutions set (section 7) reads as one consistent shoot
- [ ] No client logo has been generated, traced or recoloured (section 8b)
- [ ] Settings, people and vegetation read as Indian
- [ ] `hero-main` keeps its subject left of centre
- [ ] `community-story` has an even, uncluttered centre third
- [ ] Nothing in any frame suggests retail, packaging or pricing
- [ ] After running: new category images have `image` added in `data/productCategories.ts`, `npm run check` passes and the page shows no broken images
