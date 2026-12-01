// Shared React components for all prototypes.
// Uses `htm` instead of JSX so no build step or compiler is needed,
// and pages work when opened straight from disk (file://) or as an artifact.
//
// Visual patterns copied from the live YBC site (Nov 2026):
//   - serif body text everywhere; rounded sans only for nav, buttons, small labels
//   - gold band + overlapping dark box at the top of landing pages
//   - small gold uppercase "tag" labels, grey "‹ BREADCRUMB" pills
//   - section headings: English left, Yiddish right, same size
//   - warm grey-green footer with brown text and gold rules
(function () {
  const html = htm.bind(React.createElement);
  const root = (window.YBC = window.YBC || {});
  root.html = html;

  const NAV = ["Digital Library & Collections", "Discover", "Learn", "Visit", "Events", "Support", "About", "Shop"];

  // Placeholder logo block (not the real goat logo): white tile overhanging the bar.
  root.Logo = function Logo() {
    return html`
      <a href="${root.base || ""}index.html"
         class="absolute left-3 sm:left-5 top-0 z-30 bg-white shadow-sm px-3 py-2 sm:px-4 sm:py-3 flex flex-col items-start">
        <span class="font-yiddish font-bold text-ybc-brown text-2xl sm:text-[34px] leading-none" dir="rtl" lang="yi">ייִדיש</span>
        <span class="font-slab font-bold text-ybc-brown text-[13px] sm:text-[15px] leading-[1.05] mt-1 pl-8 sm:pl-10">Yiddish<br />Book<br />Center</span>
      </a>
    `;
  };

  root.SearchIcon = () => html`
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7"/><path d="m20 20-4.5-4.5"/></svg>`;

  // `minimal` = logo only, no nav bar / Donate / search (used on the index page).
  root.Header = function Header({ minimal = false, current } = {}) {
    if (minimal) {
      return html`<header class="relative h-0"><${root.Logo} /></header>`;
    }
    return html`
      <header class="relative z-20 bg-grey-100 h-16 sm:h-[60px]">
        <${root.Logo} />
        <div class="h-full flex items-center justify-end lg:justify-center pl-32 pr-4 lg:pr-48">
          <nav class="hidden lg:flex items-center font-sans">
            ${NAV.map((item) => html`
              <a key=${item} href="#"
                 class="px-4 xl:px-5 border-l-2 border-ybc-gold text-[15px] xl:text-[16px] tracking-[0.01em] whitespace-nowrap hover:text-ybc-brown
                   ${item === current ? "font-bold" : ""}">${item}</a>
            `)}
          </nav>
        </div>
        <div class="absolute right-0 top-0 h-full flex items-stretch">
          <div class="flex items-center pr-4">
            <a href="#" class="bg-ybc-red hover:bg-ybc-red-dark text-white font-sans font-bold tracking-[0.02em] rounded-[3px] px-4 sm:px-5 py-2.5">Donate</a>
          </div>
          <button aria-label="Search" class="w-14 sm:w-16 grid place-items-center bg-white text-ybc-ink"><${root.SearchIcon} /></button>
        </div>
      </header>
    `;
  };

  // Small uppercase label, gold by default (like "PERMANENT EXHIBITION" on the live site).
  root.Tag = function Tag({ children, color, textColor, className = "" }) {
    return html`<span class=${"inline-block font-sans font-semibold uppercase text-[11px] sm:text-[12px] tracking-[0.04em] leading-none px-2 py-1 " + className}
      style=${{ background: color || "#eeb111", color: textColor || "#1e1c19" }}>${children}</span>`;
  };

  // Grey breadcrumb pill: "‹ ORAL HISTORIES"
  root.Breadcrumb = function Breadcrumb({ children, href = "#", dark = false }) {
    return html`<a href=${href} class=${"inline-flex items-center gap-1.5 font-sans font-semibold uppercase text-[11px] tracking-[0.04em] px-2.5 py-1.5 rounded-[3px] " +
      (dark ? "bg-grey-300 text-ybc-ink" : "bg-grey-220 text-ybc-ink hover:bg-grey-250")}>
      <span aria-hidden="true">‹</span>${children}</a>`;
  };

  // Section heading: English left, Yiddish right (like "Now ........ פרישע נייעס").
  root.SectionHeading = function SectionHeading({ en, yi, sub }) {
    return html`
      <div class="mb-6 sm:mb-8">
        <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 class="font-slab font-bold text-[28px] sm:text-[34px] leading-tight tracking-[-0.01em]">${en}</h2>
          ${yi && html`<span class="font-yiddish font-bold text-[26px] sm:text-[32px] leading-tight" dir="rtl" lang="yi">${yi}</span>`}
        </div>
        ${sub && html`<p class="mt-2 text-grey-650">${sub}</p>`}
      </div>`;
  };

  // Landing-page top: gold band with an overlapping dark box (like the Wexler Oral History Project page).
  root.PageHero = function PageHero({ tag, crumb, crumbHref, title, subtitle, intro, children }) {
    return html`
      <section class="relative">
        <div class="bg-ybc-gold h-40 sm:h-56"></div>
        <div class="mx-auto max-w-3xl px-4 sm:px-6 -mt-28 sm:-mt-40 relative">
          ${tag && html`<${root.Tag}>${tag}</${root.Tag}>`}
          <div class="bg-ybc-ink text-white px-6 sm:px-8 pt-5 pb-7 sm:pb-8">
            ${crumb && html`<div class="mb-4"><${root.Breadcrumb} href=${crumbHref} dark>${crumb}</${root.Breadcrumb}></div>`}
            <h1 class="font-slab font-bold text-[36px] sm:text-[48px] leading-[1.05] tracking-[-0.01em]">${title}</h1>
            ${subtitle && html`<p class="font-slab font-bold text-ybc-gold text-[20px] sm:text-[24px] leading-snug mt-2">${subtitle}</p>`}
            ${intro && html`<p class="mt-4 text-[18px] sm:text-[21px] leading-snug text-white/85">${intro}</p>`}
            ${children}
          </div>
        </div>
      </section>`;
  };

  // Thick gold rule used between page sections on the live site.
  root.GoldRule = () => html`<div class="h-2 bg-ybc-gold"></div>`;

  root.Footer = function Footer() {
    const colA = ["Contact us", "About", "Hours, Directions, Accommodations", "Donate Yiddish Books", "Buy Yiddish Books"];
    const colB = ["Employment", "Rentals", "Shop", "Privacy Statement", "Accessibility"];
    const col = (items) => html`
      <ul class="border-t-2 border-ybc-gold pt-3 space-y-3 font-sans text-[15px]">
        ${items.map((i) => html`<li key=${i}><a href="#" class="hover:text-ybc-brown">${i}</a></li>`)}
      </ul>`;
    return html`
      <footer class="bg-brown-100 mt-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-10 py-12 grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div class="text-ybc-brown">
            <span class="inline-block font-yiddish font-bold text-[44px] leading-none" dir="rtl" lang="yi">ייִדיש</span>
            <span class="block font-slab font-bold text-[24px] leading-[1.05] mt-2">Yiddish<br />Book<br />Center</span>
            <p class="mt-6 text-[17px] leading-snug">Prototype · not for public release</p>
            <a href="${root.base || ""}index.html" class="inline-block mt-3 underline underline-offset-2">All prototypes</a>
          </div>
          ${col(colA)}
          ${col(colB)}
        </div>
      </footer>
    `;
  };

  const STATUS_STYLES = {
    draft: ["#eeb111", "#1e1c19"],
    "in review": ["#358185", "#fff"],
    approved: ["#00893f", "#fff"],
  };

  root.StatusPill = function StatusPill({ status }) {
    const [bg, fg] = STATUS_STYLES[status] || ["#dadbd7", "#1e1c19"];
    return html`<${root.Tag} color=${bg} textColor=${fg}>${status}</${root.Tag}>`;
  };
})();
