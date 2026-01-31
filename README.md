# 🚫📱 ShortsFree

> A cross-browser extension to hide YouTube Shorts for a cleaner, distraction-free viewing experience.

![ShortsFree Logo](icons/icon128.png)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)](https://github.com/drsanjula/shortsfree)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox-Add--on-FF7139?logo=firefox&logoColor=white)](https://github.com/drsanjula/shortsfree)

## ✨ Features

- **Hide YouTube Shorts** from your feed, homepage, and search results
- **Toggle on/off** with a simple popup switch
- **Persistent settings** that sync across browser sessions
- **Lightweight** - minimal impact on browser performance
- **Privacy-focused** - no data collection, no external requests
- **Cross-browser support** - works on Chrome, Firefox, and Brave

## 📸 Screenshots

_Coming soon_

## 🚀 Installation

### Chrome / Brave (Developer Mode)

1. Download or clone this repository
2. Open `chrome://extensions` in your browser
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select the `shortsfree` folder
6. The extension icon will appear in your toolbar

### Firefox (Temporary Add-on)

1. Download or clone this repository
2. Rename `manifest.firefox.json` to `manifest.json` (backup the original first)
3. Open `about:debugging#/runtime/this-firefox`
4. Click **Load Temporary Add-on**
5. Select the `manifest.json` file
6. The extension icon will appear in your toolbar

> **Note**: Temporary add-ons are removed when Firefox closes. For permanent installation, the extension needs to be signed by Mozilla.

### Web Stores

_Coming soon to Chrome Web Store and Firefox Add-ons_

## 🛠️ Development

### Project Structure

```
shortsfree/
├── manifest.json           # Chrome/Brave manifest (V3)
├── manifest.firefox.json   # Firefox manifest (V2)
├── background/
│   └── background.js       # Service worker / background script
├── content/
│   ├── content.js          # Content script for YouTube
│   └── content.css         # Styles to hide Shorts elements
├── popup/
│   ├── popup.html          # Extension popup UI
│   ├── popup.css           # Popup styles
│   └── popup.js            # Popup logic
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
├── README.md
└── LICENSE
```

### Building for Firefox

```bash
# Backup Chrome manifest
mv manifest.json manifest.chrome.json

# Use Firefox manifest
cp manifest.firefox.json manifest.json

# Load the extension in Firefox as described above
```

### How It Works

1. **Content Script** (`content.js`) injects into YouTube pages
2. **MutationObserver** monitors the DOM for dynamically loaded content
3. **CSS Selectors** target Shorts-specific elements:
   - Shorts shelf on homepage
   - Shorts carousel/reel shelves
   - Shorts navigation in sidebar
   - Individual Shorts in search results
4. **Toggle** is persisted via `chrome.storage.sync` API

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Ideas for Contributions

- [ ] Add options page for advanced settings
- [ ] Custom selectors for edge cases
- [ ] Whitelist specific Shorts channels
- [ ] Statistics on Shorts hidden
- [ ] Dark/light theme for popup

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**drsanjula**

- GitHub: [@drsanjula](https://github.com/drsanjula)

## 🙏 Acknowledgments

- Inspired by the need for a cleaner YouTube experience
- Thanks to the open-source community for browser extension resources

---

<p align="center">
  Made with ❤️ for a distraction-free YouTube
</p>
