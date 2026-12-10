const toggleVisibility = (element) => {
  element.classList.contains("hidden")
    ? element.classList.remove("hidden")
    : element.classList.add("hidden");
};

const getGameObject = (gameID) => {
  return games.find((game) => game.id === gameID);
};

const updateGamePageContent = (gameID) => {
  const game = getGameObject(gameID);
  const media = document.querySelector("#game-page-media");

  document.querySelector("#game-page-title").textContent = game.title;
  document.querySelector("#game-page-desc").textContent = game.description;
  document.querySelector("#game-page-genre").textContent = game.genre;
  document.querySelector("#game-page-year").textContent = game.year;

  document.querySelector("#game-page-sequels").textContent = game.sequel
    ? game.sequel
    : "none";

  document.querySelector("#game-page-platforms").textContent =
    game.platforms.join(", ");

  document.querySelector("#game-page-multiplayer").textContent =
    game.isMultiplayer ? "yes" : "no";
};

updateGamePageContent("tetris");
