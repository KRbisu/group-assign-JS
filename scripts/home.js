gameCard.forEach((card, index) => {
  const game = randomGames[index];
  const gameDetails = card.querySelector(".game-card-details");

  if (game && gameDetails) {
    gameDetails.textContent = game.title;

    const image = document.createElement("img");
    image.classList.add("preview-image");
    image.src = `${imagePrefix}images/covers/${game.id}.jpeg`;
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
});
