import {
  FULL_BLEED_CONTINUATION_PAD_BOTTOM,
  FULL_BLEED_CONTINUATION_PAD_TOP,
  PAGE_PAD_BOTTOM,
  PAGE_PAD_TOP,
} from "@/lib/resume/layout";

function isModern(root: HTMLElement) {
  return root.dataset.resumeFamily === "modern";
}

function isFullBleedSheet(root: HTMLElement) {
  return root.dataset.resumeFullBleed === "true";
}

/** Minimal full-bleed rails use slightly tighter vertical slice insets than Modern. */
function fullBleedInsets(root: HTMLElement) {
  if (root.dataset.resumeFamily === "minimal") {
    return { top: 24, bottom: 24 };
  }
  return {
    top: FULL_BLEED_CONTINUATION_PAD_TOP,
    bottom: FULL_BLEED_CONTINUATION_PAD_BOTTOM,
  };
}

function readSheetPadding(root: HTMLElement) {
  const style = getComputedStyle(root);
  return {
    top: parseFloat(style.paddingTop) || 0,
    bottom: parseFloat(style.paddingBottom) || 0,
  };
}

/** Page 1 uses sheet padding; continuation pages use the same inset (or PAGE_PAD_TOP when full bleed). */
export function padTopForPage(page: number, root: HTMLElement) {
  if (isFullBleedSheet(root)) {
    const { top } = fullBleedInsets(root);
    return readSheetPadding(root).top + (page === 0 ? 0 : top);
  }
  const { top } = readSheetPadding(root);
  if (page === 0) return top;
  return top || PAGE_PAD_TOP;
}

function padBottomForPage(root: HTMLElement, page = 0) {
  if (isFullBleedSheet(root)) {
    return fullBleedInsets(root).bottom;
  }
  return PAGE_PAD_BOTTOM;
}

function scaleOf(root: HTMLElement) {
  const width = root.offsetWidth;
  if (!width) return 1;
  return root.getBoundingClientRect().width / width || 1;
}

function topWithin(node: HTMLElement, root: HTMLElement, scale: number) {
  return (node.getBoundingClientRect().top - root.getBoundingClientRect().top) / scale;
}

function heightOf(node: HTMLElement, scale: number) {
  return node.getBoundingClientRect().height / scale;
}

function isHeading(node: Element | null): node is HTMLElement {
  return node instanceof HTMLElement && /^H[1-3]$/.test(node.tagName);
}

function breakTarget(node: HTMLElement, root: HTMLElement) {
  let current = node;
  while (current.parentElement && current.parentElement !== root) {
    const parent = current.parentElement;
    if (parent.firstElementChild !== current) return node;
    const prev = parent.previousElementSibling;
    if (isHeading(prev)) return prev;
    current = parent;
  }
  return node;
}

function marginTopPx(value: string) {
  if (!value) return 0;
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function clearBreaks(root: HTMLElement) {
  root.querySelectorAll("[data-page-spacer]").forEach((node) => node.remove());
  root.querySelectorAll<HTMLElement>("[data-break-margin]").forEach((node) => {
    node.style.marginTop = node.dataset.breakMargin ?? "";
    delete node.dataset.breakMargin;
    delete node.dataset.breakPush;
  });
  root.querySelectorAll<HTMLElement>("[data-page-paint]").forEach((node) => {
    node.style.backgroundColor = node.dataset.pagePaintColor ?? "";
    node.style.backgroundImage = node.dataset.pagePaintImage ?? "";
    node.style.backgroundRepeat = "";
    node.style.backgroundSize = "";
    node.style.backgroundPosition = "";
    delete node.dataset.pagePaint;
    delete node.dataset.pagePaintColor;
    delete node.dataset.pagePaintImage;
  });
  root.style.minHeight = "";
  root.querySelectorAll<HTMLElement>("article").forEach((article) => {
    article.style.minHeight = "";
    article.style.height = "";
    article.style.gridTemplateRows = "";
    article
      .querySelectorAll<HTMLElement>(":scope > aside, aside[data-resume-sidebar-full]")
      .forEach((aside) => {
        aside.style.alignSelf = "";
        aside.style.height = "";
      });
  });
}

function pushDown(target: HTMLElement, gap: number) {
  if (!target.dataset.breakMargin) {
    target.dataset.breakMargin = target.style.marginTop;
  }
  const pushed = parseFloat(target.dataset.breakPush ?? "0") + gap;
  target.dataset.breakPush = String(pushed);
  const basePx = marginTopPx(target.dataset.breakMargin ?? "");
  target.style.marginTop = `${basePx + pushed}px`;
}

function pullUp(target: HTMLElement, amount: number) {
  if (amount <= 0) return;
  if (!target.dataset.breakMargin) {
    target.dataset.breakMargin = target.style.marginTop;
  }
  const pushed = Math.max(0, parseFloat(target.dataset.breakPush ?? "0") - amount);
  target.dataset.breakPush = String(pushed);
  const basePx = marginTopPx(target.dataset.breakMargin ?? "");
  target.style.marginTop = pushed > 0 ? `${basePx + pushed}px` : target.dataset.breakMargin;
}

/** Remove extra top whitespace when a page starts below the continuation inset. */
function trimContinuationTopSpacing(
  root: HTMLElement,
  pageHeight: number,
  pages: number,
) {
  if (pages <= 1) return;
  const scale = scaleOf(root);
  const leaves = [...root.querySelectorAll<HTMLElement>("[data-resume-block]")].filter(
    (node) => !node.querySelector("[data-resume-block]"),
  );

  for (let page = 1; page < pages; page += 1) {
    const padTop = padTopForPage(page, root);
    if (padTop <= 0) continue;
    const pageStart = page * pageHeight;
    const minTop = pageStart + padTop;
    let firstOnPage: { node: HTMLElement; top: number } | null = null;

    for (const leaf of leaves) {
      const top = topWithin(leaf, root, scale);
      const height = heightOf(leaf, scale);
      if (height <= 0 || top + height <= pageStart + 1) continue;
      if (top >= (page + 1) * pageHeight - 1) continue;
      if (!firstOnPage || top < firstOnPage.top) {
        firstOnPage = { node: leaf, top };
      }
    }

    if (!firstOnPage || firstOnPage.top <= minTop + 2) continue;
    pullUp(firstOnPage.node, firstOnPage.top - minTop);
  }
}

/** Keep the bottom inset on every page except the last. */
function enforceContinuationBottomSpacing(
  root: HTMLElement,
  pageHeight: number,
  pages: number,
) {
  if (pages <= 1) return;
  let guard = 0;
  while (guard++ < 24) {
    const scale = scaleOf(root);
    const leaves = [...root.querySelectorAll<HTMLElement>("[data-resume-block]")].filter(
      (node) => !node.querySelector("[data-resume-block]"),
    );
    let moved = false;

    for (const leaf of leaves) {
      const top = topWithin(leaf, root, scale);
      const height = heightOf(leaf, scale);
      if (height <= 0) continue;
      const bottom = top + height;
      const startPage = Math.floor(Math.max(top, 0) / pageHeight);
      if (startPage >= pages - 1) continue;
      const padBottom = padBottomForPage(root, startPage);
      const limit = (startPage + 1) * pageHeight - padBottom;
      if (bottom <= limit + 1) continue;

      const nextPage = startPage + 1;
      const nextTop = nextPage * pageHeight + padTopForPage(nextPage, root);
      const gap = nextTop - top;
      if (gap < 4) continue;
      pushDown(leaf, gap);
      moved = true;
      break;
    }

    if (!moved) break;
  }
}

function pieceThatCrosses(
  node: HTMLElement,
  root: HTMLElement,
  pageHeight: number,
  scale: number,
): HTMLElement | null {
  const children = [...node.children].filter(
    (child): child is HTMLElement => child instanceof HTMLElement,
  );

  for (const child of children) {
    const top = topWithin(child, root, scale);
    const height = heightOf(child, scale);
    const bottom = top + height;
    const page = Math.floor(Math.max(top, 0) / pageHeight);
    const padTop = padTopForPage(page, root);
    const padBottom = padBottomForPage(root, page);
    const usable = pageHeight - padTop - padBottom;
    const limit = (page + 1) * pageHeight - padBottom;
    if (bottom <= limit + 1) continue;
    if (height <= usable) return child;
    return (
      pieceThatCrosses(child, root, pageHeight, scale) ??
      (height <= pageHeight ? child : null)
    );
  }

  return null;
}

function sameColor(a: string, b: string) {
  return a.replace(/\s/g, "") === b.replace(/\s/g, "");
}

function sidebarMarginBackground(
  pageHeight: number,
  pages: number,
  rootPadTop: number,
  padBottom: number,
  bg: string,
  lastSidebarPage: number,
  fullBleed: boolean,
) {
  const stops: string[] = [];
  for (let page = 0; page < pages; page += 1) {
    const start = page * pageHeight;
    const end = start + pageHeight;
    if (page > lastSidebarPage) {
      stops.push(`transparent ${start}px`, `transparent ${end}px`);
      continue;
    }
    if (fullBleed) {
      stops.push(`${bg} ${start}px`, `${bg} ${end}px`);
      continue;
    }
    const topPad = page === 0 ? rootPadTop : PAGE_PAD_TOP;
    stops.push(
      `transparent ${start}px`,
      `transparent ${start + topPad}px`,
      `${bg} ${start + topPad}px`,
      `${bg} ${end - padBottom}px`,
      `transparent ${end - padBottom}px`,
      `transparent ${end}px`,
    );
  }
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}

function leavesInSubtree(rootEl: HTMLElement) {
  return [...rootEl.querySelectorAll<HTMLElement>("[data-resume-block]")].filter(
    (node) => !node.querySelector("[data-resume-block]"),
  );
}

function pageIndex(top: number, pageHeight: number) {
  return Math.floor(Math.max(top, 0) / pageHeight);
}

const SECTION_GAP_TARGET_PX = 24;
const MAX_SECTION_GAP_PX = 40;

function resumeSections(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>("section[data-resume-block]")].filter(
    (section) => section.querySelector("h2, h3"),
  );
}

function subtreeBottom(section: HTMLElement, root: HTMLElement, scale: number) {
  const leaves = leavesInSubtree(section);
  if (!leaves.length) {
    const top = topWithin(section, root, scale);
    return top + heightOf(section, scale);
  }
  const last = leaves[leaves.length - 1];
  return topWithin(last, root, scale) + heightOf(last, scale);
}

function collapseExcessiveSectionSpacing(
  root: HTMLElement,
  pageHeight: number,
): boolean {
  const scale = scaleOf(root);
  const sections = resumeSections(root);
  for (let index = 1; index < sections.length; index += 1) {
    const previous = sections[index - 1];
    const next = sections[index];
    const previousBottom = subtreeBottom(previous, root, scale);
    const heading = next.querySelector("h2, h3");
    if (!(heading instanceof HTMLElement)) continue;
    const headingTop = topWithin(heading, root, scale);
    if (pageIndex(previousBottom, pageHeight) !== pageIndex(headingTop, pageHeight)) {
      continue;
    }
    const gap = headingTop - previousBottom;
    if (gap <= MAX_SECTION_GAP_PX) continue;
    pullUp(heading, gap - SECTION_GAP_TARGET_PX);
    return true;
  }
  return false;
}

/** Move section headings onto the same page as their first content block. */
function keepHeadingsWithFirstContent(
  root: HTMLElement,
  pageHeight: number,
): boolean {
  const scale = scaleOf(root);
  for (const heading of root.querySelectorAll("h2, h3")) {
    if (!(heading instanceof HTMLElement)) continue;
    const section = heading.closest<HTMLElement>("[data-resume-block]");
    if (!section) continue;
    const leaves = leavesInSubtree(section);
    if (!leaves.length) continue;
    const first = leaves[0];
    const headingTop = topWithin(heading, root, scale);
    const firstTop = topWithin(first, root, scale);
    const headingPage = pageIndex(headingTop, pageHeight);
    const firstPage = pageIndex(firstTop, pageHeight);
    if (headingPage >= firstPage) continue;
    const nextTop = firstPage * pageHeight + padTopForPage(firstPage, root);
    const gap = nextTop - headingTop;
    if (gap >= 4) {
      pushDown(heading, gap);
      return true;
    }
  }
  return false;
}

function alignHeadingWithBodyInset(
  root: HTMLElement,
  pageHeight: number,
): boolean {
  const scale = scaleOf(root);
  const maxBodyGap = 36;

  for (const heading of root.querySelectorAll("h2, h3")) {
    if (!(heading instanceof HTMLElement)) continue;
    const section = heading.closest<HTMLElement>("[data-resume-block]");
    if (!section) continue;
    const leaves = leavesInSubtree(section);
    if (!leaves.length) continue;
    const first = leaves[0];
    const headingTop = topWithin(heading, root, scale);
    const headingBottom = headingTop + heightOf(heading, scale);
    const firstTop = topWithin(first, root, scale);
    const page = pageIndex(firstTop, pageHeight);
    if (pageIndex(headingTop, pageHeight) !== page) continue;

    const padTop = padTopForPage(page, root);
    if (padTop > 0) {
      const minTop = page * pageHeight + padTop;
      if (headingTop < minTop - 1 && firstTop >= minTop - 2) {
        pushDown(heading, minTop - headingTop);
        return true;
      }
    }

    const bodyGap = firstTop - headingBottom;
    if (bodyGap > maxBodyGap) {
      pullUp(first, bodyGap - 16);
      return true;
    }
  }
  return false;
}

/** Do not split a heading across a page boundary. */
function keepHeadingsOnOnePage(
  root: HTMLElement,
  pageHeight: number,
): boolean {
  const scale = scaleOf(root);
  for (const heading of root.querySelectorAll("h2, h3")) {
    if (!(heading instanceof HTMLElement)) continue;
    const top = topWithin(heading, root, scale);
    const height = heightOf(heading, scale);
    if (height <= 0) continue;
    const bottom = top + height;
    const page = pageIndex(top, pageHeight);
    const padTop = padTopForPage(page, root);
    const padBottom = padBottomForPage(root, page);
    const limit = (page + 1) * pageHeight - padBottom;
    const usable = pageHeight - padTop - padBottom;
    if (bottom <= limit + 1 || height > usable) continue;
    const nextTop = page * pageHeight + padTop;
    const gap = nextTop - top;
    if (gap >= 4) {
      pushDown(heading, gap);
      return true;
    }
  }
  return false;
}

/** Pull a lone trailing leaf back onto the previous page when it fits. */
function preventOrphanLastLeaf(
  root: HTMLElement,
  pageHeight: number,
): boolean {
  const scale = scaleOf(root);
  for (const section of root.querySelectorAll<HTMLElement>("[data-resume-block]")) {
    const leaves = leavesInSubtree(section);
    if (leaves.length < 2) continue;
    const last = leaves[leaves.length - 1];
    const prev = leaves[leaves.length - 2];
    const lastTop = topWithin(last, root, scale);
    const lastHeight = heightOf(last, scale);
    const lastPage = pageIndex(lastTop, pageHeight);
    const prevTop = topWithin(prev, root, scale);
    const prevBottom = prevTop + heightOf(prev, scale);
    const prevPage = pageIndex(prevTop, pageHeight);
    if (lastPage <= prevPage) continue;

    const prevLimit =
      (prevPage + 1) * pageHeight - padBottomForPage(root, prevPage);
    const spaceOnPrev = prevLimit - prevBottom;
    if (lastHeight <= spaceOnPrev - 4) {
      const pull = lastTop - prevBottom - 4;
      if (pull >= 4) {
        pullUp(last, pull);
        return true;
      }
    }

    const siblingsOnLast = leaves.filter(
      (leaf) => pageIndex(topWithin(leaf, root, scale), pageHeight) === lastPage,
    );
    if (siblingsOnLast.length !== 1) continue;
    const heading = section.querySelector("h2, h3");
    if (heading instanceof HTMLElement) {
      const headingPage = pageIndex(topWithin(heading, root, scale), pageHeight);
      if (headingPage < lastPage) {
        const nextTop = lastPage * pageHeight + padTopForPage(lastPage, root);
        const gap = nextTop - topWithin(heading, root, scale);
        if (gap >= 4) {
          pushDown(heading, gap);
          return true;
        }
      }
    }
  }
  return false;
}

function paintPageMargins(
  root: HTMLElement,
  pageHeight: number,
  pages: number,
) {
  const scale = scaleOf(root);
  const pageBg = getComputedStyle(root).backgroundColor;
  const { top: rootPadTop } = readSheetPadding(root);
  const padBottom = padBottomForPage(root);
  const fullBleed = isFullBleedSheet(root);
  const maskHeight = pages * pageHeight;
  const sidebarCandidates = [
    ...root.querySelectorAll<HTMLElement>("[data-resume-sidebar-full], [data-resume-sidebar]"),
    ...root.querySelectorAll<HTMLElement>("aside, article > div"),
  ];
  const painted = new Set<HTMLElement>();

  sidebarCandidates.forEach((node) => {
    if (painted.has(node)) return;
    painted.add(node);
    const tagged =
      node.hasAttribute("data-resume-sidebar-full") ||
      node.hasAttribute("data-resume-sidebar");
    const height = heightOf(node, scale);
    if (!tagged && height < pageHeight * 0.75) return;
    const bg = getComputedStyle(node).backgroundColor;
    if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)" || sameColor(bg, pageBg)) {
      return;
    }
    const top = topWithin(node, root, scale);
    node.dataset.pagePaint = "true";
    node.dataset.pagePaintColor = node.style.backgroundColor;
    node.dataset.pagePaintImage = node.style.backgroundImage;
    node.style.backgroundColor = "transparent";
    const lastSidebarPage = Math.max(
      0,
      Math.floor((top + height - 1) / pageHeight),
    );
    node.style.backgroundImage = sidebarMarginBackground(
      pageHeight,
      pages,
      rootPadTop,
      padBottom,
      bg,
      lastSidebarPage,
      fullBleed,
    );
    node.style.backgroundRepeat = "no-repeat";
    node.style.backgroundSize = `100% ${maskHeight}px`;
    node.style.backgroundPosition = `0px ${-top}px`;
  });
}

export function paginateResume(root: HTMLElement, pageHeight: number) {
  if (!pageHeight) return 1;
  clearBreaks(root);

  let guard = 0;
  while (guard++ < 48) {
    const scale = scaleOf(root);
    const leaves = [...root.querySelectorAll<HTMLElement>("[data-resume-block]")].filter(
      (node) => !node.querySelector("[data-resume-block]"),
    );
    let moved = false;

    for (const heading of root.querySelectorAll("h2, h3")) {
      if (!(heading instanceof HTMLElement)) continue;
      const headingTop = topWithin(heading, root, scale);
      const headingPage = Math.floor(Math.max(headingTop, 0) / pageHeight);
      const padTop = padTopForPage(headingPage, root);
      if (padTop <= 0) continue;
      const headingStart = headingPage * pageHeight;
      if (headingTop < headingStart + padTop - 1) {
        const gap = headingStart + padTop - headingTop;
        if (gap > 2) {
          pushDown(heading, gap);
          moved = true;
          break;
        }
      }
    }
    if (moved) continue;

    if (keepHeadingsOnOnePage(root, pageHeight)) continue;
    if (keepHeadingsWithFirstContent(root, pageHeight)) continue;

    for (const leaf of leaves) {
      const scaleNow = scaleOf(root);
      const top = topWithin(leaf, root, scaleNow);
      const height = heightOf(leaf, scaleNow);
      if (height <= 0) continue;
      const bottom = top + height;
      const startPage = Math.floor(Math.max(top, 0) / pageHeight);
      const padTop = padTopForPage(startPage, root);
      const padBottom = padBottomForPage(root, startPage);
      const limit = (startPage + 1) * pageHeight - padBottom;
      const usable = pageHeight - padTop - padBottom;
      const pageStart = startPage * pageHeight;
      const needsTopInset = padTop > 0 && top < pageStart + padTop - 1 && height <= usable;
      let target = leaf;

      if (!needsTopInset && bottom <= limit + 1) continue;

      if (height > usable) {
        const piece = pieceThatCrosses(leaf, root, pageHeight, scaleNow);
        if (!piece) continue;
        target = piece;
        const targetTop = topWithin(piece, root, scaleNow);
        const targetHeight = heightOf(piece, scaleNow);
        const piecePage = Math.floor(Math.max(targetTop, 0) / pageHeight);
        const piecePadTop = padTopForPage(piecePage, root);
        const piecePadBottom = padBottomForPage(root, piecePage);
        const pieceUsable = pageHeight - piecePadTop - piecePadBottom;
        if (targetHeight > pieceUsable) continue;
        const pieceLimit = (piecePage + 1) * pageHeight - piecePadBottom;
        if (targetTop + targetHeight <= pieceLimit + 1) continue;
      }

      const anchor = needsTopInset ? leaf : breakTarget(target, root);
      const anchorTop = topWithin(anchor, root, scaleOf(root));
      const targetTop = topWithin(target, root, scaleOf(root));
      const anchorPage = Math.floor(Math.max(anchorTop, 0) / pageHeight);
      const insetPage = needsTopInset ? anchorPage : anchorPage + 1;
      const nextPadTop = padTopForPage(insetPage, root);
      const nextTop = needsTopInset
        ? anchorPage * pageHeight + nextPadTop
        : insetPage * pageHeight + nextPadTop;
      const gapFrom = needsTopInset ? anchorTop : targetTop;
      const gap = nextTop - gapFrom;
      if (gap < 4) continue;
      pushDown(anchor, gap);
      moved = true;
      break;
    }

    if (!moved) break;
  }

  let guardOrphans = 0;
  while (guardOrphans++ < 24 && preventOrphanLastLeaf(root, pageHeight)) {
    // tighten trailing lines after main pagination
  }

  let pages = Math.max(1, Math.ceil((root.scrollHeight - 1) / pageHeight));
  trimContinuationTopSpacing(root, pageHeight, pages);
  enforceContinuationBottomSpacing(root, pageHeight, pages);
  trimContinuationTopSpacing(root, pageHeight, pages);
  pages = Math.max(1, Math.ceil((root.scrollHeight - 1) / pageHeight));

  let guardHeadings = 0;
  while (
    guardHeadings++ < 24 &&
    (keepHeadingsWithFirstContent(root, pageHeight) ||
      alignHeadingWithBodyInset(root, pageHeight) ||
      collapseExcessiveSectionSpacing(root, pageHeight))
  ) {
    // spacing passes can re-separate headings from section bodies
  }

  pages = Math.max(1, Math.ceil((root.scrollHeight - 1) / pageHeight));
  const scale = scaleOf(root);
  const paddingBottom = parseFloat(getComputedStyle(root).paddingBottom) || 0;
  root.style.minHeight = `${pages * pageHeight}px`;
  const fillToPageEdge = isModern(root);
  root.querySelectorAll<HTMLElement>("article").forEach((article) => {
    const articleTop = topWithin(article, root, scale);
    const height = Math.max(pages * pageHeight - paddingBottom - articleTop, 0);
    article.style.minHeight = `${height}px`;
    if (!fillToPageEdge) return;
    article.style.height = `${height}px`;
    if (getComputedStyle(article).display === "grid") {
      article.style.gridTemplateRows = article.dataset.resumeStretchRows ?? "1fr";
    }
    article
      .querySelectorAll<HTMLElement>(":scope > aside, aside[data-resume-sidebar-full]")
      .forEach((aside) => {
        if (aside.classList.contains("h-fit")) return;
        aside.style.alignSelf = "stretch";
        aside.style.height = "100%";
      });
  });
  paintPageMargins(root, pageHeight, pages);
  return Math.max(1, Math.ceil((root.scrollHeight - 1) / pageHeight));
}
