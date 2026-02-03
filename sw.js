// Enhanced Service Worker for Samsung and aggressive battery optimization
const CACHE_NAME = 'daily-inspirations-v3';
const urlsToCache = [
  '/',
  '/index.html',
  '/app.js',
  '/quotes-database.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

// Embedded quotes for background notifications
const backgroundQuotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "I am worthy of love, success, and happiness.", author: "Daily Affirmation" },
  { text: "I choose to be positive and create a wonderful life.", author: "Daily Affirmation" },
  { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
  { text: "Happiness is not something ready made. It comes from your actions.", author: "Dalai Lama" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" }
];

// Install
self.addEventListener('install', (event) => {
  console.log('[SW] Installing Service Worker');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching app shell');
        return cache.addAll(urlsToCache.map(url => {
          return new Request(url, {cache: 'reload'});
        })).catch((err) => {
          console.log('[SW] Cache error:', err);
          return Promise.resolve();
        });
      })
  );
  self.skipWaiting();
});

// Activate
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating Service Worker');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[SW] Removing old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        const fetchRequest = event.request.clone();
        return fetch(fetchRequest).then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return response;
        }).catch(() => {
          return caches.match('/index.html');
        });
      })
  );
});

// Background sync for Samsung devices - uses alternative approach
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync triggered:', event.tag);
  if (event.tag === 'send-notification') {
    event.waitUntil(sendBackgroundNotification());
  }
});

// Periodic sync (if supported)
self.addEventListener('periodicsync', (event) => {
  console.log('[SW] Periodic sync triggered:', event.tag);
  if (event.tag === 'quote-notification') {
    event.waitUntil(sendBackgroundNotification());
  }
});

// Send notification from background
async function sendBackgroundNotification() {
  try {
    console.log('[SW] Sending background notification');
    
    // Get random quote
    const quote = backgroundQuotes[Math.floor(Math.random() * backgroundQuotes.length)];
    
    // Get settings from IndexedDB or defaults
    const settings = await getStoredSettings();
    
    if (!settings || !settings.enabled) {
      console.log('[SW] Notifications disabled in settings');
      return;
    }
    
    // Show notification
    const options = {
      body: `"${quote.text}" — ${quote.author}`,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      vibrate: [500, 110, 500, 110, 450, 110, 200, 110, 170, 40, 450, 110, 200, 110, 170, 40, 500],
      tag: 'daily-quote',
      requireInteraction: false,
      silent: false,
      renotify: true,
      timestamp: Date.now(),
      actions: [
        { action: 'open', title: 'Open App', icon: '/icon-192.png' },
        { action: 'dismiss', title: 'Dismiss', icon: '/icon-192.png' }
      ],
      data: {
        quote: quote,
        timestamp: Date.now(),
        url: '/'
      }
    };
    
    await self.registration.showNotification('Daily Inspiration ✨', options);
    console.log('[SW] Notification shown successfully');
    
    // Update last notification time
    await updateLastNotificationTime();
    
  } catch (error) {
    console.error('[SW] Error sending notification:', error);
  }
}

// Get stored settings
async function getStoredSettings() {
  try {
    // Try to get from IndexedDB
    const db = await openDatabase();
    const settings = await getFromDB(db, 'settings', 'notificationSettings');
    if (settings) {
      return settings;
    }
  } catch (error) {
    console.log('[SW] Could not access IndexedDB:', error);
  }
  
  // Fallback to default settings
  return {
    enabled: true,
    frequency: 'hourly',
    time: '09:00'
  };
}

// Update last notification time
async function updateLastNotificationTime() {
  try {
    const db = await openDatabase();
    await putInDB(db, 'settings', {
      key: 'lastNotification',
      value: Date.now()
    });
  } catch (error) {
    console.log('[SW] Could not update last notification time:', error);
  }
}

// IndexedDB helpers
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('DailyInspirationsDB', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    };
  });
}

function getFromDB(db, storeName, key) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([storeName], 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.get(key);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result?.value);
  });
}

function putInDB(db, storeName, item) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([storeName], 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.put(item);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notification clicked:', event.action);
  event.notification.close();
  
  if (event.action === 'open' || !event.action) {
    event.waitUntil(
      clients.matchAll({ type: 'window', includeUncontrolled: true })
        .then((clientList) => {
          // Check if app is already open
          for (let client of clientList) {
            if (client.url === self.registration.scope && 'focus' in client) {
              return client.focus();
            }
          }
          // Open new window
          if (clients.openWindow) {
            return clients.openWindow('/');
          }
        })
    );
  }
});

// Handle push notifications (simulated for local scheduling)
self.addEventListener('push', (event) => {
  console.log('[SW] Push notification received');
  
  let data = { quote: backgroundQuotes[0] };
  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      console.log('[SW] Push data parse error');
    }
  }
  
  const quote = data.quote || backgroundQuotes[Math.floor(Math.random() * backgroundQuotes.length)];
  
  const options = {
    body: `"${quote.text}" — ${quote.author}`,
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [500, 110, 500, 110, 450, 110, 200, 110, 170, 40, 450, 110, 200, 110, 170, 40, 500],
    tag: 'daily-quote',
    requireInteraction: false,
    silent: false,
    renotify: true,
    data: {
      quote: quote,
      timestamp: Date.now()
    }
  };
  
  event.waitUntil(
    self.registration.showNotification('Daily Inspiration ✨', options)
  );
});

// Message handler from main app
self.addEventListener('message', (event) => {
  console.log('[SW] Message received:', event.data?.type);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'SEND_NOTIFICATION') {
    sendBackgroundNotification();
  }
  
  if (event.data && event.data.type === 'UPDATE_SETTINGS') {
    // Store settings in IndexedDB
    openDatabase().then(db => {
      putInDB(db, 'settings', {
        key: 'notificationSettings',
        value: event.data.settings
      });
    }).catch(err => {
      console.log('[SW] Could not save settings:', err);
    });
  }
});

// Keep service worker alive (Samsung optimization)
let keepAliveInterval;

self.addEventListener('activate', (event) => {
  // Keep alive ping
  keepAliveInterval = setInterval(() => {
    console.log('[SW] Keep-alive ping');
  }, 25000); // Every 25 seconds
});

console.log('[SW] Service Worker loaded successfully');