function displayHighScores(game) {
    const highscoreList = document.getElementById("highscore-sorter");
    const sortedScores = [...game.highscores].sort((a, b) => b.score - a.score);
    highscoreList.innerHTML = "";

    sortedScores.forEach((scoreEntry, index) => {
        const listItem = document.createElement("li");
        const rank = document.createElement("span");
        rank.textContent = (`${index + 1}.`);
        const name = document.createElement("span");
        name.textContent = scoreEntry.player;
        const score = document.createElement("span");
        score.textContent = (`score: ${player.score}`);
        listItem.append(rank, name, score);
        highscoreList.appendChild(listItem);
    }
)}


