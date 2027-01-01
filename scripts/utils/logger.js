export const MODULE_ID = "dnd5e-extras";
export const MODULE_TITLE = "D&D 5E Extras";

const ACCENT_COLOR = "#3a6ea5"; // Blue badge color

export function log(message, { group = false } = {}) {
  const prefix = `%c${MODULE_TITLE} %c|`;
  const badgeStyle = `color: ${ACCENT_COLOR}; font-weight: bold;`;
  const pipeStyle = "color: #3a6ea5;"; // #7a7971 is grey
  
  if (group) {
    console.groupCollapsed(`${prefix} %c${message}`, badgeStyle, pipeStyle, "color: inherit; font-weight: bold;");
  } else {
    console.log(`${prefix} %c${message}`, badgeStyle, pipeStyle, "color: inherit;");
  }
}

export function logEnd() {
  console.groupEnd();
}
