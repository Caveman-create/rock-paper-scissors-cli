import chalk from "chalk";
import { select } from "@inquirer/prompts";

export async function showMainMenu(gameState) {
  const action = await select({
    message: "Main Menu",
    choices: [
      { name: "Start Game", value: "start" },
      { name: "See Stats", value: "stats" },
      { name: "Reset Stats", value: "reset" },
      { name: "Quit", value: "quit" },
    ],
  });

  switch (action) {
    case "start":
      await startGame(gameState);
      break;

    case "stats":
      showStats(gameState);
      await pause();
      return showMainMenu(gameState);

    case "reset":
      resetGame(gameState);
      console.log(chalk.blue("Stats have been reset."));
      return showMainMenu(gameState);

    case "quit":
      console.log(chalk.green("Goodbye! 👋"));
      process.exit(0);
  }
}

export async function startGame(gameState) {
  const choices = ["rock", "paper", "scissors"];

  const userChoice = await select({
    message: "Choose your weapon",
    choices: choices.map((c) => ({ name: c, value: c })),
  });

  const computerChoice =
    choices[Math.floor(Math.random() * choices.length)];

  const result = determineWinner(userChoice, computerChoice);

  updateStats(result, gameState);

  console.log(chalk.blue(`Computer chose: ${computerChoice}`));

  if (result === "win") console.log(chalk.green("You win! 🎉"));
  else if (result === "lose") console.log(chalk.red("You lose! 😢"));
  else console.log(chalk.yellow("It's a tie! 🤝"));

  await pause();
  return showMainMenu(gameState);
}

function pause() {
  return select({
    message: "Continue",
    choices: [{ name: "Back to Menu", value: "back" }],
  });
}

export function determineWinner(user, computer) {
  const winMap = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
  };

  if (user === computer) return "tie";
  return winMap[user] === computer ? "win" : "lose";
}

export function updateStats(result, gameState) {
  if (result === "win") gameState.stats.wins++;
  else if (result === "lose") gameState.stats.losses++;
  else gameState.stats.ties++;
}

export function showStats(gameState) {
  console.log(chalk.blue("\n📊 Game Statistics"));
  console.log(chalk.green(`Wins: ${gameState.stats.wins}`));
  console.log(chalk.red(`Losses: ${gameState.stats.losses}`));
  console.log(chalk.yellow(`Ties: ${gameState.stats.ties}\n`));
}

export function resetGame(gameState) {
  gameState.stats = { wins: 0, losses: 0, ties: 0 };
}