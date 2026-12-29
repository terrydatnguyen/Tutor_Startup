// This website has no service worker. A browser that kept one from another project on the same address (localhost:3000)
// goes on running old cached code, so this file replaces it, removes it and reloads the page once.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.registration.unregister();
    const pages = await self.clients.matchAll({ type: 'window' });
    await Promise.all(pages.map((page) => page.navigate(page.url)));
  })());
});
