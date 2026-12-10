const gamePage = document.querySelector(".game-page");
const gameCard = document.querySelectorAll(".game-card");
const popular = document.querySelectorAll(".popular");
const retro = document.querySelectorAll(".retro");

gameCard.forEach((card) => {
  card.addEventListener("click", () => {
    toggleVisibility(gamePage);
    popular.forEach(toggleVisibility);
    retro.forEach(toggleVisibility);
    updateGamePageContent();
  });
});
