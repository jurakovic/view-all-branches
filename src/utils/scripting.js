export function injectScript(tabId, file) {
    // Single round-trip: pageLogger.js reads loggingEnabled from storage itself.
    chrome.scripting.executeScript({
        target: { tabId },
        files: ['utils/pageLogger.js', file]
    });
}
