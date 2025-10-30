let playGame = confirm("Shall we play a game of rock, paper, or scissors??");
if (playGame) {
  // play a game
  let playerChoice = prompt("Please enter rock, paper or scissors? ");
  if (playerChoice) {
    let playerOne = playerChoice.trim().toLowerCase();
    if (
      playerOne === "rock" ||
      playerOne === "paper" ||
      playerOne === "scissors"
    ) {
      let computerChoice = Math.floor(Math.random() * 3 + 1);
      let computer =
        computerChoice === 1
          ? "rock"
          : computerChoice === 2
          ? "paper"
          : "scissors";
      let result =
        playerOne === computer
          ? "Tie game!"
          : playerOne === "rock" && computer === "paper"
          ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins!`
          : playerOne === "paper" && computer === "scissors"
          ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins!`
          : playerOne === "scissors" && computer === "rock"
          ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins!`
          : `playerOne: ${playerOne}\nComputer: ${computer}\nPlayerOne Wins!`;
      alert(result);
    } else {
      alert(
        "you didn't enter rock, paper, scissors so please enter those next time"
      );
    }
  } else {
    alert("I guess you changed your mind, maybe next time");
  }
} else {
  alert("Ok may be next time");
}
