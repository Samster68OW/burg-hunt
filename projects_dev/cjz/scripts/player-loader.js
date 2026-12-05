// Player Loader



let player = {
    username: "Samster68",
    level: 22,
    coins: 200,
    gems: 0,
    obtainedCards: [],
    inbox: []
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