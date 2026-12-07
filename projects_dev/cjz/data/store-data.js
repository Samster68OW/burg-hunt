// Store Data



const storeItemData = [
    {
        storeItemID: 0, imgSource: "",
        name: "Featured Penguin Booster Pack", type: "booster",
        desc: "Contains 1 card from the Featured Penguins set.",
        design: {bottom: "rgb(83, 20, 171)", top: "rgb(191, 0, 255)"},
        rolls: 1,
        outcomes: [
            {weight: 100, cardList: [1, 2, 3]}
        ]
    },
    {
        storeItemID: 1, imgSource: "",
        name: "Beginnings Booster Pack", type: "booster",
        desc: "Contains 5 cards from the Beginnings set.",
        design: {bottom: "rgb(20, 20, 171)", top: "rgba(0, 212, 255, 1)"},
        rolls: 5,
        outcomes: [
            {weight: 50, cardList: [4, 5, 6, 7, 15, 16, 18, 19]},
            {weight: 30, cardList: [9, 10, 11, 12, 13, 14, 23, 25, 26]},
            {weight: 15, cardList: [8, 22, 24]},
            {weight: 5, cardList: [17, 20, 21, 27, 28]}
        ]
    },
    {
        storeItemID: 2, imgSource: "",
        name: "Coffee Barista Single", type: "single",
        desc: "Purchase the Coffee Barista card.",
        cardID: 4
    }
];