import { log, logEnd } from "./utils/logger.js";
import { initBloodHunter } from "./features/bloodhunter.js";
import { initFirearms } from "./features/firearms.js";
import { initDarkvisionFix } from "./features/fix-darkvision.js";


// This code runs once the Foundry VTT software begins its initialization workflow.
Hooks.once("init", () => {
  log("Initializing Custom Rules", { group: true });

  initBloodHunter();
  initFirearms();

  logEnd();
});


// This code runs once core initialization is ready and game data is available.
Hooks.once("ready", () => {
  log("Ready");

  initDarkvisionFix();
});
