// Runs in the isolated content-script world (injected before each platform script).
// Reads loggingEnabled directly from extension storage so the service worker no
// longer needs a separate executeScript round-trip just to set a flag.
//
// Written with window assignments (not let/function declarations) so it is safe to
// run more than once: the 'loading' + 'complete' fallback can inject this file twice
// in the same page, and a top-level `let` would throw "already been declared".
window.__loggingEnabled = window.__loggingEnabled ?? true;
try {
    chrome.storage.sync.get(['loggingEnabled'], (result) => {
        window.__loggingEnabled = result.loggingEnabled ?? true;
    });
} catch (e) {
    // chrome.storage unavailable in this context; keep default.
}

window.log = function log(message) {
    if (!window.__loggingEnabled) {
        return;
    }
    const timestamp = new Date().toISOString();
    let logMessage;
    if (typeof message === 'object') {
        try {
            logMessage = JSON.stringify(message, null, 2);
        } catch (e) {
            logMessage = `[Invalid Object: ${e.message}]`;
        }
    } else {
        logMessage = message;
    }
    console.log(`[${timestamp}] ${logMessage}`);
};
