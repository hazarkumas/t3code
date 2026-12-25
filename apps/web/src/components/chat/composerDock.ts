import { createContext } from "react";

export type ComposerDock = "top" | "bottom";

/** Where an open thread keeps its composer. "bottom" restores the upstream layout. */
export const COMPOSER_DOCK = "top" as ComposerDock;

/** True inside a suggestion menu that opens below the composer, so its card stands alone. */
export const ComposerMenuBelowContext = createContext(false);

export function isDockedOnTop(element: Element): boolean {
  return element.closest('[data-composer-dock="top"]') !== null;
}
