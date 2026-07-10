// Google Analytics 4 — activates only when VITE_GA_ID is set (see .env.example).
// No env var → every function is a no-op, so nothing loads in dev/demo.
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const GA_ID = import.meta.env.VITE_GA_ID as string | undefined;
let started = false;

export function initAnalytics() {
  if (!GA_ID || started || typeof window === "undefined") return;
  started = true;

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => window.dataLayer.push(args);
  window.gtag("js", new Date());
  // We send page_view manually on route change (SPA).
  window.gtag("config", GA_ID, { send_page_view: false });
}

export function trackPageview(path: string) {
  if (!GA_ID || typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", { page_path: path });
}
