/**
 * ShortsFree - Content Script
 * Hides YouTube Shorts from the feed for a cleaner viewing experience.
 * 
 * @author drsanjula
 * @license MIT
 */

(function () {
    'use strict';

    // Extension state
    let isEnabled = true;
    const HIDE_CLASS = 'shortsfree-hidden';

    /**
     * CSS selectors for YouTube Shorts elements
     * YouTube uses dynamic class names, so we target structural elements
     */
    const SHORTS_SELECTORS = [
        // Shorts shelf on homepage
        'ytd-rich-section-renderer[is-shorts]',
        'ytd-rich-shelf-renderer[is-shorts]',

        // Shorts reel shelf (carousel)
        'ytd-reel-shelf-renderer',

        // Shorts tab in sidebar navigation
        'ytd-guide-entry-renderer a[title="Shorts"]',
        'ytd-mini-guide-entry-renderer a[title="Shorts"]',

        // Shorts in search results and recommendations  
        'ytd-video-renderer:has(a[href*="/shorts/"])',
        'ytd-grid-video-renderer:has(a[href*="/shorts/"])',
        'ytd-compact-video-renderer:has(a[href*="/shorts/"])',
        'ytd-rich-item-renderer:has(a[href*="/shorts/"])',

        // Shorts shelf title
        '[title-style="SHORTS"]',

        // Shorts in subscriptions
        'ytd-grid-video-renderer:has([overlay-style="SHORTS"])',
        'ytd-rich-item-renderer:has([overlay-style="SHORTS"])'
    ];

    /**
     * Hide or show Shorts elements based on current state
     */
    function updateShortsVisibility() {
        const selector = SHORTS_SELECTORS.join(', ');

        try {
            const shortsElements = document.querySelectorAll(selector);

            shortsElements.forEach(element => {
                if (isEnabled) {
                    element.classList.add(HIDE_CLASS);
                } else {
                    element.classList.remove(HIDE_CLASS);
                }
            });

            // Also handle Shorts links in sidebar by hiding parent
            hideShortsNavigation();

        } catch (error) {
            // :has() selector might not be supported in older browsers
            console.warn('ShortsFree: Some selectors not supported', error);
            fallbackHideMethod();
        }
    }

    /**
     * Hide Shorts navigation items in sidebar
     */
    function hideShortsNavigation() {
        // Main sidebar
        document.querySelectorAll('ytd-guide-entry-renderer').forEach(entry => {
            const link = entry.querySelector('a');
            if (link && (link.href.includes('/shorts') || link.title === 'Shorts')) {
                if (isEnabled) {
                    entry.classList.add(HIDE_CLASS);
                } else {
                    entry.classList.remove(HIDE_CLASS);
                }
            }
        });

        // Mini sidebar
        document.querySelectorAll('ytd-mini-guide-entry-renderer').forEach(entry => {
            const link = entry.querySelector('a');
            if (link && (link.href.includes('/shorts') || link.title === 'Shorts')) {
                if (isEnabled) {
                    entry.classList.add(HIDE_CLASS);
                } else {
                    entry.classList.remove(HIDE_CLASS);
                }
            }
        });
    }

    /**
     * Fallback method for browsers that don't support :has() selector
     */
    function fallbackHideMethod() {
        // Hide elements containing Shorts links
        document.querySelectorAll('a[href*="/shorts/"]').forEach(link => {
            // Find the parent video renderer
            const renderer = link.closest(
                'ytd-video-renderer, ytd-grid-video-renderer, ' +
                'ytd-compact-video-renderer, ytd-rich-item-renderer'
            );

            if (renderer) {
                if (isEnabled) {
                    renderer.classList.add(HIDE_CLASS);
                } else {
                    renderer.classList.remove(HIDE_CLASS);
                }
            }
        });

        // Hide Shorts shelves
        document.querySelectorAll('ytd-reel-shelf-renderer').forEach(shelf => {
            if (isEnabled) {
                shelf.classList.add(HIDE_CLASS);
            } else {
                shelf.classList.remove(HIDE_CLASS);
            }
        });
    }

    /**
     * Initialize MutationObserver to handle dynamically loaded content
     */
    function initObserver() {
        const observer = new MutationObserver((mutations) => {
            // Debounce updates to avoid excessive DOM operations
            if (observer.timeout) {
                clearTimeout(observer.timeout);
            }

            observer.timeout = setTimeout(() => {
                updateShortsVisibility();
            }, 100);
        });

        // Observe the main content area for changes
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        return observer;
    }

    /**
     * Load saved state from storage
     */
    function loadState() {
        const storage = typeof browser !== 'undefined' ? browser.storage : chrome.storage;

        storage.sync.get(['enabled'], (result) => {
            // Default to enabled if not set
            isEnabled = result.enabled !== false;
            updateShortsVisibility();
        });
    }

    /**
     * Listen for messages from popup
     */
    function initMessageListener() {
        const runtime = typeof browser !== 'undefined' ? browser.runtime : chrome.runtime;

        runtime.onMessage.addListener((message, sender, sendResponse) => {
            if (message.type === 'TOGGLE_SHORTS') {
                isEnabled = message.enabled;
                updateShortsVisibility();
                sendResponse({ success: true });
            }

            if (message.type === 'GET_STATE') {
                sendResponse({ enabled: isEnabled });
            }

            return true; // Keep message channel open for async response
        });
    }

    /**
     * Initialize the extension
     */
    function init() {
        // Load saved state
        loadState();

        // Set up message listener for popup communication
        initMessageListener();

        // Start observing DOM changes
        initObserver();

        // Initial hide
        updateShortsVisibility();

        console.log('ShortsFree: Initialized successfully');
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
