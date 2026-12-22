// Long random texts for logins and invitations. The database keeps only their hash.
import { createHash, randomBytes } from "node:crypto";

export const createSecret = () => randomBytes(32).toString("base64url");
export const hashSecret = (secret: string) => createHash("sha256").update(secret).digest("hex");
