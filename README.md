# ✨ Daily Inspirations PWA

A beautiful Progressive Web App for daily quotes, affirmations, and motivation with a stunning gradient design.

## 🌟 Features

- **150+ Curated Quotes**: Across 11 thoughtfully selected categories
  - Inspirational
  - Motivational
  - Success
  - Happiness
  - Life
  - Love
  - Wisdom
  - Courage
  - Change
  - Dreams
  - Affirmations

- **Smart Notifications**: Set daily reminders or get quotes every hour/30 minutes
- **Progressive Web App**: Install on your phone or desktop with a single tap
- **Works Offline**: Access your inspirations even without internet
- **Favorite Quotes**: Save and revisit your favorite quotes
- **Easy Sharing**: Share quotes via social media or copy to clipboard
- **Beautiful Design**: Gorgeous purple gradient inspired by modern web design

## 📱 Installation & Deployment

### Deploy to GitHub Pages (Recommended)

1. **Create a GitHub repository**
   - Go to [github.com](https://github.com) and create a new repository
   - Name it whatever you like (e.g., "daily-inspirations")
   - Make it public

2. **Upload the files**
   - Upload all files to your repository:
     - `index.html`
     - `app.js`
     - `quotes-database.js`
     - `sw.js`
     - `manifest.json`
     - `icon-192.png`
     - `icon-512.png`
     - `README.md`

3. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Under "Source", select "main" branch
   - Click "Save"
   - Your app will be live at: `https://[your-username].github.io/[repository-name]/`

4. **Install the App**
   - Visit your deployed URL on mobile or desktop
   - Look for the "Install App" button or prompt
   - Click "Install" to add to home screen

### Alternative Deployment Options

**Netlify**: Drag and drop all files to [app.netlify.com/drop](https://app.netlify.com/drop)

**Vercel**: Connect your GitHub repo or upload files to [vercel.com](https://vercel.com)

**GitHub Desktop Users**:
1. Download GitHub Desktop
2. Clone your repository
3. Copy all files to the cloned folder
4. Commit and push changes
5. Enable Pages in repository settings

## 🔔 Setting Up Notifications

1. Open the installed app
2. Scroll to "Daily Reminder" section
3. Choose your preferred time
4. Select frequency (Daily, Hourly, or Every 30 Minutes)
5. Click "Enable Notifications"
6. Allow notifications when prompted

**Important**: For notifications to work reliably:
- Install the app as a PWA on your device
- Grant notification permissions when prompted
- Keep the app installed (don't just bookmark)

## 🎨 Customization

### Add Your Own Quotes

Edit `quotes-database.js` and add your quotes to any category:

```javascript
inspirational: [
    { text: "Your custom quote here", author: "Your Name" },
    { text: "Another inspiring quote", author: "Someone Wise" },
    // Add as many as you want!
]
```

### Change Colors

Edit the CSS in `index.html` (in the `<style>` section):

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* Change to your preferred gradient */
```

### Modify Icon

Replace `icon-192.png` and `icon-512.png` with your own icons (must be PNG format).

## 📱 PWA Features

- ✅ **Add to Home Screen**: Works like a native app
- ✅ **Full Screen Mode**: Immersive experience
- ✅ **Offline Support**: All quotes cached
- ✅ **Push Notifications**: Get motivated anywhere
- ✅ **Fast Loading**: Optimized performance
- ✅ **Responsive**: Perfect on any device

## 🔧 Technical Stack

- Pure HTML5, CSS3, JavaScript
- Service Worker API
- Web Notifications API
- Local Storage API
- Web App Manifest
- No dependencies or frameworks needed!

## 🌐 Browser Support

| Browser | Desktop | Mobile | Notifications |
|---------|---------|--------|---------------|
| Chrome  | ✅ | ✅ | ✅ |
| Edge    | ✅ | ✅ | ✅ |
| Safari  | ✅ | ✅ (iOS 16.4+) | ✅ |
| Firefox | ✅ | ✅ | ✅ |
| Samsung | - | ✅ | ✅ |

## 🐛 Troubleshooting

**Notifications not working?**
- Make sure you've installed the app (not just bookmarked)
- Check browser notification permissions
- Try enabling notifications again after installing

**App not installing?**
- Use Chrome or Edge for best compatibility
- Check that you're on HTTPS (GitHub Pages uses HTTPS automatically)
- Try clearing cache and reloading

**Quotes not showing?**
- Check browser console for errors (F12)
- Ensure all files are uploaded correctly
- Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## 📄 License

Free to use, modify, and share. Spread inspiration! 🌟

## 💡 Tips

- Press spacebar for a new quote (when focused on page)
- Favorite quotes are saved in your browser
- Share quotes directly to social media
- Works completely offline after first visit
- Set multiple notification times by enabling different frequencies

## 🙏 Credits

Quotes sourced from public domain and inspirational speakers. App designed with love for daily motivation.

---

Made with ❤️ for spreading positivity and inspiration