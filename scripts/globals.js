const toggleVisibility = (element) => {
  element.classList.contains("hidden")
    ? element.classList.remove("hidden")
    : element.classList.add("hidden");
};

function sortHighScores(games) {
  const sortedScores = [...games.highscores].sort((a, b) => b.score - a.score);
  return sortedScores
};
const getGameObject = (gameID) => {
  return games.find((game) => game.id === gameID);
};

const removeChildren = (parent) => {
  while (parent.children.length > 0) {
    parent.removeChild(parent.firstChild);
  }
};

const updateGamePageContent = (gameID = "puzzle-bobble") => {
  const game = getGameObject(gameID);
  const media = document.querySelector("#game-page-media");
  const highscores = document.querySelector("#highscore-list");
  //const sortedScores = sortScores(game.highscores);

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

  media.children[0].style.backgroundImage = `url(./images/gameplay/${gameID}-1.jpeg)`;
  media.children[1].style.backgroundImage = `url(./images/gameplay/${gameID}-2.jpeg)`;

  removeChildren(highscores);

  //to do: use sorted scores
  if (game.highscores.length <= 0) {
    const text = document.createElement("span");

    text.textContent = "no highscores yet";
    text.classList.add("highscore-item");
    highscores.appendChild(text);
  } else {
    game.highscores.forEach((highscore) => {
      console.log(highscore);
      const entry = document.createElement("li");
      const player = document.createElement("span");
      const score = document.createElement("span");

      entry.classList.add("highscore-item");
      player.classList.add("highscore-name");
      score.classList.add("highscore-score");

      player.textContent = highscore.player;
      score.textContent = highscore.score;

      highscores.appendChild(entry);
      entry.appendChild(player);
      entry.appendChild(score);
    });
  }
};
