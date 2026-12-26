# Express API with login: concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Almost every product has accounts, and mistakes there are expensive. These concepts come from the API of a small clinic, where patients book appointments and nobody may see the illness of a stranger.

<!-- contents -->
**Beginner:** [Folders and Layers](#folders-and-layers) · [Checking Requests with Zod](#checking-requests-with-zod) · [One Shape for Every Answer](#one-shape-for-every-answer) · [Authentication vs Authorization](#authentication-vs-authorization) · [Storing Passwords](#storing-passwords) · [Registration and Login](#registration-and-login) · [API Documentation](#api-documentation)

**Intermediate:** [JSON Web Tokens (JWT)](#json-web-tokens-jwt) · [Where to Keep Tokens](#where-to-keep-tokens) · [Protected Routes](#protected-routes) · [Roles](#roles) · [Whose Data Is It?](#whose-data-is-it) · [Refresh Token Rotation](#refresh-token-rotation) · [Logging Out and Blocking](#logging-out-and-blocking) · [A Forgotten Password](#a-forgotten-password) · [Rate Limits and Security Headers](#rate-limits-and-security-headers) · [SOLID and Dependency Injection](#solid-and-dependency-injection) · [Two Requests at Once](#two-requests-at-once) · [Logs, Health and a Clean Stop](#logs-health-and-a-clean-stop) · [Testing Logins](#testing-logins)

**Advanced:** [Login with Another Service (OAuth)](#login-with-another-service-oauth) · [Two-Factor Codes](#two-factor-codes) · [CSRF and XSS](#csrf-and-xss) · [Changing the Signing Key](#changing-the-signing-key) · [Who Has an Account?](#who-has-an-account)
<!-- /contents -->

## Folders and Layers
<!-- id: feature-folders; level: beginner -->

The code is sorted by **feature**: everything about appointments is in `features/appointments`. When a rule changes, you open one folder and not five.

Inside a feature, a request passes through these layers:

| Layer | Its only job |
|---|---|
| **Routes** | Connects an address to the code that answers it |
| **Controller** | Reads the request and sends the answer |
| **Service** | Knows the rules, and nothing about the web or SQL |
| **Repository** | Holds all the SQL |

A small feature needs fewer layers. Doctors have no rules of their own, so there is no service for them.

<!-- example -->
### Real-world example: creating an account

```ts src/features/auth/auth.controller.ts
    async register(req: Request, res: Response) {
      const user = await auth.register(parse(schemas.registerBody, req.body));
      res.status(201).json({ data: user });
    },
```

The controller checks the values, calls the service and answers. What happens to the password is decided in the service.

<!-- mistake -->
### Common mistake: rules inside a route

If "patients may only cancel" stands in a route, the next route that changes an appointment can forget it. In the service, every route gets the same rule.

## Checking Requests with Zod
<!-- id: zod-validation; level: beginner -->

TypeScript checks your code before it runs. It can't check what a stranger sends to the API later. **Zod** can: you describe the values once, and it checks them while the program runs. TypeScript also reads the types from the same description.

The first Express project does this [by hand](../06-node-express/CONCEPTS.md#input-validation). With Zod you write much less code.

<!-- example -->
### Real-world example: the values of a new account

```ts src/features/auth/auth.schemas.ts
export const registerBody = z.strictObject({
  name: z.string("Write a name.").trim().min(2, "Write at least 2 letters.").max(80, "Write at most 80 letters."),
  email,
  password: newPassword,
});
```

`trim` removes spaces at the ends, so the code behind it receives a tidy value.

<!-- mistake -->
### Common mistake: accepting fields you don't know

Someone sends `"role": "admin"` with the registration. If you save the whole body, you have a new admin. `strictObject` refuses every field that isn't in the list.

## One Shape for Every Answer
<!-- id: one-answer-shape; level: beginner -->

A website is easier to write when every answer looks the same. Here, a good answer has `data`, and lists also have `meta` with the page and the total. A problem has `error`:

```json
{
  "error": {
    "code": "validation_failed",
    "message": "Some values are not valid.",
    "details": [{ "field": "password", "message": "Use at least 12 characters." }],
    "requestId": "433a8b4f-75bc-41a0-a91f-7b587ff1f04f"
  }
}
```

`code` is for programs and never changes. `message` is for people. `requestId` leads you to the right line in the log.

<!-- example -->
### Real-world example: one place for every error

```ts src/shared/middlewares.ts
  const { status, code, message, details } = known;
  if (status === 401) res.set("WWW-Authenticate", "Bearer");
  res.status(status).json({ error: { code, message, details, requestId: res.locals["requestId"] } });
```

The rest of the code only throws an `AppError`, for example `notFound("This doctor")`. Express 5 also catches errors from `async` functions, so you need no wrapper.

<!-- mistake -->
### Common mistake: showing the real error

A message such as `relation "users" does not exist` tells an attacker about your database. Write the details to the log, and answer "Something went wrong".

## Authentication vs Authorization
<!-- id: authentication-vs-authorization; level: beginner -->

The two words look alike, but they ask different questions:

| Word | Question | If the answer is no |
|---|---|---|
| **Authentication** | Who are you? | `401`: log in first |
| **Authorization** | May you do this? | `403`: we know you, but you may not |

The first question always comes before the second.

<!-- example -->
### Real-world example: changing the list of doctors

```ts src/features/doctors/doctors.routes.ts
  // From here on, only for admins.
  router.use(loginOnly, requireRole("admin"));
```

Everybody can read the list, because those routes stand above this line. Without a login, adding a doctor gives `401`. A patient who is logged in gets `403`.

<!-- mistake -->
### Common mistake: hiding the button and nothing more

A website can hide "Add a doctor" from patients. Anybody can still send the request with another tool. The API has to check every time.

## Storing Passwords
<!-- id: password-hashing; level: beginner -->

Never store a password itself. Store a **hash**: the result of a calculation that can't be turned back. At login, you do the same calculation again and compare.

An ordinary hash such as SHA-256 is too fast: an attacker with a stolen database could try billions of passwords per second. **bcrypt** is slow on purpose, and it adds a random **salt**, so two people with the same password get different hashes.

For a new product, also look at **Argon2id**, which [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) recommends first. bcrypt is older and still very common.

<!-- example -->
### Real-world example: saving a password

```ts src/features/auth/passwords.ts
// Each step up doubles the work. 12 takes about a quarter of a second, for you and for an attacker.
export function createPasswords(cost = 12): Passwords {
```

The rest of the program only calls `hash` and `matches`. If you change to Argon2id one day, you change this file.

<!-- mistake -->
### Common mistake: very long passwords with bcrypt

bcrypt reads only the first 72 bytes and ignores the rest without a warning. A Bangla letter or vowel sign takes 3 bytes, so only 24 of them fit. `auth.schemas.ts` counts the bytes and refuses a longer password.

## Registration and Login
<!-- id: register-and-login; level: beginner -->

**Registration** saves a new person with the hash of the password. **Login** compares the password with that hash, and then gives out tokens that stand for the person.

A good login gives the same answer to a wrong password and to an unknown address. Otherwise anybody could find out who is a patient of the clinic.

<!-- example -->
### Real-world example: one answer for both mistakes

```ts src/features/auth/auth.service.ts
      const found = await users.findForLogin(db, { email });
      const isRight = await passwords.matches(password, found?.passwordHash);

      // One answer for both mistakes. Otherwise anybody could find out who has an account.
      if (!found || !isRight || found.user.status === "deleted") {
        throw unauthorized("The email address or the password is wrong.");
      }
```

`matches` runs even if there is no such person. Otherwise the answer for an unknown address would come much faster, and the time would give it away.

<!-- mistake -->
### Common mistake: forgetting the registration page

This API still says "There is already an account with this email address" when someone registers. That is friendly, but it tells a stranger the same secret. If that matters for your product, always answer "Check your mail", and write the rest in the mail.

## API Documentation
<!-- id: api-documentation; level: beginner -->

**OpenAPI** is a standard way to describe an API: its addresses, values and answers. **Swagger UI** turns the description into a page where you can try every request. Open `/docs` while the server is running.

Tools such as Postman and Bruno can import the same description from `/api/openapi.json`.

<!-- example -->
### Real-world example: one line for each route

```ts src/openapi.ts
  "POST /doctors": op("Add a doctor", "admin", 201, { body: doctorBody }),
```

`doctorBody` is the Zod schema that also checks the request. If you change a rule, the documentation changes with it.

<!-- mistake -->
### Common mistake: writing the documentation by hand

It's right on the first day and wrong after the third change. Make it from the code. Here, a test also fails if somebody adds a route without describing it.

## JSON Web Tokens (JWT)
<!-- id: jwt; level: intermediate -->

After the login, the client has to show who it is with every request. A **JWT** is a small signed note for that. It has three parts with dots between them: a header, the content and the signature.

The content of an access token from this API:

```json
{
  "sub": "e203ad99-c65a-4f77-8360-5868150f36a1",
  "sid": "bf22d2f4-bc3d-4e8d-8d40-d6d87b8c567f",
  "iss": "clinic-api",
  "iat": 1797925829,
  "exp": 1797926729
}
```

`sub` is the user, `sid` is the session, `iss` says who made it, and `exp` is the moment it ends. The signature is made with `JWT_SECRET`. If anybody changes one letter of the content, the signature no longer fits.

<!-- example -->
### Real-world example: reading a token

```ts src/features/auth/tokens.ts
        // Naming the algorithm matters: the token itself must not choose how it is checked.
        const payload = jwt.verify(token, secret, { algorithms: ["HS256"], issuer: ISSUER });
```

`verify` checks the signature, the issuer and the time. `jwt.decode` checks nothing, so never use it to decide who somebody is.

<!-- mistake -->
### Common mistake: secrets inside a token

A JWT is signed, not encrypted. Everybody who has it can read it. Put ids in it, but no passwords and no diagnosis.

## Where to Keep Tokens
<!-- id: cookies-and-headers; level: intermediate -->

After the login, the browser has two tokens, and each has its own place:

| Token | Access token | Refresh token |
|---|---|---|
| Lives for | 15 minutes | 7 days |
| Used for | Every request | Getting a new access token |
| Kept in | A variable of the website | A cookie that JavaScript can't read |
| Sent in | The header `Authorization: Bearer …` | The cookie, by the browser |

If a harmful script gets into the page (**XSS**), it can't read the cookie. If another website sends a request in the visitor's name (**CSRF**), the browser leaves the cookie out.

<!-- example -->
### Real-world example: the settings of the cookie

```ts src/features/auth/auth.controller.ts
  const cookie: CookieOptions = {
    httpOnly: true, // JavaScript on the page can't read it.
    secure: isProduction, // Only over HTTPS. On your own computer there is none.
    sameSite: "strict", // Other websites can't make the browser send it.
    path: "/api/auth", // Goes only to the routes that need it.
  };
```

With `strict`, the website and the API need the same main domain, such as `www.clinic.example` and `api.clinic.example`. On two different domains, the browser won't send the cookie.

<!-- mistake -->
### Common mistake: tokens in `localStorage`

Every script on the page can read `localStorage`, also one from a hacked package. A stolen refresh token would work for days on another computer.

## Protected Routes
<!-- id: protected-routes; level: intermediate -->

A **guard** is a middleware that stands in front of a route. It reads the token, finds the person and stops the request if there is none. The route behind it can be sure that somebody is logged in.

<!-- example -->
### Real-world example: who is asking?

```ts src/features/auth/guards.ts
    const [scheme, token] = (req.get("Authorization") ?? "").split(" ");
    if (scheme !== "Bearer" || !token) throw unauthorized();
    res.locals["login"] = await auth.identify(token);
    next();
```

`res.locals` belongs to this one request, so later code can ask `currentLogin(res)` for the person.

<!-- mistake -->
### Common mistake: protecting each route by hand

With twenty routes, one gets forgotten. Protect the whole router at the top, as `appointments.routes.ts` does with `router.use(loginOnly)`. Every route below that line is safe by default.

## Roles
<!-- id: roles; level: intermediate -->

With **role-based access control** (RBAC), you give rights to roles, and roles to people:

| Role | May do |
|---|---|
| `patient` | Book appointments, and see and cancel their own |
| `receptionist` | See all appointments, change their status, read the report |
| `admin` | All of this, and manage doctors and accounts |

<!-- example -->
### Real-world example: a guard for roles

```ts src/features/auth/guards.ts
export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (req, res, next) => {
    if (!roles.includes(currentLogin(res).user.role)) throw forbidden();
    next();
  };
```

`requireRole("receptionist", "admin")` creates a middleware for the report. The role comes from the database and not from the token, so a change works at once.

<!-- mistake -->
### Common mistake: letting people change their own role

A route such as "update my profile" must never accept `role`. Here only admins can change roles, and not even their own. Otherwise the last admin could lock everybody out.

## Whose Data Is It?
<!-- id: ownership; level: intermediate -->

Roles aren't enough. Two patients have the same role, but neither may read the other's appointment. So also ask: **does this belong to you?**

Forgetting this is one of the most common holes in APIs. Appointment 7 is mine, so I try 8. It's called **IDOR** (insecure direct object reference), or broken object level authorization.

<!-- example -->
### Real-world example: opening an appointment

```ts src/features/appointments/appointments.service.ts
  // Someone else's appointment is "not found" and not "forbidden": even that it exists is private.
  async function get(user: User, id: number): Promise<Appointment> {
    const appointment = await appointments.find(db, id);
    if (!appointment || (!isStaff(user) && appointment.patientId !== user.id)) throw notFound("This appointment");
    return appointment;
  }
```

`changeStatus` calls the same `get` first, so nobody can cancel a stranger's appointment either.

<!-- mistake -->
### Common mistake: trusting an id from the client

If the booking accepted a `patientId`, I could book in your name. Take the person from the login, never from the body or the address.

## Refresh Token Rotation
<!-- id: refresh-tokens; level: intermediate -->

An access token ends after 15 minutes, so a stolen one is soon worthless. But nobody wants to log in four times an hour. The **refresh token** gets a new access token without a password.

It is powerful, so it works **only once**. Each time, the client receives a new one. This is called **rotation**. If an old one comes back, two people have it, and one of them may be a thief. Then the API ends the session for both.

<!-- example -->
### Real-world example: a token that was used before

```ts src/features/auth/auth.service.ts
      const session = await sessions.rotate(db, sessionId, hashSecret(oldSecret), hashSecret(newSecret));
      if (!session) {
        // This token was used before, so there are two copies of it. One may be stolen: end the session for both.
        await sessions.revoke(db, sessionId);
        throw unauthorized();
      }
```

The database keeps only a hash of the token. It's long and random, so the fast SHA-256 is enough here.

<!-- mistake -->
### Common mistake: refreshing twice at the same time

If two tabs of a website refresh at the same moment, the second one sends an old token. For the API, that looks like a theft, and the person is logged out. Let the website send one refresh at a time, for example with the browser's [Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API).

## Logging Out and Blocking
<!-- id: logout-and-blocking; level: intermediate -->

A JWT is valid until it ends, and nobody can take it back. That is a problem if somebody loses a phone or has to be blocked.

This API therefore keeps a row for each login in the table `sessions`, and looks at it with every request. That costs one small query. In return, logging out, blocking and a new password work at once.

<!-- example -->
### Real-world example: blocking an account

```ts src/features/users/users.routes.ts
    const user = await db.transaction(async (tx) => {
      const changed = await users.update(tx, id, changes);
      if (changed && changed.status !== "active") await revokeAll(tx, id);
      return changed;
    });
```

Both changes are in one transaction, so an account can't be blocked while its sessions go on.

<!-- mistake -->
### Common mistake: a logout that only deletes the cookie

The website forgets the token, but a copy of it still works. End the session on the server too.

## A Forgotten Password
<!-- id: password-reset; level: intermediate -->

Nobody can look up an old password, because you have only its hash. So you send a link that lets the owner of the mailbox choose a new one. The link is as powerful as a password, which is why it:

- is long and random
- works once, and for 30 minutes only
- is stored as a hash
- ends all sessions when it is used

<!-- example -->
### Real-world example: a link that works once

```ts src/features/auth/sessions.repository.ts
  const [reset] = await db.query<{ user_id: string }>(
    "DELETE FROM password_resets WHERE token_hash = $1 AND expires_at > now() RETURNING user_id",
    [tokenHash],
  );
```

Finding and deleting happen in one step. Even two clicks at the same moment can't use the link twice.

<!-- mistake -->
### Common mistake: "We don't know this address"

That answer tells a stranger who has an account. This API always says "If this address has an account, a mail is on its way". It answers before it starts to work, so the time doesn't give it away either.

## Rate Limits and Security Headers
<!-- id: rate-limits-and-headers; level: intermediate -->

A program can try thousands of passwords per minute. A **rate limit** stops it: after 20 failed attempts in 15 minutes, the same internet address gets `429`. A normal login doesn't count as an attempt. For registration and forgotten passwords, every request counts.

**Helmet** adds headers that tell the browser to be careful, for example not to show your page inside another website.

<!-- example -->
### Real-world example: what is counted

```ts src/features/auth/auth.routes.ts
  router.post("/register", limitAll, controller.register);
  router.post("/login", limitFailures, controller.login);
```

If only failures counted for "forgot password", an attacker could fill somebody's mailbox: that request always succeeds.

<!-- mistake -->
### Common mistake: a wrong number of proxies

Behind NGINX, every request seems to come from NGINX. All your visitors then share one limit. Set `TRUSTED_PROXIES` to the number of proxies in front of the API. Don't set it higher, or visitors can invent an address.

## SOLID and Dependency Injection
<!-- id: dependency-injection; level: intermediate -->

**SOLID** is a list of five ideas for code that is easy to change:

| Letter | Idea | In this project |
|---|---|---|
| **S** | Each part has one job | The service knows the rules, the repository knows the SQL |
| **O** | Add something new without changing the old | A new kind of mailer needs no change in the service |
| **L** | Every version keeps the same promises | The built-in PostgreSQL and a real server both fit `Database` |
| **I** | Ask only for what you need | Repositories ask for `Queryable`, which can only run SQL |
| **D** | Depend on a description, not on one product | The service knows `Mailer`, not a company that sends mail |

**Dependency injection** makes the last one possible. A part doesn't create its helpers. It receives them from outside.

<!-- example -->
### Real-world example: putting the parts together

```ts src/server.ts
const app = createApp({ ...config, db, passwords: createPasswords(), mailer: consoleMailer });
```

The tests call the same `createApp` with a database in memory and a mailer that only collects the mails.

<!-- mistake -->
### Common mistake: an interface for everything

An interface helps when there are two versions, such as a real mailer and one for tests. For a function that exists only once, it's one more file to read.

## Two Requests at Once
<!-- id: race-conditions; level: intermediate -->

Two patients want 10:30 with the same doctor and click at the same moment. If the code first looks whether the time is free and then saves, both may see "free". This is a **race condition**. You'll rarely notice it on your own computer, but it happens with real customers.

Let the database decide. It does one thing after the other and refuses the second row.

<!-- example -->
### Real-world example: one patient for each time

```sql migrations/002-clinic.sql
CREATE UNIQUE INDEX appointments_one_per_time ON appointments (doctor_id, starts_at) WHERE status <> 'cancelled';
```

The API saves without looking first. If PostgreSQL reports a duplicate, the patient reads "This time is already taken". The `WHERE` frees the time again when somebody cancels.

<!-- mistake -->
### Common mistake: checking first and then feeling safe

A check before saving is fine for a friendly message, but it doesn't protect anything. Always keep the rule in the database too.

## Logs, Health and a Clean Stop
<!-- id: logs-and-shutdown; level: intermediate -->

You can't look over the shoulder of a program on a server. Three small things help:

- **Logs**: one line of JSON for each request, which other tools can search.
- **A health check**: `/health` says whether the API and its database answer. Docker or a load balancer asks it again and again.
- **A clean stop**: before an update, the server finishes the current requests and closes the database.

<!-- example -->
### Real-world example: stopping without losing a booking

```ts src/server.ts
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    log("stopping", { signal });
    server.close(() => void db.close().then(() => process.exit(0)));
  });
}
```

`SIGINT` comes from Ctrl+C, and `SIGTERM` from Docker and most servers.

<!-- mistake -->
### Common mistake: private data in the log

Many people can read logs, and logs live for a long time. Never write passwords, tokens or a patient's reason into them. This API even leaves out the part of an address after `?`.

## Testing Logins
<!-- id: testing-logins; level: intermediate -->

For most features, you test that something works. For logins, it's even more important to test that something **doesn't** work: a changed token, a link used twice, a stranger's appointment.

The tests start the whole API on a free port and send real requests. The database is in memory, so there is nothing to install or clean up.

<!-- example -->
### Real-world example: a stolen copy of a token

```ts tests/auth.test.ts
  assert.equal((await refresh(first)).status, 401); // Someone uses an old copy,
  assert.equal((await refresh(third.cookie)).status, 401); // so nobody can go on.
  assert.equal(await me(third.body.data.accessToken), 401);
```

<!-- mistake -->
### Common mistake: a test that can't fail

A test that checks for `401` also passes if the route is broken for everybody. Always test the good case too. Then remove the protection for a moment, and see whether the test notices.

## Login with Another Service (OAuth)
<!-- id: oauth-and-pkce; level: advanced -->

With "Log in with Google", you never see the patient's Google password. **OAuth 2.0** describes how one service gives another limited access. **OpenID Connect** adds who the person is.

1. Your website sends the browser to Google, where the patient logs in.
2. Google sends the browser back with a short-lived **code**.
3. Your server exchanges it for a token and asks who the person is.

Two random values protect this way:

- **`state`** comes back with the code and shows that this browser started the login. Otherwise, a link from a stranger could log you in to their account.
- **PKCE** ties the code to your server. First you send only the hash of a secret, and at the exchange the secret itself. A stolen code is worthless without it.

<!-- example -->
### Real-world example: the first step

```ts advanced/oauth-and-pkce.ts
export function startLogin(provider: Provider) {
  const attempt = { state: createRandom(), verifier: createRandom() };
  const query = new URLSearchParams({
    response_type: "code",
    client_id: provider.clientId,
    redirect_uri: provider.callbackUrl,
    scope: "openid email",
    state: attempt.state,
    code_challenge: toChallenge(attempt.verifier),
    code_challenge_method: "S256",
  });
  return { url: `${provider.authorizeUrl}?${query}`, attempt };
}
```

`attempt` waits in an `HttpOnly` cookie until the browser comes back. This cookie needs `sameSite: "lax"`. With `strict`, the browser would leave it out when it returns from another website. The next step, `finishLogin`, is in the same file.

<!-- mistake -->
### Common mistake: finding the account by its email address

This API doesn't check at registration whether an address is really yours. So a stranger can register with it and choose a password. If you log in with Google later and the program connects the two by the address, the stranger is in your account. Save `sub`, the fixed id that Google gives each person, and connect an existing account only after its owner has logged in to it.

## Two-Factor Codes
<!-- id: two-factor-codes; level: advanced -->

A stolen password alone shouldn't open an account. The **second factor** is something that the person has, such as a phone.

An authenticator app and your server share a secret, which the app reads from a QR code once. From this secret and the time, both calculate the same six digits, and new ones every 30 seconds. This is called **TOTP**. The phone needs no internet for it.

The server has to follow some rules:

- Accept the code before and the one after too, because clocks differ a little.
- Accept each code only once.
- Limit the attempts, because there are only a million codes.
- Encrypt the secret. A hash isn't possible, because the server has to calculate with it.

<!-- example -->
### Real-world example: a code that works once

```ts advanced/two-factor-codes.ts
  // The clock of a phone may be a little wrong, so the step before and the step after count too.
  const current = Math.floor(now / 1000 / STEP_SECONDS);
  const step = [current - 1, current, current + 1].find((each) => sameSecret(codeFor(row.secret, each), code));
  if (step === undefined) return false;

  // Works only if the step is newer than the last one, so nobody can use the same code again.
  const used = await db.query(
    "UPDATE two_factor SET last_step = $2 WHERE user_id = $1 AND last_step < $2 RETURNING user_id",
    [userId, step],
  );
  return used.length === 1;
```

A step is a number that goes up by one every 30 seconds. The database saves it only if it's newer than the last one. So even if the same code arrives five times at the same moment, only one login works. `codeFor` calculates the digits, and a test compares them with the examples from the standard, RFC 6238.

<!-- mistake -->
### Common mistake: giving out the token before the code

After the right password, the API already sends the access token, and only the website asks for the code. Anybody who calls the API directly skips the second step. After the password, send nothing but a short-lived token that is only good for entering the code.

## CSRF and XSS
<!-- id: csrf-and-xss; level: advanced -->

The names look alike, but these are two different attacks:

| | CSRF | XSS |
|---|---|---|
| What happens | Another website sends a request in your name | A foreign script runs inside your page |
| In danger | Cookies, because the browser sends them by itself | Tokens in JavaScript, because the script can read them |
| Protection | `SameSite`, and a header or a token | Escaping, `HttpOnly` and a CSP |

[`SameSite`](#where-to-keep-tokens) treats all subdomains as one website, so a hacked `blog.clinic.example` could still attack. That's why you also ask for something that only your page can send: a header of your own, or a **CSRF token**, a random value that your server gave to the page.

**Escaping** turns signs such as `<` into harmless text. A **Content-Security-Policy** (CSP) is the second wall: it tells the browser which scripts may run. `helmet()` already sends a simple one.

<!-- example -->
### Real-world example: one protection for each attack

```ts advanced/csrf-and-xss.ts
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
```

A form can't add headers, and a script on another website needs the permission of CORS, which only our website has. The **nonce** is a random word. If a patient hides a script in a text, it doesn't have this word, and the browser doesn't run it.

<!-- mistake -->
### Common mistake: a CSRF token against XSS

A script inside your own page can do everything that the page can. It reads the CSRF token and adds every header, so XSS breaks this protection too. Keep foreign scripts out first: show texts from people with `textContent`, and never with `innerHTML`.

## Changing the Signing Key
<!-- id: signing-key-rotation; level: advanced -->

This API signs and checks its tokens with one `JWT_SECRET`. That is fine for a single program. But if a second one, such as a report service, should check tokens, it needs the secret too, and could then make tokens itself.

An **asymmetric** algorithm such as `ES256` has two keys. The **private key** signs, and the **public key** can only check. All public keys stand in a list that everybody may read, the **JWKS**. Its usual address is `/.well-known/jwks.json`.

Each key has an id. The token names it as `kid` in its header, so the reader knows which key to take. This lets you replace keys regularly without logging anybody out.

<!-- example -->
### Real-world example: three keys in turn

```ts advanced/signing-key-rotation.ts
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
```

The public list contains all three keys. A program that loaded it yesterday already knows tomorrow's key. A token from before the change stays valid, because its key is still in the list. In a real project, all your servers must share the private keys, so keep them in a safe store for secrets and not only in memory.

<!-- mistake -->
### Common mistake: deleting the old key at once

If you replace a key and delete the old one on the same day, all tokens that are still running stop working, and every request gets `401`. Leave the old public key in the list until its last token has expired. Only a stolen key must go at once.

## Who Has an Account?
<!-- id: account-enumeration; level: advanced -->

For a clinic, it's already private that somebody is a patient. If a stranger can find out which addresses have an account, that is **account enumeration**. An attacker also learns where it's worth guessing passwords.

An API can give it away in three ways:

- **The text**: "We don't know this address"
- **The status code**: `409` for one address, `201` for another
- **The time**: a known address takes longer, because only then a slow hash is compared

In this project, [login](#registration-and-login) and [forgotten passwords](#a-forgotten-password) already give one answer for both cases. Registration doesn't yet. This version closes the gap.

<!-- example -->
### Real-world example: a registration that keeps quiet

```ts advanced/account-enumeration.ts
    const { name, email } = parse(quietRegisterBody, req.body);
    res.status(202).json({ data: { message: "Check your mail to go on." } });

    // Nobody knows this password. If the address is taken, `add` changes nothing.
    const passwordHash = await passwords.hash(createSecret());
    await users.add(db, { name, email, passwordHash });
    // New or not, the owner of the address gets a link to choose a password.
    await auth.forgotPassword(email);
```

The answer leaves before the program looks into the database, so neither the text nor the time can depend on the result. The link in the mail also proves that the address belongs to the person. Put `limitAll` in front of this route, because every request sends a mail.

<!-- mistake -->
### Common mistake: comparing secrets with `===`

`===` can stop at the first wrong character, so the time tells how much of a secret was right. `timingSafeEqual` from `node:crypto` always takes the same time. It throws an error if the two lengths differ. That's why `sameSecret` in the same file compares two hashes.
