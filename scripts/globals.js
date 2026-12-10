const toggleVisibility = (element) => {
  element.classList.contains("hidden")
    ? element.classList.remove("hidden")
    : element.classList.add("hidden");
};

function sortHighScores(games) {
  const sortedScores = [...games.highscores].sort((a, b) => b.score - a.score);
  return sortedScores
};