RASM 360 PWA INSTALL PACKAGE

Upload the contents of this folder to the SAME directory on your HTTPS web host.
Keep these paths together:
  index.html
  manifest.webmanifest
  service-worker.js
  icons/icon-192.png
  icons/icon-512.png
  icons/icon-512-maskable.png

If your current live HTML is named differently, either deploy this index.html as the site entry page or rename it to your existing entry filename. Keep manifest.webmanifest, service-worker.js and icons at the same relative paths.

PWA installation requires HTTPS (localhost is allowed for testing). On Android/desktop Chromium, the browser controls when the native install prompt is available; the site cannot force the operating system prompt. On iPhone/iPad, open in Safari and use Share > Add to Home Screen.

The service worker caches only the app shell and icons. Firebase, authentication, database and other third-party requests are deliberately network-only; this does not make live school data work offline.
