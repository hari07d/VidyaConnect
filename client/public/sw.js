const CACHE_NAME = 'temple-app-v4';
const OFFLINE_URL = '/offline.html';

// Assets to cache on install
const STATIC_ASSETS = [
  '/',
  '/offline.html',
  '/index.html'
];

// API endpoints to cache
const API_CACHE_ENDPOINTS = [
  '/api/schedules',
  '/api/programs',
  '/api/activities',
  '/api/hero-images',
  '/api/seva-types'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Caching static assets');
      return cache.addAll(STATIC_ASSETS);
    }).then(() => {
      self.skipWaiting();
    })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      self.clients.claim();
    })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Handle API requests with network-first strategy
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Cache successful GET API responses for offline access
          if (request.method === 'GET' && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // Return cached response if offline (only for GET requests)
          if (request.method === 'GET') {
            return caches.match(request).then(cachedResponse => {
              if (cachedResponse) {
                return cachedResponse;
              }
              return new Response(JSON.stringify({ 
                error: 'Offline', 
                message: 'This data is not available offline' 
              }), {
                status: 503,
                headers: { 'Content-Type': 'application/json' }
              });
            });
          }
          throw new Error('Network request failed and no cache available');
        })
    );
    return;
  }

  // Handle navigation requests
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => {
        return caches.match(OFFLINE_URL);
      })
    );
    return;
  }

  // Handle other requests - network first, then cache
  event.respondWith(
    fetch(request)
      .then((response) => {
        // Cache successful responses
        if (response.status === 200 && (request.method === 'GET')) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseClone);
          });
        }
        return response;
      })
      .catch(() => {
        return caches.match(request).then(cachedResponse => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // Return offline page for navigation, error for other requests
          if (request.mode === 'navigate') {
            return caches.match(OFFLINE_URL);
          }
          throw new Error('Network request failed and no cache available');
        });
      })
  );
});

// Background Sync - for offline bookings
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-bookings') {
    event.waitUntil(syncBookings());
  }
  if (event.tag === 'sync-donations') {
    event.waitUntil(syncDonations());
  }
});

async function syncBookings() {
  try {
    const db = await openDB();
    const bookings = await getOfflineBookings(db);
    
    for (const booking of bookings) {
      try {
        const response = await fetch('/api/seva-bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(booking.data)
        });
        
        if (response.ok) {
          await deleteOfflineBooking(db, booking.id);
          await notifyUser('Booking Synced', 'Your seva booking has been confirmed!');
        }
      } catch (error) {
        console.error('[Service Worker] Booking sync failed:', error);
      }
    }
  } catch (error) {
    console.error('[Service Worker] Background sync failed:', error);
  }
}

async function syncDonations() {
  try {
    const db = await openDB();
    const donations = await getOfflineDonations(db);
    
    for (const donation of donations) {
      try {
        const response = await fetch('/api/donations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(donation.data)
        });
        
        if (response.ok) {
          await deleteOfflineDonation(db, donation.id);
          await notifyUser('Donation Synced', 'Your donation has been processed!');
        }
      } catch (error) {
        console.error('[Service Worker] Donation sync failed:', error);
      }
    }
  } catch (error) {
    console.error('[Service Worker] Background sync failed:', error);
  }
}

// Push Notifications
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'Temple Notification';
  const options = {
    body: data.body || 'You have a new notification',
    icon: '/attached_assets/image_1742105179640.png',
    badge: '/attached_assets/image_1742105179640.png',
    vibrate: [200, 100, 200],
    data: data.url || '/',
    actions: data.actions || []
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data)
  );
});

// Helper functions for IndexedDB
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('TempleAppDB', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      
      if (!db.objectStoreNames.contains('offlineBookings')) {
        db.createObjectStore('offlineBookings', { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains('offlineDonations')) {
        db.createObjectStore('offlineDonations', { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains('cachedSchedules')) {
        db.createObjectStore('cachedSchedules', { keyPath: 'id' });
      }
    };
  });
}

function getOfflineBookings(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['offlineBookings'], 'readonly');
    const store = transaction.objectStore('offlineBookings');
    const request = store.getAll();
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function getOfflineDonations(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['offlineDonations'], 'readonly');
    const store = transaction.objectStore('offlineDonations');
    const request = store.getAll();
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function deleteOfflineBooking(db, id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['offlineBookings'], 'readwrite');
    const store = transaction.objectStore('offlineBookings');
    const request = store.delete(id);
    
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function deleteOfflineDonation(db, id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['offlineDonations'], 'readwrite');
    const store = transaction.objectStore('offlineDonations');
    const request = store.delete(id);
    
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function notifyUser(title, body) {
  return self.registration.showNotification(title, {
    body,
    icon: '/attached_assets/image_1742105179640.png',
    badge: '/attached_assets/image_1742105179640.png'
  });
}
