const gamePage = document.querySelector(".game-page");
const gameCard = document.querySelectorAll(".game-card");
const popular = document.querySelectorAll(".popular");
const retro = document.querySelectorAll(".retro");
const backButton = document.querySelector(".back-button");
const gameList = document.querySelector(".game-list");

const toggleVisibility = (element) => {
  element.classList.contains("hidden")
    ? element.classList.remove("hidden")
    : element.classList.add("hidden");
};

const toggleGameView = () => {
  toggleVisibility(gamePage);
  popular.forEach(toggleVisibility);
  retro.forEach(toggleVisibility);
};

function sortHighScores(games) {
  const sortedScores = [...games.highscores].sort((a, b) => b.score - a.score);
  return sortedScores;
}

const getObject = (array, type, value) => {
  return array.find((item) => item[type] === value);
};

const getCurrentPage = () => {
  if (document.URL.includes("index.html")) return "home";
  if (document.URL.includes("platformers.html")) return "platformers";
  if (document.URL.includes("shooters.html")) return "shooters";
  if (document.URL.includes("puzzle.html")) return "puzzle";
  if (document.URL.includes("about.html")) return "about";
  return "unknown";
};

const getCurrentGames = () => {
  const currentGames = [];
  let genre;

  switch (getCurrentPage()) {
    case "home":
      games.forEach((element) => {
        currentGames.push(element);
      });
      break;
    case "platformers":
      genre = "platformer";
      break;
    case "shooters":
      genre = "shooter";
      break;
    case "puzzle":
      genre = "puzzle";
      break;
    case "about":
      team.forEach((element) => {
        currentGames.push(element);
      });
      break;
  }

  if (genre) {
    games
      .filter((game) => game.genre === genre)
      .forEach((element) => {
        currentGames.push(element);
      });
  }

  return currentGames;
};

const removeChildren = (parent, remaining = 0) => {
  while (parent.children.length > remaining) {
    parent.removeChild(parent.lastChild);
  }
};

const updateSideBar = () => {
  const title = document.querySelector(".sidebar-title");
  const list = document.querySelector(".game-list");
  const currentGames = getCurrentGames();

  removeChildren(list);

  switch (getCurrentPage()) {
    case "home":
      title.textContent = "All games";
      break;
    case "platformers":
      title.textContent = "Platformers";
      break;
    case "shooters":
      title.textContent = "Shooters";
      break;
    case "puzzle":
      title.textContent = "Puzzle Games";
      break;
    case "about":
      title.textContent = "Team Members";
      break;
  }

  currentGames.forEach((game) => {
    const listItem = document.createElement("li");
    listItem.classList.add("game-item");
    listItem.textContent =
      getCurrentPage() === "about" ? game.name : game.title;
    list.appendChild(listItem);
  });
};

const getRandomGames = (amount = 3) => {
  const randomGames = [];
  currentGames = getCurrentGames();
  if (amount > currentGames.length) amount = currentGames.length;

  while (randomGames.length < amount) {
    const index = Math.floor(Math.random() * currentGames.length);
    if (!randomGames.includes(currentGames[index])) {
      randomGames.push(currentGames[index]);
    }
  }

  return randomGames;
};

const randomGames = getRandomGames(3);

const imagePrefix = window.location.pathname.includes("/html/") ? "../" : "";
const gamePreview = (type = "sidebar", game, preview) => {
  if (type === "sidebar") {
    preview.style.left = "150%";
    preview.style.top = "0";
    preview.style.maxWidth = "180px";
  }

  preview.textContent = game.title;

  const image = document.createElement("img");
  image.classList.add("preview-image");
  image.src = `${imagePrefix}images/covers/${game.id}.jpeg`;
  image.alt = game.title;

  const genre = document.createElement("span");
  genre.classList.add("preview-genre");
  genre.textContent = game.genre;

  const players = document.createElement("p");
  players.textContent = `Max players: ${game.maxPlayers}`;

  const multiplayer = document.createElement("p");
  multiplayer.textContent = game.isMultiplayer
    ? "Multiplayer"
    : "Single-player";

  const year = document.createElement("p");
  year.textContent = `Released: ${game.year}`;

  const platforms = document.createElement("p");
  platforms.textContent = game.platforms.join(", ");

  preview.append(image, genre, players, multiplayer, year, platforms);
};

const gameCards = gameCard.forEach((card, index) => {
  card.addEventListener("click", () => {
    toggleGameView();
    updateGamePageContent(randomGames[index].id);

    for (const child of gameList.children) {
      removeChildren(child);
      child.classList.remove("red");

      if (child.textContent === randomGames[index].title) {
        child.classList.add("red");
      }
    }
  });
  card.querySelector(".game-cover").style.backgroundImage =
    `url(${imagePrefix}images/covers/${randomGames[index].id}.jpeg)`;

  gamePreview(
    "card",
    randomGames[index],
    card.querySelector(".game-card-details"),
  );
});

const updateGamePageContent = (gameID = "tetris") => {
  const game = getObject(games, "id", gameID);
  const media = document.querySelector("#game-page-media");
  const highscores = document.querySelector("#highscore-list");
  const sortedScores = sortHighScores(game);
  const prefix = getCurrentPage() === "home" ? "." : "..";

  document.querySelector("#game-page-title").textContent = game.title;
  document.querySelector("#game-page-desc").textContent = game.description;
  document.querySelector("#game-page-genre").textContent = game.genre;
  document.querySelector("#game-page-year").textContent = game.year;

  document.querySelector("#game-page-sequels").textContent = game.sequel
    ? game.sequel
    : "none";

  document.querySelector("#game-page-platforms").textContent =
    game.platforms.join(", ");

  document.querySelector("#game-page-multiplayer").textContent =
    game.isMultiplayer ? "yes" : "no";

  media.children[0].style.backgroundImage = `url(${prefix}/images/gameplay/${gameID}-1.jpeg)`;
  media.children[1].style.backgroundImage = `url(${prefix}/images/gameplay/${gameID}-2.jpeg)`;

  removeChildren(highscores);

  if (sortedScores.length <= 0) {
    const text = document.createElement("span");

    text.textContent = "no highscores yet";
    text.classList.add("highscore-item");
    highscores.appendChild(text);
  } else {
    sortedScores.forEach((highscore) => {
      const entry = document.createElement("li");
      const player = document.createElement("span");
      const score = document.createElement("span");

      entry.classList.add("highscore-item");
      player.classList.add("highscore-name");
      score.classList.add("highscore-score");

      player.textContent = highscore.player;
      score.textContent = highscore.score;

      highscores.appendChild(entry);
      entry.appendChild(player);
      entry.appendChild(score);
    });
  }
};

const updateTeamPageContent = (member = "random") => {
  let memberObject;

  if (member === "random") {
    memberObject = team[Math.floor(Math.random() * team.length)];
    for (const child of gameList.children) {
      if (child.textContent === memberObject.name) child.classList.add("red");
    }
  } else {
    memberObject = team.filter((entry) => entry.name === member)[0];
  }

  document.querySelector(".team-name").textContent = memberObject.name;
  document.querySelector(".team-interests-text").textContent =
    memberObject.interests.join(", ");
  document.querySelector(".team-description-text").textContent =
    memberObject.profile;
  document.querySelector(".team-github-name").textContent =
    memberObject.githubHandle;
  document.querySelector(".team-image").src = memberObject.image;

  const contributions = document.querySelector(".team-contributions");
  removeChildren(contributions, 1);
  memberObject.contributions.forEach((contribution, index) => {
    section = document.createElement("p");
    section.classList.add("team-contributions-text");
    section.textContent = "- " + memberObject.contributions[index];
    contributions.appendChild(section);
  });
};

const onSideBarClick = (name) => {
  let pageName;

  if (getCurrentPage() != "about") {
    pageName = getObject(games, "title", name).id;
    updateGamePageContent(pageName);
    if (gamePage.classList.contains("hidden")) toggleGameView();
  } else {
    pageName = getObject(team, "name", name).name;
    updateTeamPageContent(pageName);
  }
};

gameList.addEventListener("click", (event) => {
  if (event.target.classList.contains("game-item")) {
    if (event.target.classList.contains("red")) {
      if (getCurrentPage() != "about") {
        event.target.classList.remove("red");
        toggleGameView();
      }
    } else {
      for (const child of gameList.children) {
        child.classList.remove("red");
      }
      event.target.classList.toggle("red");
      removeChildren(event.target);
      onSideBarClick(event.target.textContent);
    }
  }
});

gameList.addEventListener("mouseover", (event) => {
  if (getCurrentPage() != "about") {
    if (event.target.classList.contains("game-item")) {
      const game = getObject(games, "title", event.target.textContent);
      const preview = document.createElement("div");
      preview.classList.add("game-card-details");
      event.target.appendChild(preview);

      gamePreview("sidebar", game, event.target.children[0]);
    }
  }
});

gameList.addEventListener("mouseout", (event) => {
  if (event.target.classList.contains("game-item")) {
    removeChildren(event.target, 0);
  }
});

function handleBackClick(event) {
  toggleGameView();
  for (const child of gameList.children) {
    child.classList.remove("red");
  }
}

backButton.addEventListener("click", handleBackClick);

getCurrentGames();
updateSideBar();

if (getCurrentPage() === "about") updateTeamPageContent();
