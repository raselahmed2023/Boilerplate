// Signs tokens with a private key that is replaced regularly. Other programs check them with a public list.
import { createPublicKey, generateKeyPairSync, randomUUID, type JsonWebKey } from "node:crypto";

import jwt from "jsonwebtoken";

const ISSUER = "clinic-api";
const ALGORITHM = "ES256";

const createKey = () => ({ id: randomUUID(), ...generateKeyPairSync("ec", { namedCurve: "P-256" }) });

export interface PublicKeys {
  keys: (JsonWebKey & { kid: string })[];
}

export function createSigningKeys() {
  // The next key is public before it signs anything, and the last one stays until its tokens have expired.
  let next = createKey();
  let current = createKey();
  let previous: typeof current | undefined;

  return {
    // Run this once a month, for example. Tokens and copies of the list must be younger than that.
    rotate() {
      [previous, current, next] = [current, next, createKey()];
    },
    sign: (userId: string) =>
      jwt.sign({}, current.privateKey, {
        algorithm: ALGORITHM,
        keyid: current.id,
        subject: userId,
        issuer: ISSUER,
        expiresIn: "15m",
      }),
    // Answer GET /.well-known/jwks.json with this. It holds no private key.
    publicKeys: (): PublicKeys => ({
      keys: [next, current, previous]
        .filter((key) => key !== undefined)
        .map(({ id, publicKey }) => ({ ...publicKey.export({ format: "jwk" }), kid: id, alg: ALGORITHM, use: "sig" })),
    }),
  };
}

// Another program needs only the public list. It can check tokens, but not make any.
export function readToken(token: string, { keys }: PublicKeys): string | null {
  // Says only which key to try. Nothing in the token is trusted yet.
  const kid = jwt.decode(token, { complete: true })?.header.kid;
  const key = keys.find((each) => each.kid === kid);
  if (!key) return null;
  try {
    const publicKey = createPublicKey({ key, format: "jwk" });
    const payload = jwt.verify(token, publicKey, { algorithms: [ALGORITHM], issuer: ISSUER });
    return typeof payload === "string" ? null : (payload.sub ?? null);
  } catch {
    return null; // Expired, changed or signed by someone else
  }
}
