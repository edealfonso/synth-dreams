// ________________________________
// COVER REVEAL, IN TWO STEPS
// 1. no bundle needed: the loader draws its wave (CSS) and leaves, showing the photo, once the
//    photo has arrived and the wave is complete (the image's onload in home.html)
// 2. revealSecondContentfulSection: logo and arrow appear (once the content is shown, or earlier
//    on the first scroll gesture, which also skips the loader)
// ''''''''''''''''''''''''''''''''

const SCROLL_KEYS = [' ', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'];

export function initScrollHold() {

    // during the entry sequence the page must not move (the content is still hidden and is
    // scrolled back to the top when it appears): a scroll gesture only reveals the logo
    ['wheel', 'touchmove', 'keydown'].forEach(function(type) {
        window.addEventListener(type, holdScrollDuringEntry, { capture: true, passive: false });
    });
}

function holdScrollDuringEntry(event) {
    if (event.type === 'keydown' && !SCROLL_KEYS.includes(event.key)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    revealSecondContentfulSection();
}

// called once the content is visible: scrolling works normally from here on
export function releaseScroll() {
    ['wheel', 'touchmove', 'keydown'].forEach(function(type) {
        window.removeEventListener(type, holdScrollDuringEntry, { capture: true });
    });
}

let fullyRevealed = false;

export function revealSecondContentfulSection() {
    if (fullyRevealed) return;
    fullyRevealed = true;
    $('#s01-container').addClass('revealed');
    $('#s01-logo').removeClass('hidden');
    $('#s01-chevron').css('opacity',1);
}
