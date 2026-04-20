#!/usr/bin/env node

import { program } from "commander";
import gameState from "../src/lib/state.js";
import { showMainMenu } from "../src/lib/gameLogic.js";

program
  .name("rockpaperscissors")
  .description("CLI Rock Paper Scissors Game")
  .version("1.0.0");

async function run() {
  await showMainMenu(gameState);
}

run();

program.parse(process.argv);