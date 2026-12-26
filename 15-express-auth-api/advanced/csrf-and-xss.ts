// Two different attacks, two different protections: a header against CSRF, and escaping with a CSP against XSS.
import { randomBytes } from "node:crypto";

import type { RequestHandler } from "express";

import { forbidden } from "../src/shared/app-error.ts";

const READING = ["GET", "HEAD", "OPTIONS"];

// Stands in front of every route that trusts a cookie.
export const ownWebsiteOnly: RequestHandler = (req, res, next) => {
  // A form on another website can't add this header, and a script there needs the permission of CORS first.
  if (!READING.includes(req.method) && req.get("X-Clinic-Website") !== "1") {
    throw forbidden("This request did not come from our website.");
  }
  next();
};

// Allows only scripts that carry this secret word. It is new for every answer, so nobody can write it in advance.
export const onlyOurScripts: RequestHandler = (req, res, next) => {
  const nonce = randomBytes(16).toString("base64");
  res.locals["nonce"] = nonce;
  res.set("Content-Security-Policy", `default-src 'self'; script-src 'nonce-${nonce}'; object-src 'none'; base-uri 'none'`);
  next();
};

// Turns signs that mean something in HTML into harmless text.
const SIGNS: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (sign) => SIGNS[sign]!);

export const reasonPage = (reason: string, nonce: string) => `<!doctype html>
<title>Appointment</title>
<p>${escapeHtml(reason)}</p>
<script nonce="${nonce}" src="/appointment.js"></script>
`;
