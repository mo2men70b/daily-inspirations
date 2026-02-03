# 🔔 Background Notifications Setup Guide

## How to Get Lock Screen Notifications Working

Your Daily Inspirations app now has **enhanced background notification support** that works even when your phone is locked or the app is closed!

### ✅ What's Been Improved:

1. **Persistent Service Worker** - Keeps running in background
2. **Periodic Background Sync** - Sends notifications even when app is closed
3. **Enhanced Notification Actions** - Interactive buttons on notifications
4. **Wake-on-Schedule** - Checks for missed notifications
5. **Lock Screen Display** - Shows on lock screen with proper permissions

---

## 📱 Step-by-Step Setup for Different Devices

### For Android (Best Support)

**Chrome/Edge (Recommended)**

1. **Deploy & Install App:**
   - Deploy to GitHub Pages or Netlify
   - Open URL in Chrome
   - Tap "Install App" when prompted
   - **Important:** Must install as PWA (not just bookmark)

2. **Enable Notifications:**
   - Open the installed app (from home screen icon)
   - Scroll to "Daily Reminder" section
   - Set your preferred time
   - Choose frequency (Daily/Hourly/30min)
   - Tap "Enable Notifications"
   - When browser asks, tap **"Allow"**

3. **Grant Background Permissions:**
   - Go to Android Settings → Apps
   - Find "Daily Inspirations"
   - Tap "Permissions" → "Notifications"
   - Enable "Show notifications"
   - Enable "Lock screen notifications"
   - Go back to App → Battery
   - Set to "Unrestricted" (very important!)
   - Disable "Battery optimization" for this app

4. **Test It:**
   - Lock your phone
   - Wait for notification time
   - Notification should appear on lock screen!

**Samsung Internet**
- Same steps as Chrome
- Additional: Settings → Apps → Special Access → Optimize battery usage → Turn OFF for Daily Inspirations

---

### For iPhone/iPad (iOS 16.4+)

**Safari (Only Option)**

1. **Deploy & Install:**
   - Deploy to GitHub Pages
   - Open in Safari (must be Safari, not Chrome)
   - Tap Share button → "Add to Home Screen"
   - Tap "Add"

2. **Enable Notifications:**
   - Open app from home screen
   - Enable notifications in app
   - iOS will ask permission - tap "Allow"

3. **iOS Settings:**
   - Go to Settings → Notifications
   - Scroll to "Daily Inspirations"
   - Enable "Allow Notifications"
   - Set "Lock Screen" to ON
   - Set "Notification Center" to ON
   - Set "Banners" to ON
   - Choose "Immediate Delivery"

4. **Keep App Active:**
   - iOS requires app to remain installed
   - Don't delete from home screen
   - Notifications work best with frequent app opens

**iOS Limitations:**
- Background sync is limited on iOS
- Notifications work better when app is used regularly
- Some notifications may be delayed
- Daily notifications work better than hourly on iOS

---

### For Desktop (Windows/Mac/Linux)

**Chrome/Edge**

1. **Install as PWA:**
   - Open your deployed site
   - Click install icon in address bar (⊕)
   - Click "Install"

2. **Enable Notifications:**
   - In the app, enable notifications
   - Allow when browser asks
   - Notifications appear in system tray

3. **Keep App Running:**
   - Don't close the app window completely
   - Minimize instead of closing
   - Or let it run in background

---

## ⚙️ Browser Permission Settings

### Chrome/Edge (Android & Desktop)

1. **Site Settings:**
   - Open Chrome → Settings → Site Settings
   - Find "Notifications"
   - Make sure not blocked globally
   - Find your site URL
   - Set to "Allow"

2. **Background Sync:**
   - Chrome → Settings → Site Settings
   - Advanced → Background Sync
   - Enable for your site

3. **Battery/Data:**
   - Android Settings → Apps → Chrome
   - Battery → Unrestricted
   - Data usage → Allow background data

### Firefox

1. **Notification Permissions:**
   - Browser Settings → Privacy & Security
   - Permissions → Notifications
   - Allow for your site

2. **Service Workers:**
   - Firefox supports service workers
   - Background notifications may be limited

### Safari (iOS/Mac)

1. **iOS Settings → Safari:**
   - Advanced → Experimental Features
   - Enable "Notifications"
   - Enable "Service Workers"

2. **Website Settings:**
   - Safari → Preferences → Websites
   - Notifications → Allow for your site

---

## 🔧 Troubleshooting

### Notifications Not Appearing on Lock Screen?

**Check These Settings:**

1. **App Must Be Installed**
   - Not just bookmarked
   - Must be added to home screen as PWA
   - Open from home screen icon, not browser

2. **Permissions Granted**
   - Browser notification permission: ✅
   - System notification permission: ✅
   - Lock screen permission: ✅

3. **Battery Optimization Disabled**
   - Android: Settings → Apps → Daily Inspirations → Battery → Unrestricted
   - This is CRITICAL for background notifications!

4. **Do Not Disturb Mode**
   - Check if phone is in Do Not Disturb
   - Allow exceptions for Daily Inspirations

5. **Notification Channels**
   - Android Settings → Apps → Daily Inspirations → Notifications
   - Make sure all channels are enabled
   - Check "Show on lock screen" is ON

### Notifications Delayed or Missing?

1. **Internet Connection**
   - Service workers need initial connection
   - Once cached, works offline

2. **Re-enable Notifications**
   - Open app
   - Disable then re-enable notifications
   - This refreshes the service worker

3. **Clear Cache & Reinstall**
   - Uninstall app
   - Clear browser cache
   - Reinstall from URL
   - Re-enable notifications

### Battery Drain Concerns?

The app is optimized for minimal battery use:
- Service worker sleeps when idle
- Only wakes for scheduled notifications
- Uses ~1-2% battery per day

---

## 💡 Tips for Best Results

1. **Install as PWA** - Critical for background notifications
2. **Disable Battery Optimization** - Allows background operation
3. **Use Chrome on Android** - Best support for background sync
4. **Open App Occasionally** - Helps maintain service worker
5. **Set Realistic Frequency** - Daily or hourly works best
6. **Keep App on Home Screen** - Don't uninstall

---

## 🎯 Expected Behavior

**✅ What Works:**
- Lock screen notifications (Android Chrome/Edge)
- Background notifications when app closed
- Notification sounds and vibration
- Interactive notification actions
- Scheduled daily reminders

**⚠️ Limitations:**
- iOS has stricter background limits
- Some Android manufacturers (Xiaomi, Huawei) may limit background apps
- Desktop notifications require app window open or minimized
- Exact timing may vary ±5 minutes due to OS power management

---

## 🆘 Still Not Working?

1. **Test Notification:**
   - Open app
   - Enable notifications
   - App shows test notification immediately
   - If this doesn't show, check browser permissions

2. **Check Browser Console:**
   - Open app
   - Press F12 (desktop) or use browser dev tools
   - Look for errors in console

3. **Try Different Browser:**
   - Chrome/Edge have best PWA support
   - Firefox has limited background sync
   - Safari (iOS) has limitations

4. **Factory Settings:**
   - Some phones block all background apps by default
   - Check manufacturer settings (MIUI, OneUI, etc.)
   - Look for "Auto-start" or "Background apps" settings

---

## 📱 Manufacturer-Specific Settings

### Samsung
- Settings → Apps → Daily Inspirations
- Battery → App power management → Unrestricted
- Put app to sleep → Never

### Xiaomi (MIUI)
- Settings → Apps → Manage apps → Daily Inspirations
- Autostart → Enable
- Battery saver → No restrictions
- MIUI Optimization → Disable for this app

### Huawei
- Settings → Apps → Apps → Daily Inspirations
- Launch → Manual management
- Enable all three toggles
- Battery → App launch → Manual → Enable all

### OnePlus/Oppo/Realme
- Settings → Apps → Daily Inspirations
- Battery → Battery optimization → Don't optimize

---

**🎉 After Following This Guide:**
Your notifications should appear on lock screen, even when phone is sleeping!

For additional help, check the README.md file.