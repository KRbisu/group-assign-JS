const toggleVisibility = (element) => {
  element.classList.contains("hidden")
    ? element.classList.remove("hidden")
    : element.classList.add("hidden");
};

const getGameObject = (gameID) => {
  return games.find((game) => game.id === gameID);
};
