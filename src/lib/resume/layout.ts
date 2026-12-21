export const PAGE_WIDTH_MM = 210;
export const PAGE_HEIGHT_MM = 297;
export const SHEET_PADDING_PX = 40;

/** Matches Tailwind `px-10` / `py-10` (2.5rem @ 16px). */
export const PAGE_PAD_TOP = SHEET_PADDING_PX;
export const PAGE_PAD_BOTTOM = SHEET_PADDING_PX;

/** Full-bleed templates: side panels bleed; each page slice keeps vertical breathing room (≈ `py-8`). */
export const FULL_BLEED_CONTINUATION_PAD_TOP = 32;
export const FULL_BLEED_CONTINUATION_PAD_BOTTOM = 32;

export const sheetPaddingClass = "px-10 py-10";
export const pageWidthClass = "w-[210mm]";
export const pageMinHeightClass = "min-h-[297mm]";
export const sectionGapClass = "mt-5 first:mt-0";

export function pageSizeStyleMm() {
  return {
    width: `${PAGE_WIDTH_MM}mm`,
    height: `${PAGE_HEIGHT_MM}mm`,
  } as const;
}

export function measureA4PagePx(rulerEl: HTMLElement | null) {
  if (!rulerEl) {
    return { width: 0, height: 0 };
  }
  return {
    width: rulerEl.offsetWidth,
    height: rulerEl.offsetHeight,
  };
}

export function scaledPageCss(scale: number) {
  return {
    width: `calc(${PAGE_WIDTH_MM}mm * ${scale})`,
    height: `calc(${PAGE_HEIGHT_MM}mm * ${scale})`,
  };
}

export function pageTranslateY(index: number, scale: number) {
  return `translateY(calc(-${index} * ${PAGE_HEIGHT_MM}mm * ${scale})) scale(${scale})`;
}