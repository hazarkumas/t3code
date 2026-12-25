import { CHAT_LIST_ANCHOR_OFFSET, type ChatListAnchoredEndSpace } from "@t3tools/shared/chatList";
import { useLayoutEffect, useState } from "react";

import type { MessagesTimelineRow } from "./MessagesTimeline.logic";
import { lastUserMessageRowIndex } from "./useTimelinePositionRestore";

/**
 * Keeps enough room after the newest exchange for its user message to reach the
 * top of the timeline, however short the reply is.
 */
export function resolveParkedExchange(
  rows: ReadonlyArray<MessagesTimelineRow>,
): ChatListAnchoredEndSpace | undefined {
  const anchorIndex = lastUserMessageRowIndex(rows);
  return anchorIndex < 0 ? undefined : { anchorIndex, anchorOffset: CHAT_LIST_ANCHOR_OFFSET };
}

/**
 * Names the newest exchange one frame after its rows mount. LegendList skips the end space
 * when a new row measures exactly its estimated height, as a second one-line message does,
 * so the list takes this as its data version and measures again.
 */
export function useMeasuredExchange(rowId: string | null): string | null {
  const [measuredRowId, setMeasuredRowId] = useState(rowId);
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- waits for the list to measure a new exchange in the DOM
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => setMeasuredRowId(rowId));
    return () => cancelAnimationFrame(frame);
  }, [rowId]);
  return measuredRowId;
}
