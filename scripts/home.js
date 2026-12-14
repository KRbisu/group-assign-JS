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

backButton.addEventListener("click", toggleGameView);

gameCard.forEach((card) => {
  const gameID = card.dataset.game;
  const cover = card.querySelector(".game-cover");

  if (cover) {
    cover.style.backgroundImage = `url(./images/covers/${gameID}.jpeg)`;
  }
});