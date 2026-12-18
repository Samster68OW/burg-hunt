// Popup Code



// Popups
function openPopupPage(input) {

    $('#popup-page').fadeIn(0);
    $('.popup-group').fadeOut(0);
    $(`#popup-${input}`).fadeIn(0);
    playSound('Click');

};
function closePopupPage() {

    $('#popup-page').fadeOut(0);
    $('.popup-group').fadeOut(0);
    playSound('Click');

};



// Show card data on popup
// TODO