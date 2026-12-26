// Limits how many requests one workspace can send, so that a busy company doesn't slow down the others.
import type { RequestHandler } from "express";

import { currentMembership } from "../src/features/workspaces/guard.ts";
import { AppError } from "../src/shared/app-error.ts";

// Put it behind "enterWorkspace". The numbers are kept in the memory of this server.
export function fairUse({ limit = 300, seconds = 60 } = {}): RequestHandler {
  const windows = new Map<string, { used: number; endsAt: number }>();

  return (req, res, next) => {
    const { workspaceId } = currentMembership(res);
    const now = Date.now();
    let window = windows.get(workspaceId);
    if (!window || window.endsAt <= now) {
      window = { used: 0, endsAt: now + seconds * 1000 };
      windows.set(workspaceId, window);
    }

    window.used += 1;
    if (window.used > limit) {
      res.set("Retry-After", String(Math.ceil((window.endsAt - now) / 1000)));
      throw new AppError(429, "too_many_requests", "This workspace has sent too many requests. Please wait a moment.");
    }
    next();
  };
}
