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

if (backButton) {
  backButton.addEventListener("click", toggleGameView);
}

// displayed game covers / home page 
gameCard.forEach((card, index) => {
  const game = games.find((game) => game.id === card.dataset.game)
    || games[index];

  const cover = card.querySelector(".game-cover");

  if (game && cover) {
    card.dataset.game = game.id;
    cover.style.backgroundImage = `url(./images/covers/${game.id}.jpeg)`;
  }
});