const gamePage = document.querySelector(".game-page");
const gameCard = document.querySelectorAll(".game-card");
const popular = document.querySelectorAll(".popular");
const retro = document.querySelectorAll(".retro");
const backButton = document.querySelector(".back-button");

const toggleGameView = () => {
  toggleVisibility(gamePage);
  popular.forEach(toggleVisibility);
  retro.forEach(toggleVisibility);
};

gameCard.forEach((card) => {
  card.addEventListener("click", () => {
    toggleGameView();
    updateGamePageContent(card.dataset.game);
  });
});

if (backButton) {
  backButton.addEventListener("click", toggleGameView);
}

// displayed game covers / home page
gameCard.forEach((card, index) => {
  const game = games.find((game) => game.id === card.dataset.game)
    || games[index];

  const cover = card.querySelector(".game-cover");

  if (game && cover) {
    card.dataset.game = game.id;
    cover.style.backgroundImage = `url(./images/covers/${game.id}.jpeg)`;

    const gameDetails = card.querySelector(".game-card-details");

    if (gameDetails) {
      gameDetails.textContent = game.title;

      const image = document.createElement("img");
      image.classList.add("preview-image");
      image.src = `./images/covers/${game.id}.jpeg`;
      image.alt = game.title;

      const genre = document.createElement("span");
      genre.classList.add("preview-genre");
      genre.textContent = game.genre;

      const players = document.createElement("p");
      players.textContent = `Max players: ${game.maxPlayers}`;

      const multiplayer = document.createElement("p");
      multiplayer.textContent = game.isMultiplayer
        ? "Multiplayer"
        : "Single-player";

      const year = document.createElement("p");
      year.textContent = `Released: ${game.year}`;

      const platforms = document.createElement("p");
      platforms.textContent = game.platforms.join(", ");

      gameDetails.appendChild(image);
      gameDetails.appendChild(genre);
      gameDetails.appendChild(players);
      gameDetails.appendChild(multiplayer);
      gameDetails.appendChild(year);
      gameDetails.appendChild(platforms);
    }
  }
});