gameCard.forEach((card, index) => {
  card.addEventListener("click", () => {
    toggleGameView();
    updateGamePageContent(randomGames[index].id);
  });
  card.querySelector(".game-cover").style.backgroundImage =
    `url(images/covers/${randomGames[index].id}.jpeg)`;
});

backButton.addEventListener("click", toggleGameView);
