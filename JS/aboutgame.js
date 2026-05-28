// Get game data from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const gameId = urlParams.get('game');

// Game database 
const gamesData = {

    "Genshin Impact": {
        title: "Genshin Impact",
        description: "An open-world action RPG set in the magical world of Teyvat. Play as the Traveler searching for your lost sibling while uncovering the secrets of the seven nations.",
        image: "Images/Pictures/mikubg.png",
        icon: "Images/Pictures/mikubg.png",
        uid: "UID: ",
        rating: "★☆☆☆☆",
        screenshots: [
            "Images/Pictures/mikubg.png",
            "Images/Pictures/MitoPfp.jpg",
            "Images/Pictures/Agnes.jpg"
        ]
    },
    "Honkai: Star Rail": {
        title: "Honkai: Star Rail",
        description: "A space fantasy RPG where you board the Astral Express and journey across the cosmos. Experience strategic turn-based combat and explore unique worlds.",
        image: "Images/Pictures/MitoPfp.jpg",
        icon: "Images/Pictures/MitoPfp.jpg",
        uid: "UID: ",
        rating: "★★★☆☆",
        screenshots: [
            "Images/Pictures/MitoPfp.jpg",
            "Images/Pictures/mikubg.png",
            "Images/Icons/discordico.jpg"
        ]
    },
    "Zenless Zone Zero": {
        title: "Zenless Zone Zero",
        description: "A urban fantasy action game set in a post-apocalyptic city. Join forces with unique characters to fight against supernatural threats.",
        image: "Images/Pictures/Agnes.jpg",
        icon: "Images/Pictures/Agnes.jpg",
        uid: "UID: ",
        rating: "★★★★☆",
        screenshots: [
            "Images/Pictures/Agnes.jpg",
            "Images/Pictures/mikubg.png",
            "Images/Pictures/MitoPfp.jpg"
        ]
    },
    "Wuthering Waves": {
        title: "Wuthering Waves",
        description: "An open-world action game set in a beautifully crafted world. Explore vast landscapes, engage in dynamic combat, and uncover the mysteries of the waves.",
        image: "../../Images/Pictures/wuwaLogo.png",
        icon: "../../Images/Icons/wuwaicon.jpg",
        uid: "UID: 900002783",
        rating: "★★★★★",
        screenshots: [
            "Images/Icons/discordico.jpg",
            "Images/Icons/steamocp.jpg",
            "Images/Icons/tiktokico.jpg"
        ]
    },

    "Guardian Tales": {
        title: "Guardian Tales",
        description: "An action-adventure RPG with pixel art graphics. Solve puzzles, battle enemies, and uncover the secrets of the world of Kanterbury.",
        image: "Images/Icons/discordico.jpg",
        icon: "Images/Icons/discordico.jpg",
        uid: "UID: ",
        rating: "★★★★★",
        screenshots: [
            "Images/Icons/discordico.jpg",
            "Images/Icons/steamocp.jpg",
            "Images/Icons/tiktokico.jpg"
        ]
    },

    "Chaos Zero Nightmare": {
        title: "Chaos Zero Nightmare",
        description: "A dark fantasy action game with intense combat and a gripping storyline.",
        image: "Images/Icons/discordico.jpg",
        icon: "Images/Icons/discordico.jpg",
        uid: "UID: ",
        rating: "★★★★★",
        screenshots: [
            "Images/Icons/discordico.jpg",
            "Images/Icons/steamocp.jpg",
            "Images/Icons/tiktokico.jpg"
        ]
    },

    "Clash Of Clans": {
        title: "Clash Of Clans",
        description: "A strategy game where you build your village, train troops, and attack other players.",
        image: "Images/Icons/discordico.jpg",
        icon: "Images/Icons/discordico.jpg",
        uid: "UID: 200987654",
        rating: "★★★★★",
        screenshots: [
            "Images/Icons/discordico.jpg",
            "Images/Icons/steamocp.jpg",
            "Images/Icons/tiktokico.jpg"
        ]
    },
    
 
};

// Get the selected game data
const game = gamesData[gameId];

// If game exists
if (game) {
    // Update description
    document.getElementById('description').innerHTML = `<strong>📖 ABOUT ${game.title}</strong><br><br>${game.description}`;
    
    // Update main image
    document.getElementById('imageSelection').src = game.image;
    
    // Update favorite section
    document.getElementById('favImage').src = game.icon;
    document.getElementById('favName').textContent = game.title;
    
    // Update info section
    document.getElementById('UID').innerHTML = `${game.uid}<br>🎮 ${game.title}`;
    document.getElementById('gameStats').innerHTML = `⭐ Rating: ${game.rating}<br>📅 Last played: Some time ago`;
    
    // Setup left/right navigation for screenshots
    let currentIndex = 0;
    const screenshots = game.screenshots;
    
    document.getElementById('btnLeft').onclick = () => {
        currentIndex = (currentIndex - 1 + screenshots.length) % screenshots.length;
        document.getElementById('imageSelection').src = screenshots[currentIndex];
    };
    
    document.getElementById('btnRight').onclick = () => {
        currentIndex = (currentIndex + 1) % screenshots.length;
        document.getElementById('imageSelection').src = screenshots[currentIndex];
    };
} else {
    // Fallback if game not found
    document.getElementById('description').innerHTML = "Game not found. Please go back and select a game.";
    document.getElementById('favName').textContent = "Unknown Game";
}