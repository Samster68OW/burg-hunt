// Player Loader



let player = {
    username: "Player",
    level: 1,
    coins: 500,
    gems: 0,
    obtainedCards: [],
    inbox: []
};



function loadGame() {
    let dataRetrieval = localStorage.getItem('playerDataCJZ');
    if (dataRetrieval == null) {}
    else {player = JSON.parse(dataRetrieval);}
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
        inbox: []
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
function updatePlayerMini() {

    $('#profile-mini-bar').html(`[LVL ${player.level}] ${player.username}`);
    $('#profile-mini-right-bar').html(`${emojiInsert('coin')} ${player.coins}`);
    document.getElementById('username-input-field').value = player.username;
    saveGame();

};