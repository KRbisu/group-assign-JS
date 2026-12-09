const gamePage = document.querySelector(".game-page");
const gameCard = document.querySelector(".game-card");

gameCard.addEventListener("click", () => {
  toggleVisibility(gamePage);
});
