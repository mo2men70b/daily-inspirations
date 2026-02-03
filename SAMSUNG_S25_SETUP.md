# 📱 Samsung S25 Ultra - Background Notifications Setup

## CRITICAL: Samsung phones have aggressive battery optimization that kills background apps!

Follow these steps **EXACTLY** to get notifications working on lock screen:

---

## ⚡ Step 1: Deploy the App

1. Upload all files to GitHub (same as before)
2. Enable GitHub Pages
3. Your app URL: `https://[username].github.io/[repo-name]/`

---

## 📲 Step 2: Install as PWA (MUST DO!)

1. Open your deployed URL in **Samsung Internet** or **Chrome**
2. Tap the menu (three dots) → **"Add to Home screen"** or **"Install app"**
3. Tap **"Add"** or **"Install"**
4. App icon should appear on your home screen
5. **IMPORTANT:** Open the app from the home screen icon (not from browser!)

---

## 🔔 Step 3: Enable Notifications in App

1. Open the installed app from home screen
2. Scroll to "⏰ Daily Reminder"
3. Set your time (e.g., 9:00 AM)
4. Choose frequency
5. Tap **"Enable Notifications"**
6. When phone asks, tap **"Allow"**
7. You should see a TEST notification immediately!

---

## ⚙️ Step 4: CRITICAL Samsung Settings (THIS IS THE KEY!)

### A. App Permissions

1. Go to **Settings** → **Apps**
2. Tap **"⋮"** (three dots) → **"Special access"** → **"All apps"**
3. Find and tap **"Daily Inspirations"**
4. Tap **"Notifications"**
5. Enable **"Allow notifications"**
6. Enable all notification categories
7. Tap **"Lock screen"** → Select **"Show content"**

### B. Battery Optimization (MOST IMPORTANT!)

1. Still in **Daily Inspirations** app settings
2. Tap **"Battery"**
3. Tap **"Battery usage"** or **"Optimize battery usage"**
4. Find **"Daily Inspirations"** in the list
5. Tap it and select **"Unrestricted"** or **"Don't optimize"**
6. Tap **"Done"** or **"Save"**

### C. Background Activity

1. Still in **Daily Inspirations** app settings
2. Tap **"Mobile data"** or **"Data usage"**
3. Enable **"Allow background data usage"**
4. Enable **"Allow data usage while Data saver is on"**

### D. Put App to Sleep Settings

1. Go to **Settings** → **Battery and device care**
2. Tap **"Battery"**
3. Scroll down to **"Background usage limits"**
4. Tap **"Sleeping apps"** or **"Deep sleeping apps"**
5. If "Daily Inspirations" is in these lists, **REMOVE IT!**
6. Tap the app → Remove

### E. Auto-Start Permission

1. Go to **Settings** → **Apps**
2. Tap **"⋮"** → **"Special access"**
3. Look for **"Autostart"** or similar
4. Find **"Daily Inspirations"**
5. **Enable** auto-start

---

## 🧪 Step 5: Test It!

### Test 1: Immediate Notification
1. Open app
2. Enable notifications
3. You should see notification pop up immediately
4. ✅ If yes, basic notifications work!

### Test 2: Lock Screen Test (5 minutes)
1. Enable notifications in app (choose "Every 30 Minutes")
2. Lock your phone
3. Wait 30 minutes
4. Check if notification appears on lock screen
5. ✅ If yes, background notifications work!

### Test 3: App Closed Test (1 hour)
1. Enable notifications (choose "Hourly")
2. Close the app completely (swipe away from recent apps)
3. Lock phone
4. Wait 1 hour
5. Check lock screen for notification
6. ✅ If yes, you're all set!

---

## 🐛 Still Not Working? Additional Samsung S25 Ultra Fixes

### Fix 1: Samsung's "Adaptive Battery"

1. **Settings** → **Battery and device care** → **Battery**
2. Tap **"More battery settings"**
3. Turn **OFF** "Adaptive battery" (temporarily while testing)
4. Or add Daily Inspirations to exceptions

### Fix 2: Samsung's "Put Unused Apps to Sleep"

1. **Settings** → **Battery and device care** → **Battery**
2. **"Background usage limits"**
3. Turn **OFF** "Put unused apps to sleep"
4. Or ensure Daily Inspirations is excluded

### Fix 3: Game Booster / Performance Mode

1. Check if you have Game Booster or Performance Mode active
2. These can restrict background apps
3. Add Daily Inspirations to exceptions

### Fix 4: Focus Mode / Digital Wellbeing

1. **Settings** → **Digital Wellbeing**
2. Check if any schedules block notifications
3. Add Daily Inspirations to exception list

### Fix 5: Edge Panel Settings (if using)

1. Some Edge Panel features block notifications
2. Check Edge Panel settings
3. Ensure Daily Inspirations isn't blocked

---

## ✅ Verification Checklist

Before testing, make sure ALL these are ✅:

- [ ] App is installed as PWA (not just bookmarked)
- [ ] Opened app from home screen icon
- [ ] Notifications permission granted in app
- [ ] Phone Settings → Apps → Daily Inspirations → Notifications: **ON**
- [ ] Lock screen notifications: **Show content**
- [ ] Battery: **Unrestricted** (CRITICAL!)
- [ ] Not in Sleeping apps list
- [ ] Not in Deep sleeping apps list
- [ ] Background data: **Allowed**
- [ ] Auto-start: **Enabled** (if available)
- [ ] Adaptive battery: **OFF** or app excepted
- [ ] Put unused apps to sleep: **OFF** or app excepted

---

## 🎯 Expected Behavior After Setup

**✅ What Should Happen:**
- Test notification appears immediately when you enable notifications
- Notification appears on lock screen at scheduled time
- Notification makes sound and vibration
- Notification shows even when app is completely closed
- Notification works even after phone restart (may need to open app once)

**⏱️ Timing:**
- Notifications may have ±5 minute variation due to Android Doze mode
- First notification after phone restart may be delayed
- Opening the app once after restart helps "wake" the system

---

## 📞 Samsung S25 Ultra Specific Notes

Your Samsung S25 Ultra has:
- **One UI 7.0** (Android 15)
- Very aggressive battery optimization
- Enhanced Doze mode
- Background app restrictions

**Special considerations:**
1. Samsung's battery optimization is MORE restrictive than stock Android
2. You MUST set battery to "Unrestricted" - this is non-negotiable
3. The app needs to be opened at least once after phone restart
4. Some Samsung system updates may reset these settings

---

## 🔄 If Settings Get Reset

After Samsung system updates, you may need to:
1. Re-open the app
2. Check battery optimization is still "Unrestricted"
3. Re-enable notifications in the app
4. Test with immediate notification

---

## 💡 Pro Tips for Samsung S25 Ultra

1. **Keep the app on your home screen** - Samsung prioritizes visible apps
2. **Open the app occasionally** - Helps maintain background priority
3. **Don't use "Deep sleeping apps" feature** - This kills background apps completely
4. **Charge your phone regularly** - Extreme battery saver disables all background apps
5. **Update to latest One UI** - Newer versions have better PWA support

---

## ⚠️ Known Limitations on Samsung

- Battery saver mode (below 15%) may delay notifications
- Ultra power saving mode disables all background apps
- Some Samsung themes/launchers may interfere
- Bixby Routines can override notification settings

---

## 🆘 Emergency Troubleshooting

**If nothing works:**

1. Uninstall the app (remove from home screen)
2. Go to Settings → Apps → Show system apps
3. Find "Chrome" or "Samsung Internet"
4. Clear cache and data for that browser
5. Restart phone
6. Re-install the app from your URL
7. Follow all steps above again

**Still not working?**

The issue is likely one of these Samsung settings:
- Battery optimization (99% of problems)
- Sleeping apps list
- Background data restriction
- Do Not Disturb mode active
- Focus mode blocking notifications

Double-check EVERY setting in Step 4 above!

---

## ✨ Once It's Working

You'll get beautiful notifications with:
- Quote text on lock screen
- Sound and vibration
- "Open App" button
- Works even when phone is sleeping
- No need to keep app open

**Enjoy your daily inspiration! 🌟**