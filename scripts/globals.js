const toggleVisibility = (element) => {
  element.classList.contains("hidden")
    ? element.classList.remove("hidden")
    : element.classList.add("hidden");
};

function displayHighScores(game) {
  const highscoreList = document.getElementById("highscore-list");
  const sortedScores = [...game.highscores].sort((a, b) => b.score - a.score);
  const listItems = highscoreList.querySelectorAll("li");
  listItems.forEach((listItem, index) => {
    const name = listItem.querySelector(".highscore-name");
    const score = listItem.querySelector(".highscore-score");
    const player = sortedScores[index];
    name.textContent = player.player;
    score.textContent = (`score: ${player.score}`);
  });
}
