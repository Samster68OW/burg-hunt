// Card Data



const rarityData = [
    "S", // Promo = 0
    "C", // Common = 1
    "R", // Rare = 2
    "UR", // Ultra Rare = 3
    "L" // Legendary = 4
];



// Never rearrange the cards in the array below!



const cardData = [
    {
        id: 0, displayName: "Fret", type: "character", element: "Water", rarity: 0, artist: "Neflil",
        background: {x: 0, y: 20, size: 360}, flavorText: `You're not sure who or what this is, but Samster seems to care about him a lot. Owning this card means you are a close friend of his.`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 1, displayName: "Hiury", type: "character", element: "Fire", rarity: 3, artist: "samuel",
        background: {x: -50, y: 0, size: 500}, flavorText: `Zero Nation's February 2026 Featured Penguin`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 2, displayName: "Ishy", type: "character", element: "Water", rarity: 3, artist: "samuel",
        background: {x: 0, y: 0, size: 400}, flavorText: `Zero Nation's April 2026 Featured Penguin`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 3, displayName: "Vesperr", type: "character", element: "Snow", rarity: 3, artist: "samuel",
        background: {x: 0, y: 0, size: 420}, flavorText: `Zero Nation's November 2026 Featured Penguin`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 4, displayName: "Coffee Barista", type: "character", element: "Water", rarity: 1, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 5, displayName: "Pizza Chef", type: "character", element: "Fire", rarity: 1, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 6, displayName: "Construction Worker", type: "character", element: "Snow", rarity: 1, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 7, displayName: "Fisherman", type: "character", element: "Water", rarity: 1, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 8, displayName: "Tour Guide", type: "character", element: "Shadow", rarity: 3, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 9, displayName: "Fire Ninja", type: "character", element: "Fire", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 10, displayName: "Snow Ninja", type: "character", element: "Snow", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 11, displayName: "Water Ninja", type: "character", element: "Water", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 12, displayName: "Blue Viking Helmet", type: "item", element: "Water", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 13, displayName: "Jetpack", type: "item", element: "Fire", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 14, displayName: "Cream Soda", type: "item", element: "Water", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 15, displayName: "Hot Sauce", type: "item", element: "Fire", rarity: 1, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 16, displayName: "Snow Ball", type: "item", element: "Snow", rarity: 1, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 17, displayName: "Friendship Bracelet", type: "item", element: "Snow", rarity: 4, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 18, displayName: "Slice of Pizza", type: "item", element: "Fire", rarity: 1, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 19, displayName: "Cup of Coffee", type: "item", element: "Water", rarity: 1, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 20, displayName: "Samster68", type: "character", element: "Water", rarity: 4, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 21, displayName: "samuel", type: "character", element: "Shadow", rarity: 4, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 22, displayName: "Unnamed Player 1", type: "character", element: "Water", rarity: 3, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 23, displayName: "Unnamed Player 2", type: "character", element: "Snow", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 24, displayName: "Artist 1", type: "character", element: "Snow", rarity: 3, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 25, displayName: "Artist 2", type: "character", element: "Water", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 26, displayName: "Artist 3", type: "character", element: "Fire", rarity: 2, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 27, displayName: "Sensei", type: "character", element: "Shadow", rarity: 4, artist: "SilverPetals",
        background: {x: -65, y: 20, size: 480}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    },
    {
        id: 28, displayName: "Burg", type: "character", element: "Water", rarity: 4, artist: "None",
        background: {x: 0, y: 0, size: 350}, flavorText: `TODO`,
        stat: {energy: 1, hp: 0, attack: 0}
    }
];



const cards = {

    cardZero: {name: "the zeroeth one"},
    cardOne: {name: "yeet"}

};



for (var i=0; i<cards.length; i++) {

}