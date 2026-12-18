/**
 * After a redeploy, a visitor with cached HTML can request chunk hashes that
 * no longer exist (or hit a deployment swap), producing:
 *   "Failed to fetch dynamically imported module: /_nuxt/<hash>.js"
 * Recovery: reload once (guarded against reload loops via sessionStorage).
 */
export default defineNuxtPlugin(() => {
  const STALE_CHUNK =
    /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Unable to preload CSS/i;

  let reloading = false;

  const recover = (message: string) => {
    if (reloading || !STALE_CHUNK.test(message)) return;
    const key = "stale-build-reload";
    const last = Number(sessionStorage.getItem(key) ?? 0);
    // At most one reload per 30s — prevents loops if the asset is truly broken.
    if (Date.now() - last < 30_000) return;
    sessionStorage.setItem(key, String(Date.now()));
    reloading = true;
    window.location.reload();
  };

  window.addEventListener("error", (event) => {
    recover(event.error instanceof Error ? event.error.message : event.message);
  });

  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason;
    recover(reason instanceof Error ? reason.message : String(reason ?? ""));
  });
});