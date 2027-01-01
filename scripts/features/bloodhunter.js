import { log } from "../utils/logger.js";

export function initBloodHunter() {
	CONFIG.DND5E.featureTypes.class.subtypes.bloodcurse = "Blood Curse";
	CONFIG.DND5E.featureTypes.class.subtypes.crimsonrite = "Crimson Rite";
	CONFIG.DND5E.featureTypes.class.subtypes.mutagen = "Mutagen";

	CONFIG.DND5E.classIdentifierNames = CONFIG.DND5E.classIdentifierNames || {};
	CONFIG.DND5E.classIdentifierNames["bloodhunter"] = "Blood Hunter";

	log("Registered Blood Hunter class indentifier and feature types");
}
