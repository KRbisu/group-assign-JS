gameCard.forEach((card) => {
  card.addEventListener("click", () => {
    toggleGameView();
    updateGamePageContent();
  });
});

backButton.addEventListener("click", toggleGameView);
