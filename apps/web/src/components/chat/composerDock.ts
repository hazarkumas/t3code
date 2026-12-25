import { createContext } from "react";

/** True inside a suggestion menu that opens below the composer, so its card stands alone. */
export const ComposerMenuBelowContext = createContext(false);

export function isDockedOnTop(element: Element): boolean {
  return element.closest('[data-composer-dock="top"]') !== null;
}
