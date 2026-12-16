// Article covers. A cover is a photo URL plus its description and credit.
// Unsplash photos are served from Unsplash's own image CDN (images.unsplash.com),
// which crops, resizes and converts them (AVIF/WebP) through URL parameters,
// so nothing is downloaded into the repository.

export interface Cover {
    src: string;
    alt: string;
    credit?: { name: string; url: string };
}

const UNSPLASH = /^https:\/\/images\.unsplash\.com\//;
const REFERRAL = "utm_source=through_the_prompt&utm_medium=referral";

/** Cover crop: 16:9, so the hero has height to hold the title over it. */
export const COVER_RATIO = 9 / 16;
const WIDTHS = [640, 960, 1280, 1600, 2000, 2560];

function sized(src: string, width: number, height: number, extra = "") {
    if (!UNSPLASH.test(src)) return src;
    const url = new URL(src);
    url.search = "";
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", String(width));
    url.searchParams.set("h", String(height));
    url.searchParams.set("q", "75");
    return url.href + extra;
}

export function coverImage(cover: Cover) {
    const remote = UNSPLASH.test(cover.src);
    const h = (w: number) => Math.round(w * COVER_RATIO);
    return {
        src: sized(cover.src, 1600, h(1600)),
        srcset: remote ? WIDTHS.map((w) => `${sized(cover.src, w, h(w))} ${w}w`).join(", ") : undefined,
        width: 1600,
        height: h(1600),
    };
}

/** The same photo cropped to the 1200x630 link-preview size. */
export function coverShareImage(cover: Cover) {
    return sized(cover.src, 1200, 630);
}

/** Unsplash asks for referral parameters on links back to it. */
export function creditLink(url: string) {
    if (!/^https:\/\/unsplash\.com\//.test(url)) return url;
    return `${url}${url.includes("?") ? "&" : "?"}${REFERRAL}`;
}
