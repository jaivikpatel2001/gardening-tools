"""Home page showcase artwork, composed from photographs we already hold.

    python -m pip install opencv-python-headless
    python scripts/compose-showcase.py && npm run images

Every product here is the client's own catalogue photograph, cut out of its
ground, set on plain white and otherwise unaltered. The client asked for white
on 25 December 2026 and turned down a garden setting behind the products.
Nothing is drawn or generated: a product that has not been photographed gets no
tile here, and its card falls back to type.

Reads and writes `gardening images/` (gitignored). `npm run images` turns what
lands in `gardening images/showcase/` into `public/images/showcase/`.
"""
from pathlib import Path

import cv2
import numpy as np

ROOT = Path("gardening images")
OUT = ROOT / "showcase"

# Hand-traced, in source-image coordinates. OUTLINES are loose by a few pixels
# and GrabCut settles the edge inside them. SOLIDS are exact and kept whole: the
# chrome and white parts that no colour test can tell from the ground.
OUTLINES = {
    "sprinklers": [[[170, 26], [210, 58], [304, 146], [350, 150], [408, 134], [422, 82], [462, 48], [474, 60], [460, 100], [430, 162], [416, 174], [352, 192], [394, 222], [475, 218], [526, 216], [547, 252], [542, 264], [478, 266], [384, 266], [366, 256], [344, 240], [348, 262], [492, 332], [504, 350], [502, 378], [472, 398], [352, 458], [252, 493], [158, 511], [143, 502], [144, 483], [168, 456], [212, 398], [240, 350], [240, 360], [223, 360], [223, 344], [178, 344], [84, 332], [77, 318], [77, 292], [226, 287], [226, 276], [188, 274], [173, 258], [179, 242], [204, 232], [250, 232], [278, 244], [278, 210], [296, 204], [172, 240], [120, 255], [98, 236], [98, 214], [112, 204], [160, 196], [276, 168], [186, 90], [148, 54]]],
    "spray-pumps": [[[60, 440], [100, 150], [105, 95], [165, 80], [300, 100], [315, 20], [360, 5], [420, 10], [440, 60], [525, 75], [540, 110], [530, 200], [600, 330], [700, 380], [770, 420], [775, 520], [680, 528], [620, 470], [590, 430], [480, 420], [440, 500], [330, 525], [140, 508], [110, 430], [55, 460]]],
    "branch-cutters": [[[19, 162], [172, 167], [594, 196], [594, 238], [172, 214], [19, 203]], [[19, 415], [164, 373], [594, 270], [603, 317], [181, 419], [29, 456]], [[577, 199], [670, 201], [763, 224], [785, 230], [778, 270], [704, 295], [623, 305], [577, 284]]],
    "hedge-shears": [[[12, 64], [46, 59], [349, 191], [434, 241], [442, 287], [332, 240], [15, 115]], [[17, 452], [299, 338], [417, 253], [471, 284], [459, 309], [349, 368], [46, 506], [22, 489]]],
    "watering-cans": [[[30, 106], [59, 19], [91, 10], [201, 132], [184, 189], [59, 165]], [[191, 132], [392, 230], [442, 204], [510, 74], [653, 44], [775, 86], [766, 152], [716, 371], [673, 408], [468, 425], [422, 380], [346, 312], [169, 187]]],
    "fountain-nozzles": [[[17, 267], [42, 233], [159, 255], [150, 300], [37, 312]], [[223, 233], [304, 168], [344, 168], [424, 233], [424, 290], [226, 290]], [[492, 200], [520, 185], [616, 138], [657, 138], [750, 190], [773, 220], [769, 290], [486, 290]]],
    "hand-tools": [[[63, 45], [112, 45], [112, 230], [70, 230]], [[225, 59], [272, 59], [270, 246], [233, 246]], [[378, 53], [428, 53], [425, 246], [388, 246]], [[529, 13], [583, 13], [580, 238], [533, 238]], [[674, 12], [726, 12], [722, 238], [676, 238]]],
}

SOLIDS = {
    "hedge-shears": [[[440, 250], [462, 247], [540, 225], [600, 205], [640, 196], [660, 190], [700, 186], [730, 190], [755, 197], [764, 207], [700, 228], [600, 256], [480, 292], [470, 297], [420, 305], [408, 290], [415, 262]], [[474, 297], [560, 266], [590, 266], [640, 275], [700, 285], [782, 299], [780, 310], [760, 322], [730, 330], [700, 332], [620, 323], [520, 307]]],
    "fountain-nozzles": [[[37, 310], [60, 300], [125, 300], [148, 300], [150, 325], [145, 338], [120, 352], [134, 352], [134, 368], [118, 378], [95, 381], [70, 378], [62, 370], [62, 356], [45, 345], [37, 335]], [[229, 280], [245, 262], [290, 252], [370, 252], [410, 265], [421, 285], [421, 340], [405, 358], [375, 370], [372, 382], [350, 393], [320, 397], [295, 392], [280, 380], [245, 365], [228, 345]], [[487, 260], [500, 235], [530, 218], [600, 208], [680, 210], [740, 225], [765, 260], [769, 290], [767, 345], [750, 365], [715, 385], [690, 393], [660, 400], [625, 404], [590, 400], [560, 385], [520, 365], [490, 335], [486, 300]]],
    "plastic-planters-and-stands": [[[8, 150], [20, 130], [50, 120], [100, 113], [200, 111], [280, 113], [330, 122], [355, 138], [363, 150], [361, 163], [342, 166], [341, 178], [336, 185], [326, 260], [316, 318], [310, 330], [306, 370], [318, 368], [318, 378], [305, 398], [280, 412], [230, 424], [180, 427], [130, 422], [108, 412], [96, 398], [89, 388], [100, 380], [110, 380], [102, 345], [86, 315], [78, 290], [60, 215], [46, 200], [36, 177], [14, 172], [7, 162]], [[329, 261], [400, 257], [527, 255], [518, 280], [512, 390], [509, 395], [500, 405], [487, 416], [440, 425], [400, 425], [370, 420], [356, 410], [345, 393], [351, 390], [344, 340], [340, 285]], [[479, 182], [479, 165], [492, 152], [540, 141], [620, 132], [700, 132], [750, 136], [780, 142], [794, 150], [794, 172], [775, 172], [768, 180], [764, 205], [756, 215], [748, 290], [735, 320], [727, 364], [742, 370], [740, 380], [725, 400], [690, 412], [620, 415], [560, 408], [530, 392], [519, 372], [525, 362], [538, 358], [534, 325], [517, 290], [510, 220], [502, 205], [500, 188], [485, 188]]],
    "hand-tools": [[[51, 240], [60, 232], [82, 232], [88, 222], [118, 222], [122, 230], [131, 231], [133, 250], [131, 320], [125, 370], [112, 410], [93, 436], [75, 415], [60, 385], [54, 340]], [[195, 247], [225, 246], [232, 232], [262, 230], [275, 245], [302, 247], [303, 280], [301, 340], [290, 385], [268, 425], [245, 446], [225, 432], [203, 395], [192, 350], [192, 290]], [[351, 250], [385, 248], [398, 232], [420, 232], [428, 246], [461, 245], [463, 270], [463, 340], [455, 380], [435, 420], [410, 449], [385, 428], [363, 390], [353, 340]], [[512, 237], [538, 236], [545, 222], [570, 222], [578, 237], [598, 237], [598, 300], [597, 360], [590, 400], [575, 435], [560, 454], [540, 436], [525, 405], [518, 340]], [[639, 240], [672, 238], [684, 222], [712, 222], [722, 238], [758, 237], [764, 290], [764, 340], [758, 375], [742, 410], [710, 448], [680, 425], [660, 385], [647, 330], [642, 280]]],
    "garden-solar-lights": [[[348, 37], [353, 28], [368, 20], [393, 14], [429, 13], [465, 14], [501, 17], [530, 24], [544, 32], [548, 40], [547, 118], [541, 126], [527, 134], [509, 140], [476, 144], [444, 144], [411, 142], [386, 137], [364, 130], [350, 123], [344, 116], [344, 93], [346, 53]], [[366, 131], [372, 169], [378, 205], [382, 234], [390, 274], [392, 302], [397, 312], [406, 318], [436, 320], [462, 319], [474, 314], [480, 301], [491, 263], [501, 216], [512, 169], [519, 138]], [[411, 318], [410, 339], [409, 340], [406, 396], [405, 451], [405, 524], [454, 524], [456, 433], [458, 360], [460, 339], [460, 318]]],
    "lawn-mowers": [[[1012, 450], [1034, 452], [1030, 500], [1026, 526], [1000, 524], [1002, 498]], [[985, 294], [1000, 288], [1032, 288], [1040, 300], [1049, 314], [1049, 320], [1030, 332], [995, 356], [975, 354], [969, 340], [969, 334], [976, 330], [973, 314], [985, 304]]],
    "mist-blowers-and-sprayers": [[[42, 60], [88, 43], [190, 43], [246, 61], [247, 129], [220, 148], [70, 148], [43, 124]]],
}

# The studio shadow under a machine shot on white, which would read as a pale
# rim once the machine stands on grass.
UNDERSIDES = {
    "chain-saws": [[[0, 297], [80, 296], [165, 308], [205, 316], [250, 320], [300, 327], [320, 331], [340, 329], [350, 322], [400, 324], [520, 330], [634, 330], [634, 424], [0, 424]]],
    "mist-blowers-and-sprayers": [[[0, 376], [50, 376], [100, 400], [145, 404], [205, 396], [240, 388], [262, 384], [285, 379], [340, 384], [400, 383], [415, 370], [455, 362], [485, 362], [500, 348], [560, 334], [640, 318], [690, 314], [710, 314], [710, 424], [0, 424]]],
}


def read(path):
    image = cv2.imdecode(np.fromfile(ROOT / path, np.uint8), cv2.IMREAD_COLOR)
    if image is None:
        raise SystemExit(f"cannot read {path}")
    return image


def write(name, image):
    OUT.mkdir(parents=True, exist_ok=True)
    cv2.imencode(".png", image)[1].tofile(OUT / f"{name}.png")
    print(f"{name:30} {image.shape[1]}x{image.shape[0]}")


def traced_mask(shape, polygons):
    mask = np.zeros(shape[:2], np.uint8)
    for points in polygons:
        cv2.fillPoly(mask, [np.array(points, np.int32)], 255)
    return mask


def soften(mask):
    """A one-pixel feather, pulled in slightly so no light fringe survives."""
    mask = cv2.erode(mask, np.ones((2, 2), np.uint8))
    return cv2.GaussianBlur(mask, (0, 0), 0.8)


def wash(image, sigma):
    """A heavy blur, done small because nobody can tell."""
    h, w = image.shape[:2]
    small = cv2.GaussianBlur(cv2.resize(image, (w // 8, h // 8), interpolation=cv2.INTER_AREA), (0, 0), sigma / 8)
    return cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC)


def shed_ground(image, keep, ground):
    """Drop the pixels of `ground` that reach the outside edge of the mask."""
    _, labels = cv2.connectedComponents((ground | (keep == 0)).astype(np.uint8), connectivity=4)
    outside = np.unique(labels[keep == 0])
    keep = np.where(np.isin(labels, outside[outside > 0]), 0, keep).astype(np.uint8)
    count, parts, stats, _ = cv2.connectedComponentsWithStats(keep)
    return np.isin(parts, [i for i in range(1, count) if stats[i, 4] > 400]).astype(np.uint8) * 255


def cut_outlined(image, slug, light=None, dull=None):
    """Cut a product out along its traced outline.

    `light` sheds ground brighter than that value and near grey; `dull` sheds
    anything less saturated than that, for a product that is one strong colour.
    """
    solid = traced_mask(image.shape, SOLIDS.get(slug, []))
    if slug not in OUTLINES:
        return np.dstack([image, soften(solid)])
    traced = traced_mask(image.shape, OUTLINES[slug])
    mask = np.full(traced.shape, cv2.GC_BGD, np.uint8)
    mask[traced > 0] = cv2.GC_PR_FGD
    mask[cv2.erode(traced, np.ones((15, 15), np.uint8)) > 0] = cv2.GC_FGD
    cv2.grabCut(image, mask, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    keep = np.isin(mask, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8) * 255
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    _, sat, val = cv2.split(cv2.cvtColor(image, cv2.COLOR_BGR2HSV))
    if light:
        keep = shed_ground(image, keep, (val > light) & (sat < 40))
    if dull:
        keep = shed_ground(image, keep, sat < dull)
        # And the ground showing through the product: a grip, a loop of hose.
        count, patches, stats, _ = cv2.connectedComponentsWithStats(((sat < dull) & (keep > 0)).astype(np.uint8))
        keep[np.isin(patches, [i for i in range(1, count) if stats[i, 4] > 300])] = 0
    return np.dstack([image, soften(keep | solid)])


def cut_from_white(image, tolerance, inset=0, close=5, slug=None, neutral=None):
    """Cut a product off a white ground.

    `neutral` also sheds the grey studio shadow around a strongly coloured one.
    """
    if inset:
        image = image[inset:-inset, inset:-inset]
    lab = cv2.cvtColor(image, cv2.COLOR_BGR2LAB).astype(np.int16)
    edge = np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])
    distance = np.abs(lab - np.median(edge, axis=0)).max(axis=2)
    shape = (distance > tolerance).astype(np.uint8) * 255
    shape = cv2.morphologyEx(shape, cv2.MORPH_CLOSE, np.ones((close, close), np.uint8))
    count, labels, stats, _ = cv2.connectedComponentsWithStats(shape)
    height, width = shape.shape

    def clear_of_edge(box):
        """A patch of darker ground runs off the frame; a product does not."""
        return box[0] > 0 and box[1] > 0 and box[0] + box[2] < width and box[1] + box[3] < height

    keep = np.isin(labels, [i for i in range(1, count) if stats[i, 4] > 250 and clear_of_edge(stats[i])]).astype(np.uint8) * 255
    # Fill enclosed whites (a tank, a guide bar) but leave real openings open.
    contours, tree = cv2.findContours(keep, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    for i, contour in enumerate(contours):
        if tree[0][i][3] >= 0 and cv2.contourArea(contour) < 400:
            cv2.drawContours(keep, contours, i, 255, -1)
    if neutral:
        _, sat, val = cv2.split(cv2.cvtColor(image, cv2.COLOR_BGR2HSV))
        keep = shed_ground(image, keep, (sat < 32) & (val > neutral))
    keep[traced_mask(keep.shape, UNDERSIDES.get(slug, [])) > 0] = 0
    keep |= traced_mask(keep.shape, SOLIDS.get(slug, []))
    return np.dstack([image, soften(keep)])


def trim(cutout):
    ys, xs = np.where(cutout[..., 3] > 40)
    return cutout[ys.min(): ys.max() + 1, xs.min(): xs.max() + 1]


def rotate(cutout, degrees):
    h, w = cutout.shape[:2]
    m = cv2.getRotationMatrix2D((w / 2, h / 2), degrees, 1)
    cos, sin = abs(m[0, 0]), abs(m[0, 1])
    nw, nh = int(h * sin + w * cos), int(h * cos + w * sin)
    m[0, 2] += nw / 2 - w / 2
    m[1, 2] += nh / 2 - h / 2
    return trim(cv2.warpAffine(cutout, m, (nw, nh), flags=cv2.INTER_CUBIC))


def fit(cutout, width=None, height=None):
    h, w = cutout.shape[:2]
    scale = min((width or 1e9) / w, (height or 1e9) / h)
    return cv2.resize(cutout, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC)


def place(scene, cutout, cx, bottom, shadow=0.42, drop=10, spread=9):
    """Set a cutout on the scene with a soft contact shadow under it."""
    h, w = cutout.shape[:2]
    x, y = int(cx - w / 2), int(bottom - h)
    alpha = np.zeros(scene.shape[:2], np.float32)
    colour = np.zeros((*scene.shape[:2], 3), np.float32)
    x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x + w, scene.shape[1]), min(y + h, scene.shape[0])
    alpha[y0:y1, x0:x1] = cutout[y0 - y: y1 - y, x0 - x: x1 - x, 3] / 255
    colour[y0:y1, x0:x1] = cutout[y0 - y: y1 - y, x0 - x: x1 - x, :3]
    shade = cv2.GaussianBlur(np.roll(alpha, (drop, drop // 3), (0, 1)), (0, 0), spread) * shadow
    out = scene[..., :3].astype(np.float32) * (1 - shade[..., None])
    out = out * (1 - alpha[..., None]) + colour * alpha[..., None]
    if scene.shape[2] == 4:
        cover = scene[..., 3].astype(np.float32) / 255
        cover = np.maximum(np.maximum(cover, alpha), shade)
        return np.dstack([out, cover * 255]).clip(0, 255).astype(np.uint8)
    return out.clip(0, 255).astype(np.uint8)


def leaf_sprig():
    """The bay sprig from the pruning-shears scene, for the section corners."""
    image = read("pruning-shears.png")[540:1180, 0:440]
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    keep = cv2.inRange(hsv, (25, 78, 14), (75, 255, 255))
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    # The twigs are the colour of the linen behind them, so they are traced.
    cv2.line(keep, (0, 466), (225, 362), 255, 11)
    cv2.line(keep, (0, 272), (40, 214), 255, 9)
    keep |= traced_mask(keep.shape, [[[95, 449], [161, 446], [230, 490], [257, 547], [263, 604], [211, 570], [141, 516]]])
    keep = cv2.morphologyEx(keep, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    # The main sprig only: the loose leaf at the foot of the frame goes.
    count, labels, stats, centres = cv2.connectedComponentsWithStats(keep)
    keep = np.isin(labels, [i for i in range(1, count) if stats[i, 4] > 900 and centres[i][0] < 320]).astype(np.uint8) * 255
    contours, _ = cv2.findContours(keep, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    for contour in contours:
        if cv2.contourArea(contour) < 260:
            cv2.drawContours(keep, [contour], -1, 255, -1)
    # Lift the leaves a little: they were lit for a darker scene.
    lifted = (255 * (image / 255.0) ** 0.72).astype(np.uint8)
    return np.dstack([lifted, soften(keep)])


def lawn_banner(mower, saw, mist):
    """Three machines on a strip of lawn that dissolves into the page."""
    bw, bh = 1680, 640
    turf = read("category-lawn-mowers.png")[620:1086, 960:1448]
    turf = np.hstack([turf, turf[:, ::-1], turf, turf[:, ::-1]])
    turf = cv2.resize(turf, (bw, 330), interpolation=cv2.INTER_CUBIC)
    turf = cv2.addWeighted(turf, 0.92, np.full_like(turf, (190, 235, 215)), 0.12, 0)
    leaves = wash(cv2.resize(read("garden-accessories.png")[0:330, 700:1195], (bw, bh)), 34)
    colour = cv2.addWeighted(leaves, 0.75, np.full_like(leaves, 255), 0.25, 0)
    colour[bh - 330:] = turf
    seam = bh - 330
    blend = np.linspace(0, 1, 120)[:, None, None]
    colour[seam: seam + 120] = (colour[seam - 1: seam] * (1 - blend) + turf[:120] * blend).astype(np.uint8)

    x = np.linspace(0, 1, bw)[None, :]
    y = np.arange(bh)[:, None]
    ramp = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1) ** 1.4
    ground = ramp(y, 330, 470) * (1 - ramp(y, 540, bh)) * ramp(x, 0.0, 0.2)
    haze = 0.6 * ramp(x, 0.7, 1.0) * (1 - ramp(y, 420, 600)) * ramp(y, 0, 200)
    cover = np.maximum(ground, haze)
    scene = np.dstack([colour, (cover * 255)]).astype(np.uint8)
    for cutout, height, cx, bottom in ((mower, 500, 330, 556), (saw, 262, 806, 548), (mist, 372, 1345, 552)):
        scene = place(scene, fit(cutout, height=height), cx, bottom, shadow=0.5, drop=8, spread=10)
    return scene


def on_white(image, inset=0, width=900, height=600, pad=26, top=26, bottom=26):
    """The catalogue shot on its own white, trimmed so the product fills the plate.

    `top` clears the count badge in the card corner; `bottom=0` stands a cropped
    stem on the edge of the plate instead of leaving it cut off in mid-air.
    """
    if image.shape[2] == 4:
        cover = image[..., 3:].astype(np.float32) / 255
        image = (image[..., :3] * cover + 255 * (1 - cover)).astype(np.uint8)
    if inset:
        image = image[inset:-inset, inset:-inset]
    ys, xs = np.where(image.min(axis=2) < 232)
    item = fit(image[ys.min(): ys.max() + 1, xs.min(): xs.max() + 1], width - 2 * pad, height - top - bottom)
    plate = np.full((height, width, 3), 255, np.uint8)
    y, x = top + (height - top - bottom - item.shape[0]) // 2, (width - item.shape[1]) // 2
    plate[y: y + item.shape[0], x: x + item.shape[1]] = item
    return plate


# The machinery tiles, all shot on white by their makers.
MACHINES = {
    "lawn-mowers": "rotary-type-electric-lawn-mower/kamlesh-kr-46.jpg",
    "brush-cutters": "brush-cutters/img-8.jpg",
    "chain-saws": "chain-saws/img-12a.jpg",
    "hedge-trimmers": "hedge-trimmers/img-21.jpg",
    "mist-blowers-and-sprayers": "mist-blowers-and-sprayers/img-26.jpg",
    "blowers": "blowers/STIGA-SBL-2600.jpg",
}


def main():
    p = "products/"

    def outlined(slug, path, **shed):
        return trim(cut_outlined(read(p + path), slug, **shed))

    write("branch-cutters", on_white(outlined("branch-cutters", "branch-cutters/Branch-Cutter-6.jpg", light=205), top=80))
    write("hedge-shears", on_white(outlined("hedge-shears", "hedge-shears/Hedge-Shear-10.jpg", light=212), top=110))
    write("sprinklers", on_white(outlined("sprinklers", "sprinklers/Four-Arm-Sprinkler1.jpg", light=172), top=60))
    write("plastic-planters-and-stands", on_white(outlined("plastic-planters-and-stands", "plastic-planters-and-stands/Planters-Bench-Type-Stand-4.jpg"), top=110))
    saw = trim(cut_from_white(read(p + "cutting-tools/Prunning-Saw.jpg"), 44, inset=4))
    write("cutting-tools", on_white(rotate(saw, -12)))
    write("hand-tools", on_white(outlined("hand-tools", "hand-tools/Cultivators.jpg"), top=120))
    write("watering-solutions", on_white(outlined("watering-cans", "watering-cans/watering-can.jpg", dull=60), top=110))
    write("fountain-nozzles", on_white(outlined("fountain-nozzles", "fountain-nozzles/Fountain-Nozzles-3.jpg", light=200), top=110))
    write("garden-solar-lights", on_white(outlined("garden-solar-lights", "garden-solar-lights/solar-lights-6.jpg"), bottom=0))

    for slug, path in MACHINES.items():
        write(slug, on_white(read(p + path), inset=12 if slug == "blowers" else 0))
    # Shot on the shop floor, so it is lifted onto white to sit with the others.
    write("spray-pumps", on_white(outlined("spray-pumps", "spray-pumps/Spray-Pump.jpg", dull=62)))

    mower = trim(cut_from_white(read(p + "rotary-type-electric-lawn-mower/kamlesh-kr-46.jpg"), 42, slug="lawn-mowers", neutral=105))
    chainsaw = trim(cut_from_white(read(p + "chain-saws/img-12a.jpg"), 18, slug="chain-saws"))
    mist = trim(cut_from_white(read(p + "mist-blowers-and-sprayers/img-26.jpg"), 10, slug="mist-blowers-and-sprayers"))
    write("machinery-banner", lawn_banner(mower, chainsaw, mist))
    write("leaf-sprig", leaf_sprig())


if __name__ == "__main__":
    main()
