function saveScore(name, score){
    let board = JSON.parse(localStorage.getItem("leaderboard")) || [];
  
    board.push({
      name: name,
      score: score
    });
  
    localStorage.setItem("leaderboard", JSON.stringify(board));
  }
  