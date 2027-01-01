import { log } from "../utils/logger.js";

export function initFirearms() {
  CONFIG.DND5E.weaponProficiencies.firearm = "Firearms";
  CONFIG.DND5E.weaponProficienciesMap.firearmR = "firearm";
  CONFIG.DND5E.weaponTypes.firearmR = "Firearm";

  if (CONFIG.DND5E.weaponTypeMap) {
	  CONFIG.DND5E.weaponTypeMap.firearmR = "ranged";
  }

  CONFIG.DND5E.weaponIds.pistol = "Compendium.dnd5e-extras.items.Item.RGsngAABylrH2OG8";
  CONFIG.DND5E.weaponIds.musket = "Compendium.dnd5e-extras.items.Item.WswCqhPGspPrq7Pu";

  log("Registered Firearm weapon types & proficiencies");
}
