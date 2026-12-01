// ---------------------------------------------------------------------------
// Password screen for the ONLINE copy only (GitHub Pages). Opened from disk
// (file://) or on localhost, pages load straight away.
// Login: ybc / ybc. Stored as a SHA-256 hash of "user:password", not plain text.
// This hides the pages from casual visitors; it is not real security (the files
// themselves are public on GitHub Pages).
// ---------------------------------------------------------------------------
(function gate() {
  const HASH = "f848fd304ca7da1a281c6fbebb9fd3b02f57a790f9ce277078cd74ad728d3786"; // sha256("ybc:ybc")
  const KEY = "ybc-prototypes-auth";
  const isLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (isLocal) return;
  try { if (localStorage.getItem(KEY) === HASH) return; } catch (e) {}

  // Hide the page until the right login is entered
  const hide = document.createElement("style");
  hide.textContent = "body > *:not(#ybc-gate){display:none !important} body{background:#eeb111 !important}";
  document.head.appendChild(hide);

  const sha256 = async (s) => {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  };

  const show = () => {
    const box = document.createElement("div");
    box.id = "ybc-gate";
    box.innerHTML = `
      <form style="position:fixed;inset:0;display:grid;place-items:center;background:#eeb111;z-index:99999;font-family:'Nunito Sans',system-ui,sans-serif">
        <div style="background:#1e1c19;color:#fff;padding:32px;width:min(360px,calc(100vw - 32px));box-sizing:border-box">
          <span style="display:inline-block;background:#eeb111;color:#1e1c19;font-weight:600;font-size:12px;letter-spacing:.04em;text-transform:uppercase;padding:4px 8px">Yiddish Book Center</span>
          <h1 style="font-family:'Zilla Slab',Georgia,serif;font-weight:700;font-size:32px;line-height:1.1;margin:14px 0 6px">Prototypes</h1>
          <p style="margin:0 0 18px;color:rgba(255,255,255,.75);font-size:15px">Please sign in to view.</p>
          <label style="display:block;font-size:13px;margin-bottom:4px">Username</label>
          <input name="u" autocomplete="username" required style="width:100%;box-sizing:border-box;padding:9px 10px;border:2px solid #dadbd7;font-size:15px;color:#1e1c19;background:#fff;margin-bottom:12px">
          <label style="display:block;font-size:13px;margin-bottom:4px">Password</label>
          <input name="p" type="password" autocomplete="current-password" required style="width:100%;box-sizing:border-box;padding:9px 10px;border:2px solid #dadbd7;font-size:15px;color:#1e1c19;background:#fff">
          <p data-err style="display:none;color:#f8e0a0;font-size:14px;margin:10px 0 0">That username or password isn't right.</p>
          <button style="margin-top:18px;background:#eeb111;color:#1e1c19;border:0;border-radius:3px;font-weight:700;font-size:15px;padding:10px 18px;cursor:pointer">Sign in</button>
        </div>
      </form>`;
    document.body.appendChild(box);
    const form = box.querySelector("form");
    form.u.focus();
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const h = await sha256(`${form.u.value.trim()}:${form.p.value}`);
      if (h === HASH) {
        try { localStorage.setItem(KEY, HASH); } catch (err) {}
        // Reload so maps start up in a visible page (they size themselves wrongly while hidden).
        // If the browser blocks storage, just reveal the page instead.
        let saved = false;
        try { saved = localStorage.getItem(KEY) === HASH; } catch (err) {}
        if (saved) location.reload();
        else { box.remove(); hide.remove(); window.dispatchEvent(new Event("resize")); }
      } else {
        box.querySelector("[data-err]").style.display = "block";
        form.p.value = ""; form.p.focus();
      }
    });
  };
  if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
})();

// Shared Tailwind theme (colours + fonts) so every prototype looks consistent.
// Colour values are taken from the live YBC theme:
//   ybc-2020/drupal/themes/custom/ybc/patterns/components/00-global/00-colours/_00-colours.scss
// Fonts: live site uses Malaga (licensed) for headings, Omnes (Adobe Fonts) for UI,
// Noto Serif / Noto Serif Hebrew for body + Yiddish. We use free Google stand-ins.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        // Short aliases used by shared components
        "ybc-gold": "#eeb111",       // gold-500
        "ybc-gold-dark": "#795300",  // brown-500
        "ybc-red": "#da1f26",        // red-500 (Donate)
        "ybc-red-dark": "#bd272b",   // red-600
        "ybc-brown": "#795300",      // brown-500
        "ybc-ink": "#1e1c19",        // black
        "ybc-bar": "#f6f7f3",        // grey-100 (header bar)
        "ybc-overlay": "#4a3413",    // brown-700

        // Full palette, same names as the Drupal theme
        gold: { 100: "#fdf5e1", 200: "#ffe4b8", 300: "#f8e0a0", 500: "#eeb111" },
        brown: { 100: "#dfe0d8", 500: "#795300", 700: "#4a3413", 900: "#483100" },
        teal: { 100: "#e8f5f6", 400: "#5d7072", 500: "#358185" },
        green: { 100: "#e1f1e9", 500: "#00893f" },
        blue: { 100: "#e9ebf4", 500: "#3e519e" },
        red: { 300: "#c75034", 400: "#f50c38", 500: "#da1f26", 600: "#bd272b", 700: "#8c2a1f" },
        "warm-grey": "#edeee6",
        grey: {
          100: "#f6f7f3", 200: "#ededed", 210: "#fbfbf9", 220: "#f1f2ea", 250: "#e4e7d7",
          300: "#dadbd7", 400: "#888383", 500: "#767676", 600: "#736e66", 650: "#65625d", 700: "#4a4845",
        },
      },
      fontFamily: {
        slab: ['"Zilla Slab"', '"Noto Serif Hebrew"', "Georgia", "serif"],   // stands in for Malaga
        sans: ['"Nunito Sans"', "system-ui", "sans-serif"],                 // stands in for Omnes
        serif: ['"Noto Serif"', "Georgia", "serif"],                         // same as live
        yiddish: ['"Noto Serif Hebrew"', "serif"],                           // same as live
      },
      screens: {
        // YBC breakpoints (subset)
        sm: "600px", md: "800px", lg: "1024px", xl: "1180px", "2xl": "1440px",
      },
    },
  },
};
