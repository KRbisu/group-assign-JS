gameCard.forEach((card) => {
  card.addEventListener("click", () => {
    toggleGameView();
    updateGamePageContent();
  });
});

backButton.addEventListener("click", (event) => {
  toggleGameView();
  for (const child of gameList.children) {
    child.classList.remove("red");
  }
});
