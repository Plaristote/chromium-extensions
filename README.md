# Browser Extensions Collection

This repository contains the personal extensions for Chromium-based browsers I use to enhance my daily web browsing experience.

## Extensions Included

### Declusive
Replace french inclusive writing with standard writing on any webpage with a simple click. This extension helps normalize text content by converting inclusive language patterns to conventional writing styles.

**Usage:** Click the extension button while on any webpage to process the text content.

### HideAd
Hide advertisements on YouTube and Twitch while preserving ad revenue for content creators. This extension blocks the visual display of ads without interfering with the underlying ad serving mechanism.

**Supported Platforms:**
- YouTube (Ads are hidden, muted and fast forwarded)
- Twitch (Ads are hidden, sound is considerably lowered down)

### YouTube LowRes
Set a preferred video resolution for YouTube streaming that overrides YouTube's default "Auto" quality settings. This extension is particularly useful for users with limited bandwidth or those who prefer consistent video quality.

**Usage:** Click the extension button and select your preferred quality. When your preferred quality setting is unavailable, the extension will fallback to lower settings first.

## Installation Instructions

These extensions work with any Chromium-based browser including Chrome, Edge, Vivaldi, and others.

### Step 1: Download the Extensions
Clone or download this repository to your local machine:
```bash
git clone [your-repository-url]
```

### Step 2: Access Extension Management
Open your Chromium-based browser and navigate to the extensions page using one of these URLs:

- **Chrome:** `chrome://extensions`
- **Edge:** `edge://extensions`
- **Vivaldi:** `vivaldi://extensions`
- **Generic Chromium:** `chromium://extensions`

Alternatively, you can access this through:
1. Click the three dots menu (⋮) in your browser
2. Go to "More tools" → "Extensions"

### Step 3: Enable Developer Mode
1. Toggle the "Developer mode" switch in the top-right corner of the extensions page
2. This will reveal additional options including "Load unpacked"

### Step 4: Install Each Extension
For each extension you want to install:

1. Click the "Load unpacked" button
2. Navigate to the folder containing the extension files:
   - `./declusive/` for the Declusive extension
   - `./hidead/` for the HideAd extension  
   - `./youtube-lowres/` for the YouTube LowRes extension
3. Select the folder and click "Select Folder" (or "Open")
4. The extension should now appear in your extensions list
