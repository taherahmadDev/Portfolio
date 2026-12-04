import { track } from "@vercel/analytics";
import { sendGAEvent, sendGTMEvent } from "@next/third-parties/google";
import { site } from "@/data/site";

type EventParams = Record<string, string | number | boolean>;

export function trackPortfolioEvent(eventName: string, params?: EventParams): void {
  try {
    track(eventName, params);
    if (site.gaId) {
      sendGAEvent("event", eventName, params ?? {});
    }
    if (site.gtmId) {
      sendGTMEvent({ event: eventName, ...(params ?? {}) });
    }
  } catch {
    // Analytics blockers should never affect UI interactions.
  }
}
