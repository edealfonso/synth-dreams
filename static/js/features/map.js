// ------------------------------------------------------------
// FOOTER MAP
// - .js-activate-map toggles it; clicking the map or scrolling up closes it
// ------------------------------------------------------------

export function initMap() {

    // the image is loaded once the page is visible, so it does not compete with the cover
    const src = $('#map').data('src');
    if (src) $('#map').css('background-image', `url('${src}')`);

    $('.js-activate-map').on('click', () => {
        $('#map').toggleClass('active');
    });

    $('#map').on('click', () => {
        closeMap();
    });
}

export function closeMap() {
    $('#map').removeClass('active');
}
