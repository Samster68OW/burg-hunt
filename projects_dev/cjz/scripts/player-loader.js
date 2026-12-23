// Player Loader



let player = {
    username: "Player",
    level: 1,
    coins: 500,
    gems: 0,
    obtainedCards: [],
    mailbox: [],
    background: 0
};



function loadGame() {
    let dataRetrieval = localStorage.getItem('playerDataCJZ');
    if (dataRetrieval == null) {}
    else {player = JSON.parse(dataRetrieval);}

    // TODO: remove this
        if (player.background === 'undefined') player.background = 0;

};
function saveGame() {
    localStorage.setItem('playerDataCJZ', JSON.stringify(player));
};
function resetGame() {
    if (confirm("Would you like to reset your game?") === false) {return;}
    localStorage.clear('playerDataCJZ');
    player = {
        username: "Player",
        level: 1,
        coins: 500,
        gems: 0,
        obtainedCards: [],
        mailbox: [],
        background: 0
    };
};



function loadCardCollection() {

    player.cardCollection = [];
    for (var a=0; a<cardData.length; a++) {
        player.cardCollection.push(0);
    }
    for (var b=0; b<player.obtainedCards.length; b++) {
        player.cardCollection[player.obtainedCards[b]]++;
    }

};



function updateSettings() {

    player.username = document.getElementById('username-input-field').value;
    updatePlayerMini();

};
function toggleBackground() {

    player.background++;
    if (player.background >= backgroundData.length) player.background = 0;
    updatePlayerMini();

};
function updatePlayerMini() {

    // Update mini bars
        $('#profile-mini-bar').html(`[LVL ${player.level}] ${player.username}`);
        $('#profile-mini-right-bar').html(`${emojiInsert('coin')} ${player.coins}`);
        document.getElementById('username-input-field').value = player.username;

    // Update background
        if (backgroundData[player.background].fileName === 'none') {
            $('#main-menu').css('background',`radial-gradient(circle, #a20000 0%, #510000 100%)`);
        }
        else {
            $('#main-menu').css('background-image',`url('images/background/${backgroundData[player.background].fileName}')`);
            $('#main-menu').css('background-size',`100% 100%`);
        }

    saveGame();

};