// Array of games with ONE picture per game
const games = [

    {
        title: "Wuthering Waves",
        image: "../../Images/Icons/wuwaicon.jpg",
        description: "Open-world action"
    },

    {
        title: "Genshin Impact",
        image: "Images/Pictures/mikubg.png",
        description: "Open-world RPG"
    },

    {
        title: "Honkai: Star Rail",
        image: "Images/Pictures/MitoPfp.jpg",
        description: "Space fantasy RPG"
    },

    {
        title: "Zenless Zone Zero",
        image: "Images/Pictures/Agnes.jpg",
        description: "Urban action game"
    },
    
    {
        title: "Clash Of Clans",
        image: "Images/Pictures/mikubg.png",
        description: "Strategy game"
    },

    {
        title: "Chaos Zero Nightmare",
        image: "Images/Pictures/mikubg.png",
        description: "Turnbased RPG"
    },

    {
        title: "Guardian Tales",
        image: "Images/Pictures/mikubg.png",
        description: "Pixel art RPG"
    },
  
    
];

// Get the grid container
const btsGrid = document.getElementById('bts-grid');

// Clear any existing content
btsGrid.innerHTML = '';

// Create a button for each game
games.forEach(game => {
    // Create the main button div
    const buttonDiv = document.createElement('div');
    buttonDiv.className = 'bts';
    
    // Create inner container for game content
    const gameCard = document.createElement('div');
    gameCard.className = 'game-card';
    
    // Add game image 
    const gameImage = document.createElement('img');
    gameImage.src = game.image;
    gameImage.alt = game.title;
    gameImage.className = 'game-image';
    gameImage.loading = 'lazy';
    
    // Add game title
    const gameTitle = document.createElement('span');
    gameTitle.className = 'game-title';
    gameTitle.textContent = game.title;
    
    // Add game description
    const gameDesc = document.createElement('span');
    gameDesc.className = 'game-description';
    gameDesc.textContent = game.description;
    
    // Assemble the card
    gameCard.appendChild(gameImage);
    gameCard.appendChild(gameTitle);
    gameCard.appendChild(gameDesc);
    buttonDiv.appendChild(gameCard);
    
     // Add click event to navigate to game details page
buttonDiv.addEventListener('click', () => {
    window.location.href = `aboutgame.html?game=${encodeURIComponent(game.title)}`;
});
    
    // Add to grid
    btsGrid.appendChild(buttonDiv);
});