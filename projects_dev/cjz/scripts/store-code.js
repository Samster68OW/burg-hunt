// Store Code





const date1 = new Date("November 12, 2026");
const date2 = new Date("November 18, 2026");



function dateActive(startDate, endDate) {
    let timestamp = Date.now();
    let currDate = new Date(timestamp);

    // TODO: This function does not work if the date crosses months or years!

    // Check Year
        if (currDate.getFullYear() < startDate.getFullYear()) return false;
        if (currDate.getFullYear() > endDate.getFullYear()) return false;

    // Check Month
        if (currDate.getMonth() < startDate.getMonth()) return false;
        if (currDate.getMonth() > endDate.getMonth()) return false;

    // Check Date
        if (currDate.getDate() < startDate.getDate()) return false;
        if (currDate.getDate() > endDate.getDate()) return false;

    return true;

};



const monthNames = [
    `January`,
    `February`,
    `March`,
    `April`,
    `May`,
    `June`,
    `July`,
    `August`,
    `September`,
    `October`,
    `November`,
    `December`
];



// Setup Store
function setupStore() {

    // Loop through store and add stuff
        let display = `<center><table id='main-store-table'><tr>`
        for (var a=0; a<currentStoreOfferings.length; a++) {
            display += `<td class='store-class' onclick='selectStoreItem(${a});'>${generateStoreItem(a)}`;
            display += `<span style='font-size: 30px;'>${emojiInsert('coin')} ${currentStoreOfferings[a].coins}</span></td>`;
        }
        display += `</tr></table></center>`;
        $('#store-section').html(display);

};







function selectStoreItem(itemNum) {

    $('#prompt-spot').html(`
        <b>${storeItemData[currentStoreOfferings[itemNum].storeItemID].name}</b><br>
        ${storeItemData[currentStoreOfferings[itemNum].storeItemID].desc}<br>
        Price: ${emojiInsert('coin')} ${currentStoreOfferings[itemNum].coins}<br><br>
        <center>
            ${generateStoreItem(itemNum)}<br>
            <div class='popup-butt' onclick='buyStoreItem(${itemNum});'>Purchase</div>
        </center>`);
    openPopupPage('buy-item');

}
function buyStoreItem(itemNum) {

    // Check to make sure the player wants to open it.
        if (player.coins < currentStoreOfferings[itemNum].coins) {
            alert("You do not have enough coins to purchase this.");
            return
        }
        player.coins -= currentStoreOfferings[itemNum].coins;
        updatePlayerMini();

    // Open the item!
        let newCardList = openStoreItem(currentStoreOfferings[itemNum].storeItemID);

    // Do the theatrics!
        revealStoreItem(itemNum, newCardList);

}
function openStoreItem(itemNum) {

    // Setup card output
        let output = [];

    let item = storeItemData[itemNum];

    switch (item.type) {

        case "booster":
            // Get total weight
                let totalWeight = 0;
                for (var a=0; a<item.outcomes.length; a++) {
                    totalWeight += item.outcomes[a].weight;
                }
            // Grab all the cards!
                for (var b=0; b<item.rolls; b++) {
                    // Pick category
                    let random = Math.random() * totalWeight;
                    for (var c=0; c<item.outcomes.length; c++) {
                        random -= item.outcomes[c].weight;
                        if (random <= 0) {
                            // Pick card in category
                            let chosenCard = Math.floor(Math.random()*item.outcomes[c].cardList.length);
                            let newCard = item.outcomes[c].cardList[chosenCard];
                            getCard(newCard);
                            output.push(newCard);
                            break;
                        }
                    }
                }
            break;

        case "single":
            getCard(item.cardID);
            output = [item.cardID];
            break;

    }

    

    // Recalculate player's cards
        loadCardCollection();
        return output

};



function getCard(cardNum) {
    player.obtainedCards.push(cardNum);
    loadCardCollection();
};



function revealStoreItem(itemNum, itemOutput) {

    // Setup
        $('#purchased-item-spot').fadeIn(0);
        $('#item-drop-zone').fadeOut(0);

    let isNew = '';
    if (player.cardCollection[itemOutput[itemNum]] === 1) isNew = 'NEW!';

    //switch (storeItemData[itemNum].type) {
        //case 'booster':
            $('#purchased-item-spot').html(generateStoreItem(itemNum));
            $('#purchased-item-spot').addClass('slideCardUpClass');
            //$('#item-drop-zone').html(`
                //<h1>Cards Obtained:</h1><br>
                //<div style='zoom: 0.6;'>${generateCard(itemOutput[0])}</div><br><br><br><br><br><br><br><br><br><br><br><br><br>
                //${isNew}
                //`);
            //break;
    //}


    loadPage('opening-screen');

};