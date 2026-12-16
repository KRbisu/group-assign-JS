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

const getRandomGames = (games, amount = 3) => {
  const randomGames = [];

  if (amount > games.length) amount = games.length;

  while (randomGames.length < amount) {
    const index = Math.floor(Math.random() * games.length);
    if (!randomGames.includes(games[index])) {
      randomGames.push(games[index]);
    }
  }

  return randomGames;
};

const randomGames = getRandomGames(games, 3);

gameCard.forEach((card, index) => {
  card.addEventListener("click", () => {
    toggleGameView();
    updateGamePageContent(randomGames[index].id);
  }); 
  console.log(randomGames[index].image);
  card.querySelector(".game-cover").style.backgroundImage = `url(images/covers/${randomGames[index].id}.jpeg)`;
});

backButton.addEventListener("click", toggleGameView);
