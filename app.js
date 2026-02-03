// Enhanced app with Samsung S25 Ultra optimization for background notifications
let currentCategory = 'inspirational';
let currentQuote = null;
let notificationWorker = null;
let deferredPrompt = null;
let serviceWorkerRegistration = null;
let notificationCheckInterval = null;

// Initialize IndexedDB
let db;
const dbPromise = openDatabase();

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('DailyInspirationsDB', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains('notifications')) {
        db.createObjectStore('notifications', { keyPath: 'id', autoIncrement: true });
      }
    };
  });
}

// Service Worker Registration with enhanced capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            serviceWorkerRegistration = await navigator.serviceWorker.register('sw.js', {
                scope: '/',
                updateViaCache: 'none'
            });
            
            console.log('✅ Service Worker registered:', serviceWorkerRegistration);
            
            // Update service worker if new version available
            serviceWorkerRegistration.addEventListener('updatefound', () => {
                const newWorker = serviceWorkerRegistration.installing;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        console.log('New service worker available, updating...');
                        newWorker.postMessage({ type: 'SKIP_WAITING' });
                        window.location.reload();
                    }
                });
            });
            
            // Setup background notification system
            await setupEnhancedNotifications();
            
        } catch (error) {
            console.error('❌ Service Worker registration failed:', error);
        }
    });
}

// Enhanced notification setup for Samsung devices
async function setupEnhancedNotifications() {
    console.log('🔔 Setting up enhanced notifications for Samsung...');
    
    // Method 1: Periodic Background Sync (if available)
    try {
        if ('periodicSync' in ServiceWorkerRegistration.prototype) {
            const status = await navigator.permissions.query({
                name: 'periodic-background-sync',
            });
            if (status.state === 'granted') {
                await serviceWorkerRegistration.periodicSync.register('quote-notification', {
                    minInterval: 60 * 60 * 1000 // 1 hour
                });
                console.log('✅ Periodic sync registered');
            }
        }
    } catch (error) {
        console.log('⚠️ Periodic sync not available:', error);
    }
    
    // Method 2: Background Sync fallback
    try {
        if ('sync' in ServiceWorkerRegistration.prototype) {
            await serviceWorkerRegistration.sync.register('send-notification');
            console.log('✅ Background sync registered');
        }
    } catch (error) {
        console.log('⚠️ Background sync not available:', error);
    }
    
    // Method 3: Shared Worker for persistent background (experimental)
    try {
        if (typeof SharedWorker !== 'undefined') {
            setupSharedWorker();
        }
    } catch (error) {
        console.log('⚠️ Shared Worker not available:', error);
    }
    
    // Method 4: Visibility change monitoring
    setupVisibilityMonitoring();
}

// Setup Shared Worker for persistent notifications (works even when tab closed)
function setupSharedWorker() {
    try {
        const workerCode = `
            let interval;
            let settings = { enabled: false };
            
            self.addEventListener('connect', (e) => {
                const port = e.ports[0];
                
                port.addEventListener('message', (event) => {
                    if (event.data.type === 'START') {
                        settings = event.data.settings;
                        
                        if (interval) clearInterval(interval);
                        
                        const intervalTime = settings.frequency === 'hourly' ? 60 * 60 * 1000 :
                                            settings.frequency === '30min' ? 30 * 60 * 1000 :
                                            24 * 60 * 60 * 1000;
                        
                        interval = setInterval(() => {
                            port.postMessage({ type: 'TRIGGER_NOTIFICATION' });
                        }, intervalTime);
                        
                        port.postMessage({ type: 'STARTED' });
                    }
                    
                    if (event.data.type === 'STOP') {
                        if (interval) clearInterval(interval);
                        port.postMessage({ type: 'STOPPED' });
                    }
                });
                
                port.start();
            });
        `;
        
        const blob = new Blob([workerCode], { type: 'application/javascript' });
        const workerUrl = URL.createObjectURL(blob);
        notificationWorker = new SharedWorker(workerUrl);
        
        notificationWorker.port.addEventListener('message', (event) => {
            if (event.data.type === 'TRIGGER_NOTIFICATION') {
                triggerBackgroundNotification();
            }
        });
        
        notificationWorker.port.start();
        console.log('✅ Shared Worker initialized');
    } catch (error) {
        console.log('⚠️ Shared Worker setup failed:', error);
    }
}

// Setup visibility monitoring
function setupVisibilityMonitoring() {
    // Check for missed notifications when app becomes visible
    document.addEventListener('visibilitychange', async () => {
        if (!document.hidden) {
            console.log('📱 App visible, checking for missed notifications...');
            await checkMissedNotifications();
        }
    });
    
    // Also check on page load and focus
    window.addEventListener('load', checkMissedNotifications);
    window.addEventListener('focus', checkMissedNotifications);
}

// Check for missed notifications (Samsung S25 Ultra optimization)
async function checkMissedNotifications() {
    try {
        const db = await dbPromise;
        const settings = await getFromDB(db, 'settings', 'notificationSettings');
        
        if (!settings || !settings.enabled) {
            return;
        }
        
        const lastCheck = await getFromDB(db, 'settings', 'lastNotificationCheck') || 0;
        const now = Date.now();
        const timeSince = now - lastCheck;
        
        let shouldSend = false;
        
        if (settings.frequency === 'hourly' && timeSince > 55 * 60 * 1000) { // 55 min buffer
            shouldSend = true;
        } else if (settings.frequency === '30min' && timeSince > 25 * 60 * 1000) { // 25 min buffer
            shouldSend = true;
        } else if (settings.frequency === 'daily' && timeSince > 23 * 60 * 60 * 1000) { // 23 hour buffer
            const [hour, minute] = settings.time.split(':').map(Number);
            const now = new Date();
            if (now.getHours() >= hour && now.getMinutes() >= minute) {
                shouldSend = true;
            }
        }
        
        if (shouldSend) {
            console.log('⏰ Sending missed notification...');
            await showNotification();
            await putInDB(db, 'settings', { key: 'lastNotificationCheck', value: now });
        }
    } catch (error) {
        console.error('Error checking missed notifications:', error);
    }
}

// Trigger background notification via service worker
async function triggerBackgroundNotification() {
    if (serviceWorkerRegistration && serviceWorkerRegistration.active) {
        serviceWorkerRegistration.active.postMessage({
            type: 'SEND_NOTIFICATION'
        });
    }
}

// IndexedDB helpers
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

// Install prompt handler
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installPrompt').classList.add('show');
});

document.getElementById('installBtn').addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`Install prompt outcome: ${outcome}`);
        deferredPrompt = null;
        document.getElementById('installPrompt').classList.remove('show');
        
        if (outcome === 'accepted') {
            showToast('✅ App installed! Now enable notifications for lock screen alerts.');
        }
    }
});

window.addEventListener('appinstalled', () => {
    console.log('✅ PWA installed successfully');
    document.getElementById('installPrompt').classList.remove('show');
    showToast('✅ App installed! Enable notifications below.');
});

// Quote functions
function getRandomQuote(category) {
    const quotes = quotesDatabase[category];
    if (!quotes || quotes.length === 0) {
        return { text: "Stay positive and keep moving forward!", author: "Daily Inspiration" };
    }
    return quotes[Math.floor(Math.random() * quotes.length)];
}

function displayQuote(quote) {
    currentQuote = quote;
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    const card = document.getElementById('quoteCard');
    
    card.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `— ${quote.author}`;
        updateFavoriteButton();
        card.style.opacity = '1';
    }, 300);
}

function updateFavoriteButton() {
    const btn = document.getElementById('favoriteBtn');
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const isFavorite = favorites.some(q => q.text === currentQuote.text);
    btn.textContent = isFavorite ? '★' : '☆';
}

function loadNewQuote() {
    const quote = getRandomQuote(currentCategory);
    displayQuote(quote);
}

// Event listeners
document.getElementById('categorySelect').addEventListener('change', (e) => {
    currentCategory = e.target.value;
    loadNewQuote();
});

document.getElementById('newQuoteBtn').addEventListener('click', loadNewQuote);

document.getElementById('shareBtn').addEventListener('click', async () => {
    if (!currentQuote) return;
    
    const text = `"${currentQuote.text}" — ${currentQuote.author}`;
    
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Daily Inspiration',
                text: text,
                url: window.location.href
            });
        } catch (err) {
            if (err.name !== 'AbortError') {
                copyToClipboard(text);
            }
        }
    } else {
        copyToClipboard(text);
    }
});

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('✅ Quote copied!');
        });
    } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast('✅ Quote copied!');
        } catch (err) {
            console.error('Copy failed:', err);
        }
        document.body.removeChild(textArea);
    }
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 15px 30px;
            border-radius: 50px;
            font-size: 14px;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s;
        `;
        document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.style.opacity = '1';
    
    setTimeout(() => {
        toast.style.opacity = '0';
    }, 3000);
}

document.getElementById('favoriteBtn').addEventListener('click', () => {
    if (!currentQuote) return;
    
    const btn = document.getElementById('favoriteBtn');
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const index = favorites.findIndex(q => q.text === currentQuote.text);
    
    if (index === -1) {
        btn.textContent = '★';
        favorites.push(currentQuote);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        showToast('⭐ Added to favorites!');
    } else {
        btn.textContent = '☆';
        favorites.splice(index, 1);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        showToast('Removed from favorites');
    }
});

// Notification functions
async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        showToast('❌ Browser doesn notifications');
        return false;
    }

    if (Notification.permission === 'granted') {
        return true;
    }

    if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
            showToast('✅ Notifications enabled!');
            return true;
        }
    }

    showToast('❌ Please enable notifications in settings');
    return false;
}

async function showNotification() {
    const quote = getRandomQuote(currentCategory);
    
    if ('serviceWorker' in navigator && Notification.permission === 'granted' && serviceWorkerRegistration) {
        try {
            await serviceWorkerRegistration.showNotification('Daily Inspiration ✨', {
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
                    { action: 'open', title: 'Open App' },
                    { action: 'dismiss', title: 'Dismiss' }
                ],
                data: {
                    quote: quote,
                    timestamp: Date.now()
                }
            });
            
            console.log('✅ Notification sent via Service Worker');
            
            // Update last check time
            const db = await dbPromise;
            await putInDB(db, 'settings', {
                key: 'lastNotificationCheck',
                value: Date.now()
            });
            
        } catch (error) {
            console.error('❌ Notification error:', error);
        }
    } else if (Notification.permission === 'granted') {
        // Fallback
        new Notification('Daily Inspiration ✨', {
            body: `"${quote.text}" — ${quote.author}`,
            icon: '/icon-192.png',
            vibrate: [500, 110, 500]
        });
    }
}

// Enhanced notification scheduling for Samsung
document.getElementById('enableNotifications').addEventListener('click', async () => {
    console.log('🔔 Enable notifications button clicked');
    
    const permitted = await requestNotificationPermission();
    
    if (!permitted) {
        alert('⚠️ IMPORTANT FOR SAMSUNG S25 ULTRA:\n\n1. Go to Phone Settings → Apps\n2. Find "Daily Inspirations"\n3. Enable Notifications\n4. Set Battery to "Unrestricted"\n5. Enable "Show on lock screen"\n\nThen come back and try again!');
        return;
    }
    
    const time = document.getElementById('notificationTime').value;
    const frequency = document.getElementById('frequencySelect').value;
    
    // Save settings to IndexedDB
    const settings = {
        time: time,
        frequency: frequency,
        enabled: true,
        lastUpdate: Date.now()
    };
    
    const db = await dbPromise;
    await putInDB(db, 'settings', {
        key: 'notificationSettings',
        value: settings
    });
    
    await putInDB(db, 'settings', {
        key: 'lastNotificationCheck',
        value: Date.now()
    });
    
    // Send settings to Service Worker
    if (serviceWorkerRegistration && serviceWorkerRegistration.active) {
        serviceWorkerRegistration.active.postMessage({
            type: 'UPDATE_SETTINGS',
            settings: settings
        });
    }
    
    // Start Shared Worker if available
    if (notificationWorker) {
        notificationWorker.port.postMessage({
            type: 'START',
            settings: settings
        });
    }
    
    // Setup interval checking
    if (notificationCheckInterval) {
        clearInterval(notificationCheckInterval);
    }
    
    // Check every 5 minutes if notification should be sent
    notificationCheckInterval = setInterval(checkMissedNotifications, 5 * 60 * 1000);
    
    // Update UI
    const statusMessage = frequency === 'daily' ? `Daily at ${time}` :
                         frequency === 'hourly' ? 'Every Hour' : 'Every 30 Minutes';
    
    const status = document.getElementById('notificationStatus');
    status.textContent = `${statusMessage} - Background Active ✅`;
    status.className = 'notification-status active';
    
    // Show test notification immediately
    await showNotification();
    
    showToast(`✅ Notifications enabled! ${statusMessage}\n\nMake sure to disable battery optimization in phone settings!`);
    
    // Register background sync
    try {
        if ('sync' in ServiceWorkerRegistration.prototype) {
            await serviceWorkerRegistration.sync.register('send-notification');
        }
        if ('periodicSync' in ServiceWorkerRegistration.prototype) {
            await serviceWorkerRegistration.periodicSync.register('quote-notification', {
                minInterval: frequency === '30min' ? 30 * 60 * 1000 : 60 * 60 * 1000
            });
        }
    } catch (error) {
        console.log('Background sync registration:', error);
    }
});

// Load settings on startup
async function loadNotificationSettings() {
    try {
        const db = await dbPromise;
        const settings = await getFromDB(db, 'settings', 'notificationSettings');
        
        if (settings && settings.enabled) {
            document.getElementById('notificationTime').value = settings.time || '09:00';
            document.getElementById('frequencySelect').value = settings.frequency || 'daily';
            
            // Auto-enable if installed as PWA
            if (window.matchMedia('(display-mode: standalone)').matches && 
                Notification.permission === 'granted') {
                console.log('📱 App installed, auto-enabling notifications...');
                setTimeout(() => {
                    // Silently re-enable notifications
                    if (serviceWorkerRegistration && serviceWorkerRegistration.active) {
                        serviceWorkerRegistration.active.postMessage({
                            type: 'UPDATE_SETTINGS',
                            settings: settings
                        });
                    }
                    
                    const status = document.getElementById('notificationStatus');
                    const statusMessage = settings.frequency === 'daily' ? `Daily at ${settings.time}` :
                                         settings.frequency === 'hourly' ? 'Every Hour' : 'Every 30 Minutes';
                    status.textContent = `${statusMessage} - Active ✅`;
                    status.className = 'notification-status active';
                    
                    // Start checking for missed notifications
                    notificationCheckInterval = setInterval(checkMissedNotifications, 5 * 60 * 1000);
                    checkMissedNotifications();
                }, 2000);
            }
        }
    } catch (error) {
        console.error('Error loading settings:', error);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadNewQuote();
    loadNotificationSettings();
    checkMissedNotifications();
});

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        loadNewQuote();
    }
});

// Keep checking in background
setInterval(checkMissedNotifications, 5 * 60 * 1000);