// Stores passwords so that nobody can read them, not even someone who steals the database.
import bcrypt from "bcrypt";

export interface Passwords {
  hash(password: string): Promise<string>;
  matches(password: string, hash: string | undefined): Promise<boolean>;
}

// Each step up doubles the work. 12 takes about a quarter of a second, for you and for an attacker.
export function createPasswords(cost = 12): Passwords {
  // Nobody has this password. It is compared when there is no user.
  const nobody = bcrypt.hash("no user has this password", cost);

  return {
    hash: (password) => bcrypt.hash(password, cost),
    // Always does the same work, so the time doesn't show whether an email address exists.
    matches: async (password, hash) => {
      const matches = await bcrypt.compare(password, hash ?? (await nobody));
      return matches && hash !== undefined;
    },
  };
}
