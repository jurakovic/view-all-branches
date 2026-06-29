// Runs in page context. log() is provided by pageLogger.js, injected before this script.
(() => {

// Guard against the double injection from the 'loading' + 'complete' fallback.
if (window.__viewAllBranchesInjected) return;
window.__viewAllBranchesInjected = true;

log("Page loaded, setting up link observer.");

window.__viewAllBranchesDisabled = false;

// This function finds and updates the branch links
const updateBranchLinks = () => {
    if (window.__viewAllBranchesDisabled) {
        observer.disconnect();
        return;
    }

    // Select links that have the exact href but EXCLUDE those that are part of a tab interface.
    const nodeList = document.querySelectorAll(`a[href$='/branches']:not([role='tab']):not([href*='/settings/branches'])`);

    if (nodeList.length > 0) {
        log(`Found and updated ${nodeList.length} new branch link(s).`);

        nodeList.forEach(anchor => {
            // Prevent GitHub's SPA routing from interfering
            anchor.addEventListener('click', function (event) {
                event.preventDefault();
                window.location.href = anchor.href;
            });

            // Update the href to point to the "All" branches tab
            anchor.href = `${anchor.href}/all`;

            // Apply styles for debugging
            //anchor.style.color = 'red';
            //anchor.style.fontWeight = 'bold';
        });

        // Note: the observer is intentionally kept connected (not disconnected here).
        // GitHub uses client-side (SPA) routing, so navigating within the same tab
        // re-renders branch links without a full page load. The persistent observer
        // catches those; the selector already excludes links rewritten to /branches/all.
        //observer.disconnect();
    }
};

// Create an observer to watch for DOM changes
const observer = new MutationObserver(() => {
    updateBranchLinks();
});

// Start observing the whole document for additions of new nodes.
// documentElement (not body) so this is safe when injected early at 'loading'.
observer.observe(document.documentElement, {
    childList: true,
    subtree: true
});

// Run it once initially for any links that are already on the page
updateBranchLinks();

})();
