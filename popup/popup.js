/**
 * ShortsFree - Popup Script
 * Handles toggle functionality and communicates with content script
 * 
 * @author drsanjula
 * @license MIT
 */

(function () {
    'use strict';

    // DOM Elements
    const toggleSwitch = document.getElementById('toggle-shorts');
    const statusText = document.getElementById('status-text');

    // Browser API compatibility
    const storage = typeof browser !== 'undefined' ? browser.storage : chrome.storage;
    const tabs = typeof browser !== 'undefined' ? browser.tabs : chrome.tabs;

    /**
     * Update UI to reflect current state
     * @param {boolean} enabled - Whether Shorts hiding is enabled
     */
    function updateUI(enabled) {
        toggleSwitch.checked = enabled;
        statusText.textContent = enabled ? 'Hidden' : 'Visible';
        statusText.classList.toggle('disabled', !enabled);
    }

    /**
     * Send message to content script on active YouTube tab
     * @param {boolean} enabled - New enabled state
     */
    async function notifyContentScript(enabled) {
        try {
            const activeTabs = await tabs.query({
                active: true,
                currentWindow: true,
                url: ['*://www.youtube.com/*', '*://youtube.com/*']
            });

            if (activeTabs.length > 0) {
                await tabs.sendMessage(activeTabs[0].id, {
                    type: 'TOGGLE_SHORTS',
                    enabled: enabled
                });
            }
        } catch (error) {
            console.log('ShortsFree: Could not notify content script', error);
        }
    }

    /**
     * Handle toggle switch change
     */
    async function handleToggle() {
        const enabled = toggleSwitch.checked;

        // Update UI immediately
        updateUI(enabled);

        // Save state
        await storage.sync.set({ enabled: enabled });

        // Notify content script
        await notifyContentScript(enabled);
    }

    /**
     * Load saved state from storage
     */
    async function loadState() {
        try {
            const result = await storage.sync.get(['enabled']);
            // Default to enabled if not set
            const enabled = result.enabled !== false;
            updateUI(enabled);
        } catch (error) {
            console.error('ShortsFree: Error loading state', error);
            updateUI(true); // Default to enabled
        }
    }

    /**
     * Initialize popup
     */
    function init() {
        // Load saved state
        loadState();

        // Add toggle event listener
        toggleSwitch.addEventListener('change', handleToggle);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
