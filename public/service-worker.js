// Define a unique name for the cache to manage versioning
const CACHE_NAME = "pwa-demo-v1";

// List of static assets to be cached during installation
const ASSETS = [
  "/",
  "/index.html",
  "/style.css",
  "/script.js",
];

// Install event - triggered when the Service Worker is first installed
self.addEventListener("install", (event) => {
  console.log("Service Worker installing...");
  
  // Wait until all assets are cached before finishing installation
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Fetch event - intercepts network requests made by the web app
self.addEventListener("fetch", (event) => {
  event.respondWith(
    // Try to find a match in the cache
    caches.match(event.request).then((response) => 
      // If found, return cached version; otherwise, fetch from network
      response || fetch(event.request)
    )
  );
});

// Activate event - triggered after installation; used for cleanup or updates
self.addEventListener("activate", (event) => {
  console.log("Service Worker activated!");
  
  // This is a good place to delete old caches when updating versions
  // (not implemented in this basic example)
});
