// ________________________________
// COVER REVEAL, IN TWO STEPS
// 1. no bundle needed: the image's onload fades the photo in to 75% (and adds .loaded)
// 2. revealSecondContentfulSection: the photo fades toward white, logo and arrow appear
//    (once the content is shown, or earlier on the first scroll gesture)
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
    $('#s01-container').addClass('faded');
    $('#s01-logo').removeClass('hidden');
    $('#s01-chevron').css('opacity',1);
}
