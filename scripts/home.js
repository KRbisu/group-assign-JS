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
    updateGamePageContent();
  });
});

backButton.addEventListener("click", toggleGameView);
