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

    const nodeList = document.querySelectorAll(`a[href$='/-/branches']:not([role='tab'])`);

    if (nodeList.length > 0) {
        log(`Found and updated ${nodeList.length} new branch link(s).`);

        nodeList.forEach(anchor => {
            // Prevent GitLab's SPA routing from interfering
            anchor.addEventListener('click', function (event) {
                event.preventDefault();
                window.location.href = anchor.href;
            });

            // Update the href to point to the "All" branches view
            anchor.href = `${anchor.href}/all`;
        });

        // Note: observer.disconnect() is intentionally omitted here (unlike GitHub/Azure DevOps).
        // GitLab injects hover menu links into the DOM on demand, so the observer must
        // remain active to catch those links when they appear.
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
