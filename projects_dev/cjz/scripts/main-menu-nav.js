// Main Menu Navigation



// Main Menu Displays
function loadMainMenuPage(pageName) {
    $('.main-menu-page').fadeOut(0);
    $('#main-menu-table td').css('text-decoration','none');
    $(`#${pageName}`).fadeIn(0);
    $(`#${pageName}-butt`).css('text-decoration','underline');
    if (pageName === 'collection-page') {displayCardCollection();}
    playSound('Click');
};
function generateCampaignPage() {
    let display = ``;
    for (var a=0; a<campaignData.length; a++) {
        display += `<div onclick='startCampaignLevel(${a});'>${campaignData[a].name}</div><br>`;
    }
    $('#campaign-page').html(display);
};
function emojiInsert(input) {
    return `<img height=14 src='images/emoji/${input}.png'>`;
};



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