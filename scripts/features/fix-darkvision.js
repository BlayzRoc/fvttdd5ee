import { MODULE_ID, log } from "../utils/logger.js";

async function patchRacesDarkvision() {
  const pack = game.packs.get(`${MODULE_ID}.races`);
  if (!pack) return;
  
  await pack.getIndex({ fields: ["system.senses"] });
  let patchedCount = 0;

  for (const entry of pack.index) {
    const dv = Number(entry.system?.senses?.ranges?.darkvision);
    if (dv > 0) {
      entry.system.senses.darkvision = dv;
      patchedCount++;
    }
  }

  if (patchedCount > 0) {
    log(`Patched darkvision index for ${patchedCount} races`);
  }
}

export function initDarkvisionFix() {
  // Run immediately when called inside main.js's "ready" hook
  patchRacesDarkvision();
  
  // Re-apply whenever the compendium browser renders
  Hooks.on("renderCompendiumBrowser", patchRacesDarkvision);
}
