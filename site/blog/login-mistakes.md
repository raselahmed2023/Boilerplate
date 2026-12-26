# Five mistakes that make a login unsafe
<!-- date: 2026-12-26; tutorials: express-auth, express, postgresql -->

Five common mistakes in logins, what an attacker does with each one, and the code that fixes it, from a small clinic's API that you can run.

A login can look finished and still be unsafe: the right password works, the wrong one doesn't, and every test is green. The mistakes below are invisible in a normal test. The code comes from the project [Express API with login](../../15-express-auth-api/README.md), where patients of a clinic book appointments. You can start it on your computer without installing a database.

## Passwords that a thief can read or guess

The worst mistake is a column `password` with the real password in it. One stolen backup, and the thief has the password of every patient. Many people use the same password for their email too.

So you store a **hash**: the result of a calculation that can't be turned back. At the login, you calculate again and compare. But the kind of hash matters. SHA-256 is made to be fast, and that helps the attacker, who tries one word after the other.

This is what a laptop with an Intel Core i5-1135G7 and Node.js 24 managed in several runs, depending on what else it had to do:

| Hash | Guesses in one second |
|---|---|
| SHA-256 | 230,000 to 640,000 |
| bcrypt with cost 12 | 2 to 4 |

A list of a million common passwords takes a few seconds with SHA-256, and 3 to 6 days with bcrypt. Your numbers will differ, and attackers use graphics cards, which are far faster. The distance between the two stays large.

```ts src/features/auth/passwords.ts
hash: (password) => bcrypt.hash(password, cost),
```

bcrypt also adds a random **salt**, so two people with the same password get different hashes. For a new product, [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) recommends Argon2id first and keeps bcrypt for older systems. Read more in [Storing Passwords](../../15-express-auth-api/CONCEPTS.md#storing-passwords).

## Tokens that live forever

After the login, the client gets a token and shows it with every request. If that token has no end, a copy from a lost phone or a hacked browser works for years. A new password doesn't help either, because nobody asks for it.

The clinic's API uses two tokens. The **access token** goes with every request and ends after 15 minutes. The **refresh token** lives for 7 days, can only fetch a new access token, and works once.

```ts src/features/auth/tokens.ts
export const ACCESS_TOKEN_SECONDS = 15 * 60;
```

There is one more trap. A signed token (JWT) is valid until its end, even after a logout. So the API keeps a row for each login in a table `sessions` and looks at it with every request. Logging out, blocking an account and changing the password then work at once. More about this: [Refresh Token Rotation](../../15-express-auth-api/CONCEPTS.md#refresh-token-rotation) and [Logging Out and Blocking](../../15-express-auth-api/CONCEPTS.md#logging-out-and-blocking).

## Answers that tell strangers who has an account

"We don't know this address" is friendly, but it also answers a question that no stranger should ask: is this person a patient here? The fix looks easy. Give one message for both mistakes:

```ts src/features/auth/auth.service.ts
throw unauthorized("The email address or the password is wrong.");
```

That isn't enough, because the time gives the secret away too. If the code compares a password only when the account exists, an unknown address gets its answer much sooner. Measured on the same laptop, with a wrong password each time:

| Version | Known address | Unknown address |
|---|---|---|
| Stops early if there is no account | 465 ms | 18 ms |
| Always compares a hash | 439 ms | 443 ms |

Here is the second version. `nobody` is the hash of a password that nobody has:

```ts src/features/auth/passwords.ts
matches: async (password, hash) => {
  const matches = await bcrypt.compare(password, hash ?? (await nobody));
  return matches && hash !== undefined;
},
```

Check the pages "Register" and "Forgot password" for the same leak. The lesson [Who Has an Account?](../../15-express-auth-api/CONCEPTS.md#who-has-an-account) shows a registration that reveals nothing.

## Checking who you are, but not what you may do

**Authentication** asks: who are you? **Authorization** asks: may you do this? Many APIs do the first check and forget the second one. A patient opens `/appointments/7`, changes the 7 to an 8, and reads the illness of a stranger. OWASP puts this mistake in [first place](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization) on its list of risks for APIs.

A role doesn't help here, because both people are patients. The code has to ask whose appointment it is:

```ts src/features/appointments/appointments.service.ts
const appointment = await appointments.find(db, id);
if (!appointment || (!isStaff(user) && appointment.patientId !== user.id)) throw notFound("This appointment");
return appointment;
```

The stranger gets `404` and not `403`, so even the fact that the appointment exists stays private. Another rule belongs here: take the person from the login, never from the request. If the client can send a `patientId`, it can send somebody else's. See [Whose Data Is It?](../../15-express-auth-api/CONCEPTS.md#whose-data-is-it).

## Try to break your own login

You need no special tools for a first check, only two test accounts, A and B:

1. Look into the table of users. Can you read a password? Do two equal passwords have the same hash?
2. Log in as A, copy the token, log out, and send a request with the copy. You should get `401`.
3. Log in as A and ask for something that belongs to B. You should get `404` or `403`.
4. Try a wrong password with a known and with an unknown address. Compare the message, the status code and the time.
5. Send 30 wrong passwords in a row. If nobody stops you, add a [rate limit](../../15-express-auth-api/CONCEPTS.md#rate-limits-and-security-headers).

Then turn each check into a test, so that the mistake can't come back when somebody changes the code. [Testing Logins](../../15-express-auth-api/CONCEPTS.md#testing-logins) shows how.
