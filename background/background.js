/**
 * ShortsFree - Background Service Worker
 * Handles extension installation and default state setup
 * 
 * @author drsanjula
 * @license MIT
 */

// Browser API compatibility
const storage = typeof browser !== 'undefined' ? browser.storage : chrome.storage;
const runtime = typeof browser !== 'undefined' ? browser.runtime : chrome.runtime;

/**
 * Set default state on extension install
 */
runtime.onInstalled.addListener(async (details) => {
    if (details.reason === 'install') {
        // Set default enabled state
        await storage.sync.set({ enabled: true });
        console.log('ShortsFree: Extension installed, Shorts hiding enabled by default');
    }

    if (details.reason === 'update') {
        console.log('ShortsFree: Extension updated to version', runtime.getManifest().version);
    }
});

/**
 * Log when service worker starts
 */
console.log('ShortsFree: Background service worker initialized');
