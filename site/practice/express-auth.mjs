export default {
  "feature-folders": [
    {
      q: ["Which layer knows the SQL?", "কোন স্তরে SQL থাকে?"],
      a: ["Repository", "Service", "Controller"],
      why: ["The service knows the rules, and the controller knows the web. Only the repository knows SQL.", "Service জানে নিয়ম, Controller জানে ওয়েব। SQL জানে শুধু Repository।"],
    },
    {
      q: ["A new rule: nobody may book more than 30 days ahead. Which file do you change?", "নতুন নিয়ম হলো, ৩০ দিনের বেশি আগে কেউ সময় নিতে পারবেন না। কোন ফাইলটি বদলাবেন?"],
      a: ["`appointments.service.ts`", "`appointments.routes.ts`", "`appointments.repository.ts`"],
      why: ["Rules belong in the service, so that every route gets them.", "নিয়ম থাকে Service-এ, তাই সব Route-এর জন্যই তা কাজ করে।"],
    },
    {
      q: ["Why does the feature `doctors` have no service?", "`doctors` অংশে কোনো Service নেই কেন?"],
      a: [["It has no rules of its own", "এর নিজস্ব কোনো নিয়ম নেই"], ["It has no table in the database", "ডেটাবেসে এর কোনো টেবিল নেই"], ["It is only used by admins", "এটি শুধু অ্যাডমিন ব্যবহার করেন"]],
      why: ["A small feature needs fewer layers. A service that only passes calls on helps nobody.", "ছোট কাজে এত স্তর লাগে না। যে Service শুধু অনুরোধ এগিয়ে দেয়, তা কারও কাজে আসে না।"],
    },
  ],
  "zod-validation": [
    {
      q: ['Someone registers with an extra `"role": "admin"`. What stops them?', 'কেউ নিবন্ধনের সময় বাড়তি `"role": "admin"` পাঠাল। কী তাকে থামাবে?'],
      a: ["`strictObject`", ["The TypeScript types", "TypeScript-এর Type"], ["A longer password", "আরও লম্বা পাসওয়ার্ড"]],
      why: ["It refuses every field that isn't in the list. Types don't check anything at run time.", "তালিকায় নেই এমন সব ঘর এটি ফিরিয়ে দেয়। প্রোগ্রাম চলার সময় Type কিছু যাচাই করে না।"],
    },
    {
      q: ['`z.string().trim().min(2)` checks the value `" a "`. What happens?', '`z.string().trim().min(2)` দিয়ে `" a "` মানটি যাচাই করা হলো। কী হবে?'],
      a: [["It is refused, only 1 letter is left", "গ্রহণ করা হবে না, অক্ষর থাকে মাত্র ১টি"], ["It is accepted, it has 3 characters", "গ্রহণ করা হবে, এতে ৩টি চিহ্ন আছে"], ["It is accepted, spaces are ignored", "গ্রহণ করা হবে, ফাঁকা জায়গা ধরা হয় না"]],
      why: ["`trim` removes the spaces first, and `min` counts what is left.", "`trim` আগে ফাঁকা জায়গা বাদ দেয়, তারপর `min` বাকিটুকু গোনে।"],
    },
    {
      q: ["With Zod, where does the TypeScript type of the checked body come from?", "Zod ব্যবহার করলে যাচাই করা তথ্যের TypeScript Type কোথা থেকে আসে?"],
      a: [["From the same Zod description", "Zod-এর সেই একই বর্ণনা থেকে"], ["From a second file written by hand", "হাতে লেখা আরেকটি ফাইল থেকে"], ["From the table in the database", "ডেটাবেসের টেবিল থেকে"]],
      why: ["You describe the values once. A type written separately could soon differ from the check.", "মানগুলোর বর্ণনা একবারই লেখা হয়। আলাদা করে Type লিখলে কিছুদিন পর তা যাচাইয়ের সঙ্গে না-ও মিলতে পারে।"],
    },
  ],
  "one-answer-shape": [
    {
      q: ["Which part of an error should a program look at?", "ত্রুটির কোন অংশটি প্রোগ্রামের দেখা উচিত?"],
      a: ["`code`", "`message`", "`requestId`"],
      why: ["`code` never changes. `message` is for people, and `requestId` helps you find the line in the log.", "`code` কখনো বদলায় না। `message` মানুষের জন্য, আর `requestId` দিয়ে Log-এর লাইন খোঁজা যায়।"],
    },
    {
      q: ["An answer has `data` and `meta`. What did the website ask for?", "একটি উত্তরে `data` ও `meta` আছে। ওয়েবসাইট কী চেয়েছিল?"],
      a: [["A list, for example all doctors", "একটি তালিকা, যেমন সব ডাক্তার"], ["Something that doesn't exist", "এমন কিছু, যা আসলে নেই"], ["One doctor with a certain id", "নির্দিষ্ট নম্বরের একজন ডাক্তার"]],
      why: ["Lists carry `meta` with the page and the total. A problem would have `error`.", "তালিকার সঙ্গে `meta` থাকে, তাতে পৃষ্ঠা ও মোট সংখ্যা পাওয়া যায়। সমস্যা হলে থাকত `error`।"],
    },
    {
      q: ['The database reports `relation "users" does not exist`. What should the visitor read?', 'ডেটাবেস জানাল `relation "users" does not exist`। ব্যবহারকারী কী দেখবেন?'],
      a: [["Only that something went wrong", "শুধু এটুকু যে কিছু একটা সমস্যা হয়েছে"], ["The exact words of the database", "ডেটাবেসের হুবহু সেই বার্তা"], ["An empty answer with code `200`", "`200` কোডসহ একটি ফাঁকা উত্তর"]],
      why: ["The details belong in the log. In the answer, they tell an attacker about your database.", "বিস্তারিত তথ্যের জায়গা Log। উত্তরে থাকলে আক্রমণকারী আপনার ডেটাবেস সম্পর্কে জেনে যান।"],
    },
  ],
  "authentication-vs-authorization": [
    {
      q: ["A patient is logged in and tries to add a doctor. Which code fits?", "একজন রোগী লগইন করে ডাক্তার যোগ করতে চাইলেন। কোন কোডটি মানায়?"],
      a: ["`403`", "`401`", "`200`"],
      why: ["We know who it is, but they may not do this. `401` means: log in first.", "আমরা তাঁকে চিনি, কিন্তু তাঁর এই কাজের অনুমতি নেই। `401` মানে: আগে লগইন করুন।"],
    },
    {
      q: ['A request without a token reaches `router.use(loginOnly, requireRole("admin"))`. What is the answer?', 'Token ছাড়া একটি অনুরোধ `router.use(loginOnly, requireRole("admin"))` লাইনে এল। উত্তর কী হবে?'],
      a: ["`401`", "`403`", "`404`"],
      why: ["`loginOnly` stands first and asks who you are. The question about the role is never reached.", "`loginOnly` আগে আছে, আর তা জানতে চায় আপনি কে। ভূমিকার প্রশ্ন পর্যন্ত অনুরোধটি পৌঁছায়ই না।"],
    },
    {
      q: ["The website hides the button “Add a doctor” from patients. Why isn't that enough?", "ওয়েবসাইট রোগীদের কাছ থেকে “ডাক্তার যোগ করুন” বোতামটি লুকিয়ে রাখে। এটুকু যথেষ্ট নয় কেন?"],
      a: [["The request can be sent with another tool", "অন্য টুল দিয়েও অনুরোধটি পাঠানো যায়"], ["The button comes back after some time", "কিছুক্ষণ পর বোতামটি আবার ফিরে আসে"], ["Hidden buttons make the page much slower", "লুকানো বোতাম পৃষ্ঠাকে অনেক ধীর করে"]],
      why: ["Hiding a button is only comfort. The API has to check the right every time.", "বোতাম লুকানো শুধু সুবিধার জন্য। অধিকার আছে কি না, API-কে তা প্রতিবার যাচাই করতে হবে।"],
    },
  ],
  "password-hashing": [
    {
      q: ["Why isn't SHA-256 right for passwords?", "পাসওয়ার্ডের জন্য SHA-256 ঠিক নয় কেন?"],
      a: [["It is too fast", "এটি অতিরিক্ত দ্রুত"], ["It can be turned back", "এটি উল্টে ফেলা যায়"], ["It is too long", "এটি বেশি লম্বা"]],
      why: ["An attacker could try billions per second. bcrypt and Argon2id are slow on purpose.", "আক্রমণকারী সেকেন্ডে শত শত কোটি চেষ্টা করতে পারে। bcrypt ও Argon2id ইচ্ছা করেই ধীর।"],
    },
    {
      q: ["Two patients choose the same password. What does the database contain with bcrypt?", "দুজন রোগী একই পাসওয়ার্ড দিলেন। bcrypt ব্যবহার করলে ডেটাবেসে কী থাকবে?"],
      a: [["Two different hashes", "দুটি আলাদা Hash"], ["The same hash twice", "একই Hash দুবার"], ["One hash for both people", "দুজনের জন্য একটি Hash"]],
      why: ["bcrypt adds a random salt each time, so nobody can see that the passwords are equal.", "bcrypt প্রতিবার এলোমেলো একটি Salt যোগ করে। তাই পাসওয়ার্ড দুটি যে এক, তা বোঝা যায় না।"],
    },
    {
      q: ["Why does this API refuse a password of 30 Bangla letters?", "এই API বাংলা ৩০ অক্ষরের পাসওয়ার্ড গ্রহণ করে না কেন?"],
      a: [["bcrypt reads only the first 72 bytes", "bcrypt শুধু প্রথম ৭২ Byte পড়ে"], ["bcrypt knows only English letters", "bcrypt শুধু ইংরেজি অক্ষর চেনে"], ["Long passwords are easier to guess", "লম্বা পাসওয়ার্ড অনুমান করা সহজ"]],
      why: ["A Bangla letter takes 3 bytes, so 30 letters are 90. bcrypt would ignore the rest without a warning.", "বাংলার একটি অক্ষর ৩ Byte নেয়, তাই ৩০টিতে লাগে ৯০ Byte। বাকিটুকু bcrypt কোনো সতর্কতা ছাড়াই বাদ দিত।"],
    },
  ],
  "register-and-login": [
    {
      q: ["The address is unknown. What should the login answer?", "ঠিকানাটি অচেনা। লগইনের উত্তর কী হওয়া উচিত?"],
      a: [["The same as for a wrong password", "ভুল পাসওয়ার্ডের মতোই একই উত্তর"], ["“This address has no account”", "“এই ঠিকানায় কোনো অ্যাকাউন্ট নেই”"], ["“Please register first”", "“আগে নিবন্ধন করুন”"]],
      why: ["Otherwise anybody could find out who has an account.", "নইলে যে কেউ জেনে নিতে পারত, কার অ্যাকাউন্ট আছে।"],
    },
    {
      q: ["An unknown address is answered after 5 ms, a wrong password after 250 ms. What does a stranger learn?", "অচেনা ঠিকানার উত্তর আসে ৫ মিলিসেকেন্ডে, ভুল পাসওয়ার্ডের উত্তর ২৫০ মিলিসেকেন্ডে। অচেনা মানুষ এতে কী জেনে যান?"],
      a: [["Which addresses have an account", "কোন কোন ঠিকানার অ্যাকাউন্ট আছে"], ["How many letters a password has", "পাসওয়ার্ডে কয়টি অক্ষর আছে"], ["Which patients are logged in now", "কোন রোগীরা এখন লগইন করা"]],
      why: ["The slow answer shows that a hash was compared. That's why `matches` runs even if there is no such person.", "দেরি হলে বোঝা যায় একটি Hash মিলিয়ে দেখা হয়েছে। তাই এমন কেউ না থাকলেও `matches` তার হিসাব করে।"],
    },
    {
      q: ["At the registration: “There is already an account with this email address.” What is the risk?", "নিবন্ধনের সময় বার্তা এল: “এই ঠিকানার একটি অ্যাকাউন্ট আগে থেকেই আছে।” এতে ঝুঁকি কী?"],
      a: [["It tells strangers who has an account", "কার অ্যাকাউন্ট আছে, অচেনা মানুষ তা জেনে যান"], ["It creates the same account twice", "একই অ্যাকাউন্ট দুবার তৈরি হয়ে যায়"], ["It sends the password by email", "পাসওয়ার্ডটি ইমেইলে চলে যায়"]],
      why: ["If that matters for your product, always answer “Check your mail” and write the rest in the mail.", "আপনার পণ্যে এটি গুরুত্বপূর্ণ হলে সব সময় শুধু ইমেইল দেখতে বলুন, আর বাকি কথা ইমেইলে লিখুন।"],
    },
  ],
  "api-documentation": [
    {
      q: ["How does the documentation of an API stay right?", "API-এর নির্দেশিকা কীভাবে ঠিক থাকে?"],
      a: [["You make it from the code", "কোড থেকেই তৈরি করলে"], ["You write it by hand once", "একবার হাতে লিখে রাখলে"], ["You keep it short", "ছোট রাখলে"]],
      why: ["Documentation written by hand is wrong after a few changes.", "হাতে লেখা নির্দেশিকা কয়েকটি পরিবর্তনের পরই ভুল হয়ে যায়।"],
    },
    {
      q: ["The documentation is made from the Zod schema `doctorBody`. You change a rule in it. What else must you do?", "Zod Schema `doctorBody` থেকেই নথি তৈরি হয়। এর একটি নিয়ম বদলালেন। আর কী করতে হবে?"],
      a: [["Nothing, the documentation changes too", "কিছুই না, নথিও বদলে যায়"], ["Write the new rule into `/docs` by hand", "নতুন নিয়মটি `/docs`-এ হাতে লিখতে হবে"], ["Tell Postman to delete the old route", "Postman থেকে পুরোনো Route মুছতে হবে"]],
      why: ["The same schema checks the request and describes it, so the two can't differ.", "একই Schema অনুরোধ যাচাইও করে, বর্ণনাও দেয়। তাই দুটির মধ্যে অমিল হয় না।"],
    },
    {
      q: ["What is the difference between OpenAPI and Swagger UI?", "OpenAPI ও Swagger UI-এর পার্থক্য কী?"],
      a: [["OpenAPI describes the API, Swagger UI shows it as a page", "OpenAPI হলো API-এর বর্ণনা, Swagger UI তা পৃষ্ঠায় দেখায়"], ["OpenAPI checks the requests, Swagger UI checks the answers", "OpenAPI অনুরোধ যাচাই করে, Swagger UI উত্তর যাচাই করে"], ["OpenAPI is for the server, Swagger UI is for the database", "OpenAPI সার্ভারের জন্য, Swagger UI ডেটাবেসের জন্য"]],
      why: ["Other tools, such as Postman and Bruno, can read the same description.", "Postman ও Bruno-র মতো অন্য টুলও একই বর্ণনা পড়তে পারে।"],
    },
  ],
  jwt: [
    {
      q: ["Who can read the content of a JWT?", "JWT-এর ভেতরের তথ্য কে পড়তে পারে?"],
      a: [["Everybody who has it", "যার কাছে এটি আছে, সবাই"], ["Only the server", "শুধু সার্ভার"], ["Nobody", "কেউ না"]],
      why: ["It is signed, not encrypted. Nobody can change it unnoticed, but anybody can read it.", "এটি স্বাক্ষর করা, কিন্তু গোপন করা নয়। কেউ চুপিচুপি বদলাতে পারে না, তবে পড়তে পারে।"],
    },
    {
      q: ["Someone writes another person's id into the `sub` of their token. What does `jwt.verify` do?", "কেউ নিজের Token-এর `sub`-এ অন্যজনের পরিচয়-নম্বর বসালেন। `jwt.verify` কী করবে?"],
      a: [["It refuses it, the signature no longer fits", "গ্রহণ করবে না, স্বাক্ষর আর মেলে না"], ["It accepts it, the token hasn't ended yet", "গ্রহণ করবে, মেয়াদ এখনো শেষ হয়নি"], ["It puts the old id back into the token", "Token-এ আগের নম্বরটি ফিরিয়ে আনবে"]],
      why: ["The signature was made from the old content. Without `JWT_SECRET`, nobody can make a new one.", "স্বাক্ষরটি তৈরি হয়েছিল আগের তথ্য থেকে। `JWT_SECRET` ছাড়া কেউ নতুন স্বাক্ষর তৈরি করতে পারেন না।"],
    },
    {
      q: ["Why must you never use `jwt.decode` to decide who somebody is?", "কারও পরিচয় ঠিক করতে `jwt.decode` ব্যবহার করা যাবে না কেন?"],
      a: [["It checks nothing", "এটি কিছুই যাচাই করে না"], ["It is too slow", "এটি বেশি ধীর"], ["It deletes the token", "এটি Token মুছে ফেলে"]],
      why: ["It only reads the content, even if somebody invented it. `jwt.verify` checks signature, issuer and time.", "এটি শুধু তথ্য পড়ে, তা কারও বানানো হলেও। `jwt.verify` স্বাক্ষর, প্রস্তুতকারক ও মেয়াদ যাচাই করে।"],
    },
  ],
  "cookies-and-headers": [
    {
      q: ["Where does the refresh token belong?", "Refresh Token কোথায় রাখা উচিত?"],
      a: [["In a cookie that JavaScript can't read", "যে Cookie JavaScript পড়তে পারে না, সেখানে"], ["In `localStorage`", "`localStorage`-এ"], ["In the address of the page", "পৃষ্ঠার ঠিকানায়"]],
      why: ["A harmful script can read `localStorage`, but not an `HttpOnly` cookie.", "ক্ষতিকর Script `localStorage` পড়তে পারে, কিন্তু `HttpOnly` Cookie পারে না।"],
    },
    {
      q: ['The cookie has `path: "/api/auth"`. The website calls `/api/appointments`. What happens to the cookie?', 'Cookie-তে আছে `path: "/api/auth"`। ওয়েবসাইট `/api/appointments`-এ অনুরোধ পাঠাল। Cookie-টির কী হবে?'],
      a: [["The browser leaves it out", "ব্রাউজার এটি পাঠাবে না"], ["The browser sends it too", "ব্রাউজার এটিও পাঠাবে"], ["The browser deletes it", "ব্রাউজার এটি মুছে ফেলবে"]],
      why: ["`path` limits the cookie to the routes that need it. Other requests carry the access token in a header.", "`path` থাকায় Cookie শুধু দরকারি Route-এ যায়। অন্য অনুরোধে Header-এ Access Token থাকে।"],
    },
    {
      q: ["Another website sends a request in the visitor's name (CSRF). Which setting of the cookie helps?", "অন্য একটি ওয়েবসাইট ব্যবহারকারীর নামে অনুরোধ পাঠাল (CSRF)। Cookie-র কোন সেটিং কাজে লাগে?"],
      a: ['`sameSite: "strict"`', "`httpOnly: true`", "`secure: true`"],
      why: ["With `sameSite`, the browser leaves the cookie out. `httpOnly` helps against scripts that want to read it.", "`sameSite` থাকলে ব্রাউজার Cookie-টি দেয় না। `httpOnly` কাজে লাগে যখন কোনো Script তা পড়তে চায়।"],
    },
  ],
  "protected-routes": [
    {
      q: ["How do you protect twenty routes most safely?", "বিশটি Route সবচেয়ে নিরাপদে রক্ষা করবেন কীভাবে?"],
      a: [["`router.use(loginOnly)` at the top", "শুরুতেই `router.use(loginOnly)` লিখে"], ["One check in each route", "প্রতিটি Route-এ আলাদা যাচাই দিয়ে"], ["Hiding the links", "লিংকগুলো লুকিয়ে"]],
      why: ["Every route below that line is safe by default, so none can be forgotten.", "ওই লাইনের নিচের সব Route আগে থেকেই নিরাপদ, তাই কোনোটি বাদ পড়ে না।"],
    },
    {
      q: ['`router.get("/", list)` stands above `router.use(loginOnly)`. Who can read the list?', '`router.use(loginOnly)`-এর ওপরে লেখা আছে `router.get("/", list)`। তালিকাটি কে পড়তে পারবেন?'],
      a: [["Everybody, even without a login", "সবাই, লগইন ছাড়াও"], ["Only people who are logged in", "শুধু যাঁরা লগইন করেছেন"], ["Nobody, the order is an error", "কেউ না, ক্রমটি ভুল"]],
      why: ["Express goes from top to bottom, so the guard protects only the routes below it.", "Express ওপর থেকে নিচে যায়। তাই Guard শুধু তার নিচের Route-গুলো সুরক্ষিত করে।"],
    },
    {
      q: ["Why does the guard write the person to `res.locals`?", "Guard মানুষটির তথ্য `res.locals`-এ রাখে কেন?"],
      a: [["So that later code in this request can use it", "যাতে এই অনুরোধের পরের কোড তা ব্যবহার করতে পারে"], ["So that the next request needs no token", "যাতে পরের অনুরোধে Token না লাগে"], ["So that the browser can show the name", "যাতে ব্রাউজার নামটি দেখাতে পারে"]],
      why: ["`res.locals` belongs to this one request. The next one has to bring its token again.", "`res.locals` শুধু এই একটি অনুরোধের জন্য। পরের অনুরোধকে আবার Token আনতে হয়।"],
    },
  ],
  roles: [
    {
      q: ["“Update my profile” receives `role: \"admin\"`. What should happen?", "“আমার Profile বদলান” অনুরোধে `role: \"admin\"` এল। কী হওয়া উচিত?"],
      a: [["The API refuses the field", "API ঘরটি নেবে না"], ["The person becomes an admin", "মানুষটি admin হয়ে যাবেন"], ["The person is deleted", "মানুষটির অ্যাকাউন্ট মুছে যাবে"]],
      why: ["Only admins may change roles, and never their own.", "ভূমিকা বদলাতে পারেন শুধু admin, তাও নিজেরটি নয়।"],
    },
    {
      q: ["An admin makes a logged in patient a receptionist. When does the new role work?", "লগইন করা একজন রোগীকে অ্যাডমিন অভ্যর্থনাকর্মী বানালেন। নতুন ভূমিকা কখন কাজ করবে?"],
      a: [["With the very next request", "ঠিক পরের অনুরোধেই"], ["After the token has ended", "Token-এর মেয়াদ শেষ হলে"], ["After the server restarts", "সার্ভার আবার চালু হলে"]],
      why: ["The role comes from the database and not from the token, so a change works at once.", "ভূমিকাটি Token থেকে নয়, ডেটাবেস থেকে আসে। তাই পরিবর্তন সঙ্গে সঙ্গে কার্যকর হয়।"],
    },
    {
      q: ["Why can't admins change their own role here?", "এখানে অ্যাডমিন নিজের ভূমিকা বদলাতে পারেন না কেন?"],
      a: [["The last admin could lock everybody out", "শেষ অ্যাডমিন সবার পথ বন্ধ করে দিতে পারেন"], ["The database can't change such a row", "ডেটাবেস এমন সারি বদলাতে পারে না"], ["The new role would need a new password", "নতুন ভূমিকার জন্য নতুন পাসওয়ার্ড লাগত"]],
      why: ["If nobody can remove their own admin role, at least one admin always remains.", "নিজের অ্যাডমিন ভূমিকা কেউ সরাতে না পারলে অন্তত একজন অ্যাডমিন সব সময় থাকেন।"],
    },
  ],
  ownership: [
    {
      q: ["Appointment 7 is mine. I open number 8, and I see a stranger's illness. What is missing?", "৭ নম্বর অ্যাপয়েন্টমেন্ট আমার। ৮ নম্বর খুলে অন্যের অসুখের কথা দেখলাম। কী বাদ পড়েছে?"],
      a: [["A check whose appointment it is", "অ্যাপয়েন্টমেন্টটি কার, সেই যাচাই"], ["A login", "লগইন"], ["A longer number", "আরও বড় নম্বর"]],
      why: ["Both patients are logged in and have the same role. This hole is called IDOR.", "দুজনেই লগইন করা, ভূমিকাও এক। এই দুর্বলতাকে IDOR বলে।"],
    },
    {
      q: ['Patient 5 is logged in and sends `"patientId": 99` with a booking. Whose id should count?', '৫ নম্বর রোগী লগইন করে সময় নেওয়ার অনুরোধে `"patientId": 99` পাঠালেন। কোন নম্বরটি ধরা উচিত?'],
      a: [["The id from the login", "লগইন থেকে পাওয়া নম্বর"], ["The id from the body", "অনুরোধে পাঠানো নম্বর"], ["The id from the address", "ঠিকানায় লেখা নম্বর"]],
      why: ["Otherwise anybody could book in somebody else's name.", "না হলে যে কেউ অন্যের নামে সময় নিতে পারতেন।"],
    },
    {
      q: ["Why is a stranger's appointment “not found” and not “forbidden”?", "অন্যের সময়সূচি খুলতে গেলে “অনুমতি নেই” না বলে “পাওয়া যায়নি” বলা হয় কেন?"],
      a: [["Even that it exists is private", "এটি যে আছে, সেটুকুও ব্যক্তিগত তথ্য"], ["The database can't find the row", "ডেটাবেস সারিটি খুঁজে পায় না"], ["Patients don't have any role", "রোগীদের কোনো ভূমিকা নেই"]],
      why: ["“Forbidden” would confirm that there is an appointment with this number.", "“অনুমতি নেই” বললে বোঝা যেত, এই নম্বরে সত্যিই কিছু আছে।"],
    },
  ],
  "refresh-tokens": [
    {
      q: ["An old refresh token is used a second time. What does the API do?", "পুরোনো একটি Refresh Token দ্বিতীয়বার এল। API কী করবে?"],
      a: [["It ends the session", "Session শেষ করে দেবে"], ["It gives out a new one", "নতুন একটি দেবে"], ["It ignores it", "উপেক্ষা করবে"]],
      why: ["Then two people have it, and one of them may be a thief.", "তার মানে এটি দুজনের কাছে আছে, আর তাঁদের একজন চোর হতে পারে।"],
    },
    {
      q: ["The access token has ended, the refresh token is still valid. What does the website do?", "Access Token-এর মেয়াদ শেষ, কিন্তু Refresh Token এখনো চলে। ওয়েবসাইট কী করবে?"],
      a: [["It gets a new access token without a password", "পাসওয়ার্ড ছাড়াই নতুন Access Token নেবে"], ["It asks the person for the password again", "আবার পাসওয়ার্ড চাইবে"], ["It sends the refresh token with every request", "প্রতিটি অনুরোধে Refresh Token পাঠাবে"]],
      why: ["That is the job of the refresh token, so nobody has to log in four times an hour.", "Refresh Token-এর কাজই এটি। তাই ঘণ্টায় চারবার লগইন করতে হয় না।"],
    },
    {
      q: ["Two tabs refresh at the same moment, and the person is logged out. Why?", "দুটি Tab একই মুহূর্তে নতুন Token চাইল, আর ব্যবহারকারী লগআউট হয়ে গেলেন। কেন?"],
      a: [["The second tab sent a token that was already used", "দ্বিতীয় Tab আগে ব্যবহার করা Token পাঠিয়েছে"], ["The API allows only one open tab for each person", "API প্রত্যেককে একটির বেশি Tab খুলতে দেয় না"], ["The access token was too long for the second tab", "দ্বিতীয় Tab-এর জন্য Access Token বেশি লম্বা ছিল"]],
      why: ["For the API, that looks like a theft. Let the website send one refresh at a time.", "API-এর কাছে তা চুরির মতো মনে হয়। তাই ওয়েবসাইট যেন একবারে একটিই অনুরোধ পাঠায়।"],
    },
  ],
  "logout-and-blocking": [
    {
      q: ["Why does this API look at the table `sessions` with every request?", "এই API প্রতিটি অনুরোধে `sessions` টেবিল দেখে কেন?"],
      a: [["So that logging out and blocking work at once", "যাতে লগআউট ও Block সঙ্গে সঙ্গে কাজ করে"], ["To count the visitors", "দর্শক গোনার জন্য"], ["To make it faster", "দ্রুত করার জন্য"]],
      why: ["A JWT alone is valid until it ends, and nobody can take it back.", "শুধু JWT থাকলে মেয়াদ শেষ না হওয়া পর্যন্ত তা চলে, আর কেউ ফেরত নিতে পারে না।"],
    },
    {
      q: ["An account is blocked at 10:00. Its token is valid until 10:12. What happens to a request at 10:05?", "একটি অ্যাকাউন্ট ১০:০০টায় বন্ধ করা হলো। তার Token-এর মেয়াদ ১০:১২ পর্যন্ত। ১০:০৫-এর অনুরোধের কী হবে?"],
      a: [["It is refused, the session has ended", "গ্রহণ করা হবে না, Session শেষ"], ["It works, the token is still valid", "কাজ করবে, Token-এর মেয়াদ আছে"], ["It works, but only for reading", "কাজ করবে, তবে শুধু পড়ার জন্য"]],
      why: ["The API looks at the table `sessions` with every request, so blocking works at once.", "API প্রতিটি অনুরোধে `sessions` টেবিল দেখে। তাই অ্যাকাউন্ট বন্ধ করা সঙ্গে সঙ্গে কার্যকর হয়।"],
    },
    {
      q: ["A logout only deletes the cookie in the browser. What is still dangerous?", "লগআউটে শুধু ব্রাউজারের Cookie মুছে ফেলা হলো। বিপদ কোথায় থেকে যায়?"],
      a: [["A copy of the token still works", "Token-এর কোনো কপি থাকলে তা কাজ করে"], ["Everybody can read the password", "পাসওয়ার্ড সবাই পড়তে পারেন"], ["Nobody can log in any more", "কেউ আর লগইন করতে পারেন না"]],
      why: ["End the session on the server too. Then every copy is worthless.", "সার্ভারেও Session শেষ করুন। তাহলে সব কপিই অকেজো হয়ে যায়।"],
    },
  ],
  "password-reset": [
    {
      q: ["How often does a reset link work?", "পাসওয়ার্ড বদলানোর লিংক কতবার কাজ করে?"],
      a: [["Once", "একবার"], ["Until the next login", "পরের লগইন পর্যন্ত"], ["Always", "সব সময়"]],
      why: ["It is as powerful as a password, so it works once and only for 30 minutes.", "এটি পাসওয়ার্ডের মতোই শক্তিশালী। তাই একবারই কাজ করে, তাও ৩০ মিনিটের মধ্যে।"],
    },
    {
      q: ["Two clicks on one reset link arrive at the same moment. Why does only one of them work?", "পাসওয়ার্ড বদলানোর একই লিংকে একই মুহূর্তে দুটি ক্লিক এল। কাজ করে শুধু একটি। কেন?"],
      a: [["Finding and deleting it is one single step", "লিংক খোঁজা ও মোছা একই ধাপে হয়"], ["The browser holds back the second click", "ব্রাউজার দ্বিতীয় ক্লিকটি আটকে দেয়"], ["The first click changes the mail address", "প্রথম ক্লিকে ইমেইল ঠিকানা বদলে যায়"]],
      why: ["`DELETE … RETURNING` removes the row for the first click, so the second one finds nothing.", "প্রথম ক্লিকেই `DELETE … RETURNING` সারিটি মুছে ফেলে, তাই দ্বিতীয়টি কিছুই খুঁজে পায় না।"],
    },
    {
      q: ["Somebody asks for a reset link for an unknown address. What is the best answer?", "অচেনা একটি ঠিকানার জন্য কেউ পাসওয়ার্ড বদলানোর লিংক চাইলেন। সবচেয়ে ভালো উত্তর কোনটি?"],
      a: [["“If it has an account, a mail is on its way”", "“অ্যাকাউন্ট থাকলে একটি ইমেইল যাচ্ছে”"], ["“We don't know this address, please register”", "“ঠিকানাটি অচেনা, আগে নিবন্ধন করুন”"], ["“This account was deleted some time ago”", "“অ্যাকাউন্টটি কিছুদিন আগে মুছে গেছে”"]],
      why: ["The answer is the same for every address, so a stranger learns nothing.", "সব ঠিকানার জন্য উত্তর একই, তাই অচেনা মানুষ কিছুই জানতে পারেন না।"],
    },
  ],
  "rate-limits-and-headers": [
    {
      q: ["What does the code `429` say?", "`429` কোড কী বোঝায়?"],
      a: [["Too many attempts, wait a while", "অনেকবার চেষ্টা হয়েছে, একটু অপেক্ষা করুন"], ["Wrong password", "ভুল পাসওয়ার্ড"], ["The server is broken", "সার্ভার নষ্ট"]],
      why: ["A rate limit stops programs that try thousands of passwords.", "যেসব প্রোগ্রাম হাজার হাজার পাসওয়ার্ড দিয়ে চেষ্টা করে, Rate Limit সেগুলোকে থামায়।"],
    },
    {
      q: ["The API stands behind NGINX, and suddenly all visitors get `429`. What do you check first?", "API-এর সামনে NGINX আছে, আর হঠাৎ সব ব্যবহারকারী `429` পাচ্ছেন। আগে কী দেখবেন?"],
      a: [["The number in `TRUSTED_PROXIES`", "`TRUSTED_PROXIES`-এ লেখা সংখ্যা"], ["The length of the passwords", "পাসওয়ার্ডগুলো কত লম্বা"], ["The headers that Helmet adds", "Helmet যে Header যোগ করে"]],
      why: ["Without the right number, every request seems to come from NGINX, and all visitors share one limit.", "সংখ্যাটি ঠিক না হলে মনে হয় সব অনুরোধ NGINX থেকে আসছে। তখন সবাই মিলে একটিই সীমা ভাগ করে নেন।"],
    },
    {
      q: ["Why does every request for “forgot password” count, and not only the failures?", "ভুলে যাওয়া পাসওয়ার্ডের বেলায় শুধু ব্যর্থ নয়, প্রতিটি অনুরোধ গোনা হয় কেন?"],
      a: [["Because that request always succeeds", "কারণ অনুরোধটি সব সময় সফল হয়"], ["Because that request never has a body", "কারণ অনুরোধটিতে কোনো তথ্য থাকে না"], ["Because that request needs a login", "কারণ অনুরোধটির জন্য লগইন লাগে"]],
      why: ["If only failures counted, an attacker could fill somebody's mailbox.", "শুধু ব্যর্থ অনুরোধ গুনলে আক্রমণকারী কারও মেইলবক্স ভরে ফেলতে পারতেন।"],
    },
  ],
  "dependency-injection": [
    {
      q: ["The service gets a `Mailer` from outside. What does that make easy?", "Service বাইরে থেকে একটি `Mailer` পায়। এতে কী সহজ হয়?"],
      a: [["Testing without sending real mails", "আসল মেইল না পাঠিয়ে পরীক্ষা করা"], ["Sending mails faster", "দ্রুত মেইল পাঠানো"], ["Writing fewer tests", "কম Test লেখা"]],
      why: ["The service knows only the description, so a test can hand over its own mailer.", "Service শুধু বর্ণনাটি চেনে, তাই Test নিজের Mailer দিতে পারে।"],
    },
    {
      q: ["You choose another company for sending mails. What changes in the service?", "ইমেইল পাঠানোর জন্য অন্য একটি প্রতিষ্ঠান বেছে নিলেন। Service-এ কী বদলাতে হবে?"],
      a: [["Nothing, it only knows `Mailer`", "কিছুই না, এটি শুধু `Mailer` চেনে"], ["Every line that sends a mail", "ইমেইল পাঠানোর প্রতিটি লাইন"], ["The rules for the passwords", "পাসওয়ার্ডের নিয়মগুলো"]],
      why: ["You write a new mailer and hand it over in `server.ts`. The service stays as it is.", "নতুন একটি Mailer লিখে `server.ts`-এ সেটি দিয়ে দেন। Service আগের মতোই থাকে।"],
    },
    {
      q: ["When is an interface only one more file to read?", "কখন একটি Interface শুধু পড়ার মতো বাড়তি একটি ফাইল?"],
      a: [["When the function exists only once", "যখন Function-টি একটিই আছে"], ["When the tests use another version", "যখন Test অন্য একটি সংস্করণ ব্যবহার করে"], ["When there are two kinds of mailers", "যখন দুই ধরনের Mailer আছে"]],
      why: ["An interface helps when there are two versions, such as a real mailer and one for tests.", "দুটি সংস্করণ থাকলে Interface কাজে লাগে, যেমন আসল একটি Mailer আর পরীক্ষার জন্য আরেকটি।"],
    },
  ],
  "race-conditions": [
    {
      q: ["Two patients book 10:30 at the same moment. What prevents a double booking?", "দুজন রোগী একই মুহূর্তে ১০:৩০ নিলেন। একসঙ্গে দুজনের বুকিং ঠেকায় কোনটি?"],
      a: [["A unique rule in the database", "ডেটাবেসের Unique নিয়ম"], ["A check before saving", "জমা করার আগে যাচাই"], ["A faster server", "আরও দ্রুত সার্ভার"]],
      why: ["Both checks may say “free”. The database does one thing after the other and refuses the second.", "দুটি যাচাই-ই “খালি” বলতে পারে। ডেটাবেস একটির পর একটি কাজ করে, আর দ্বিতীয়টি ফিরিয়ে দেয়।"],
    },
    {
      q: ["The unique index ends with `WHERE status <> 'cancelled'`. The 10:30 appointment is cancelled. Can someone else book 10:30?", "Unique Index-এর শেষে আছে `WHERE status <> 'cancelled'`। সাড়ে দশটার সময়টি বাতিল হলো। অন্য কেউ কি সেটি নিতে পারবেন?"],
      a: [["Yes, cancelled rows don't count", "হ্যাঁ, বাতিল সারি ধরা হয় না"], ["No, the time stays taken forever", "না, সময়টি আর কখনো খালি হবে না"], ["Yes, but only the same patient", "হ্যাঁ, তবে শুধু আগের সেই রোগী"]],
      why: ["The `WHERE` leaves cancelled rows out of the rule, so the time is free again.", "`WHERE` থাকায় বাতিল সারি নিয়মের বাইরে থাকে। তাই সময়টি আবার খালি হয়ে যায়।"],
    },
    {
      q: ["What is a check before saving still good for?", "জমা রাখার আগে যাচাই করা তাহলে কোন কাজে লাগে?"],
      a: [["For a friendly message", "সুন্দর একটি বার্তা দেখাতে"], ["For complete protection", "পুরোপুরি সুরক্ষা দিতে"], ["For a smaller database", "ডেটাবেস ছোট রাখতে"]],
      why: ["Another request can save right after your check. Only the rule in the database protects you.", "আপনার যাচাইয়ের ঠিক পরেই অন্য অনুরোধ জমা হয়ে যেতে পারে। সুরক্ষা দেয় শুধু ডেটাবেসের নিয়ম।"],
    },
  ],
  "logs-and-shutdown": [
    {
      q: ["What must never appear in a log?", "Log-এ কখনো কী থাকা উচিত নয়?"],
      a: [["Tokens and passwords", "Token ও পাসওয়ার্ড"], ["The status code", "Status Code"], ["The time of the request", "অনুরোধের সময়"]],
      why: ["Many people can read logs, and logs live for a long time.", "Log অনেকে পড়তে পারেন, আর তা অনেক দিন থেকে যায়।"],
    },
    {
      q: ["Docker sends `SIGTERM` while a booking is being saved. What does this server do first?", "একটি সময় জমা হওয়ার মাঝখানে Docker `SIGTERM` পাঠাল। এই সার্ভার আগে কী করবে?"],
      a: [["It finishes the current requests", "হাতের অনুরোধগুলো শেষ করবে"], ["It closes the database at once", "সঙ্গে সঙ্গে ডেটাবেস বন্ধ করবে"], ["It deletes the open bookings", "অসম্পূর্ণ অনুরোধগুলো মুছে ফেলবে"]],
      why: ["Only then does it close the database. The other way round, the booking would be lost.", "তারপরেই ডেটাবেস বন্ধ করে। উল্টো ক্রমে করলে জমার কাজটি হারিয়ে যেত।"],
    },
    {
      q: ["Why does this API leave the part of an address after `?` out of the log?", "এই API ঠিকানার `?` চিহ্নের পরের অংশ Log-এ লেখে না কেন?"],
      a: [["It can contain private data", "সেখানে ব্যক্তিগত তথ্য থাকতে পারে"], ["It is always the same text", "সেখানে সব সময় একই লেখা থাকে"], ["It doesn't reach the server", "সেটি সার্ভার পর্যন্ত পৌঁছায় না"]],
      why: ["A name or a token can stand there, and many people can read logs.", "সেখানে কারও নাম বা Token থাকতে পারে, আর Log অনেকেই পড়তে পারেন।"],
    },
  ],
  "testing-logins": [
    {
      q: ["A test expects `401`, but the route is broken for everybody. What does the test show?", "একটি Test `401` আশা করে, কিন্তু Route-টি সবার জন্যই নষ্ট। Test কী দেখাবে?"],
      a: [["That all is well, which is wrong", "সব ঠিক আছে, যা আসলে ভুল"], ["That the route is broken", "Route-টি নষ্ট"], ["Nothing", "কিছুই না"]],
      why: ["Always test the good case too, so that the test can fail for the right reason.", "সঠিক ক্ষেত্রটিও সব সময় পরীক্ষা করুন, যাতে Test ঠিক কারণেই ব্যর্থ হতে পারে।"],
    },
    {
      q: ["You remove `loginOnly` for a moment, and all tests still pass. What does that show?", "অল্প সময়ের জন্য `loginOnly` সরিয়ে দিলেন, তবু সব পরীক্ষা সফল। এতে কী বোঝা যায়?"],
      a: [["No test checks the protection", "কোনো পরীক্ষাই সুরক্ষা যাচাই করে না"], ["The protection was not needed", "সুরক্ষাটির দরকারই ছিল না"], ["The tests are especially good", "পরীক্ষাগুলো খুবই ভালো"]],
      why: ["A good test notices when the protection is missing.", "সুরক্ষা না থাকলে ভালো একটি পরীক্ষা তা ধরতে পারে।"],
    },
    {
      q: ["What is even more important to test for logins than for other features?", "অন্য কাজের তুলনায় লগইনের বেলায় কী পরীক্ষা করা আরও বেশি জরুরি?"],
      a: [["That forbidden things don't work", "নিষিদ্ধ কাজগুলো যে হচ্ছে না"], ["That the page looks beautiful", "পৃষ্ঠাটি দেখতে যে সুন্দর"], ["That the answer comes quickly", "উত্তর যে দ্রুত আসছে"]],
      why: ["For example a changed token, a link used twice, or a stranger's appointment.", "যেমন বদলে দেওয়া Token, দুবার ব্যবহার করা লিংক বা অন্য রোগীর তথ্য।"],
    },
  ],
  "oauth-and-pkce": [
    {
      q: ["What does the random `state` protect you from?", "এলোমেলো `state` আপনাকে কী থেকে বাঁচায়?"],
      a: [["From a login that a stranger started", "অন্য কারও শুরু করা লগইন থেকে"], ["From a weak password at the other service", "অন্য সেবার দুর্বল পাসওয়ার্ড থেকে"], ["From a token that has expired", "মেয়াদ ফুরানো Token থেকে"]],
      why: ["If `state` doesn't match the one in the browser's cookie, this browser didn't start the login.", "ব্রাউজারের Cookie-তে রাখা মানের সঙ্গে `state` না মিললে বুঝতে হবে লগইনটি এই ব্রাউজার শুরু করেনি।"],
    },
    {
      q: ["Somebody steals the code on its way back to your website. Why can't they use it, thanks to PKCE?", "ওয়েবসাইটে ফেরার পথে কেউ Code-টি চুরি করলেন। PKCE থাকায় তিনি সেটি ব্যবহার করতে পারেন না কেন?"],
      a: [["They don't have the secret", "তাঁর কাছে গোপন মানটি নেই"], ["The code is encrypted with the password", "Code-টি পাসওয়ার্ড দিয়ে Encrypt করা"], ["The code works only on one phone", "Code-টি শুধু একটি ফোনেই কাজ করে"]],
      why: ["The address held only the hash. The secret itself goes straight from your server to the other service.", "ঠিকানায় ছিল শুধু Hash। গোপন মানটি আপনার সার্ভার থেকে সরাসরি অন্য সেবার কাছে যায়।"],
    },
    {
      q: ["Google sends `{ \"sub\": \"1096…\", \"email\": \"nusrat@example.com\" }`. By which value do you find the account later?", "Google পাঠাল `{ \"sub\": \"1096…\", \"email\": \"nusrat@example.com\" }`। পরে কোন মান দিয়ে অ্যাকাউন্টটি খুঁজবেন?"],
      a: ["`sub`", "`email`", ["The name before the `@`", "`@`-এর আগের নাম"]],
      why: ["`sub` stays the same for each person. An address can change, or belong to an account that a stranger made.", "প্রত্যেকের `sub` সব সময় একই থাকে। ঠিকানা বদলাতে পারে, আবার অচেনা কারও তৈরি অ্যাকাউন্টেও থাকতে পারে।"],
    },
  ],
  "two-factor-codes": [
    {
      q: ["The phone is offline. Why does the authenticator app still show the right code?", "ফোনে ইন্টারনেট নেই। তবু Authenticator App ঠিক কোড দেখায় কেন?"],
      a: [["It needs only the secret and the time", "তার লাগে শুধু গোপন মান আর সময়"], ["It has stored the codes for a whole year", "সে পুরো বছরের কোড জমিয়ে রেখেছে"], ["It gets the code in a text message", "সে কোডটি SMS-এ পায়"]],
      why: ["The app and the server calculate the same code, each for itself.", "App ও সার্ভার আলাদা আলাদাভাবে একই কোড হিসাব করে।"],
    },
    {
      q: ["Why does the server save the step of the last code?", "সার্ভার শেষ কোডের `step` জমা রাখে কেন?"],
      a: [["So that the code works only once", "যাতে কোডটি একবারই কাজ করে"], ["So that it can send the code by mail", "যাতে কোডটি ইমেইলে পাঠাতে পারে"], ["So that the phone can set its clock", "যাতে ফোন তার ঘড়ি ঠিক করতে পারে"]],
      why: ["Without it, somebody who watched you type could use the same code for some seconds more.", "এটি না থাকলে কোড লেখার সময় যিনি দেখে ফেলেছেন, তিনি আরও কিছু সেকেন্ড সেটি ব্যবহার করতে পারতেন।"],
    },
    {
      q: ["After the right password, an API answers `{ \"accessToken\": \"…\", \"needsCode\": true }`. What is wrong?", "পাসওয়ার্ড ঠিক হওয়ার পর API উত্তর দিল `{ \"accessToken\": \"…\", \"needsCode\": true }`। ভুল কোথায়?"],
      a: [["The token comes before the code", "কোডের আগেই Token দেওয়া হয়েছে"], ["The word `needsCode` is a secret", "`needsCode` কথাটি গোপন রাখার কথা"], ["The password must be asked twice", "পাসওয়ার্ড দুবার চাওয়ার কথা"]],
      why: ["Whoever calls the API directly takes the token and never enters a code.", "যিনি সরাসরি API-তে অনুরোধ পাঠান, তিনি Token নিয়ে নেন, কোড আর দেন না।"],
    },
  ],
  "csrf-and-xss": [
    {
      q: ["Your token is in a JavaScript variable and goes out in the `Authorization` header. Which attack can steal it?", "আপনার Token আছে JavaScript-এর একটি Variable-এ, আর যায় `Authorization` Header-এ। কোন আক্রমণ সেটি চুরি করতে পারে?"],
      a: ["XSS", "CSRF", ["Both of them", "দুটিই"]],
      why: ["Another website can't make the browser add this header. A script inside your page can read the variable.", "অন্য ওয়েবসাইট ব্রাউজারকে দিয়ে এই Header যোগ করাতে পারে না। কিন্তু পৃষ্ঠার ভেতরের Script Variable-টি পড়তে পারে।"],
    },
    {
      q: ["The API refuses every `POST` without the header `X-Clinic-Website`. Why does that stop a form on another website?", "`X-Clinic-Website` Header ছাড়া কোনো `POST` এলে API ফিরিয়ে দেয়। এতে অন্য ওয়েবসাইটের ফর্ম আটকায় কেন?"],
      a: [["A form can't add headers", "ফর্ম Header যোগ করতে পারে না"], ["A form can't send `POST`", "ফর্ম `POST` পাঠাতে পারে না"], ["The header is a secret password", "Header-টি একটি গোপন পাসওয়ার্ড"]],
      why: ["The value needs no secret. Only a script can add the header, and on another website it needs the permission of CORS.", "মানটি গোপন হওয়ার দরকার নেই। Header যোগ করতে পারে শুধু Script, আর অন্য ওয়েবসাইট থেকে তার লাগে CORS-এর অনুমতি।"],
    },
    {
      q: ["A patient writes `<script>…</script>` as the reason for a visit. What does the browser do under `script-src 'nonce-R4nd0m'`?", "রোগী সমস্যার ঘরে লিখলেন `<script>…</script>`। `script-src 'nonce-R4nd0m'` থাকলে ব্রাউজার কী করবে?"],
      a: [["It doesn't run the script", "Script-টি চালাবে না"], ["It runs the script only once", "Script-টি একবারই চালাবে"], ["It closes the whole page", "পুরো পৃষ্ঠাটি বন্ধ করে দেবে"]],
      why: ["The script doesn't carry the nonce of this answer. Escape the text as well, so that it never becomes a script.", "Script-টিতে এই উত্তরের Nonce নেই। লেখাটি Escape-ও করুন, যাতে তা কখনো Script হয়ে না ওঠে।"],
    },
  ],
  "signing-key-rotation": [
    {
      q: ["A report service has to check your tokens. What do you give it?", "প্রতিবেদন তৈরির একটি প্রোগ্রাম আপনার Token যাচাই করবে। তাকে কী দেবেন?"],
      a: [["The list of public keys", "Public Key-এর তালিকা"], ["The current private key", "এখনকার Private Key"], ["The `JWT_SECRET` of the API", "API-এর গোপন `JWT_SECRET`"]],
      why: ["With the other two, it could also make tokens, for example one for an admin.", "বাকি দুটি দিয়ে সে নিজেও Token বানাতে পারত, যেমন একজন অ্যাডমিনের নামে।"],
    },
    {
      q: ["The header of a token says `{ \"alg\": \"ES256\", \"kid\": \"k7\" }`. What is `kid` for?", "একটি Token-এর Header-এ আছে `{ \"alg\": \"ES256\", \"kid\": \"k7\" }`। `kid` কী কাজে লাগে?"],
      a: [["It names the key to check with", "যাচাইয়ের Key কোনটি, তা জানায়"], ["It names the user of the token", "Token-টি কোন ব্যবহারকারীর, তা জানায়"], ["It contains the key itself", "এর ভেতরে Key-টিই থাকে"]],
      why: ["The list holds several keys. The program takes the one with this id, and only from its own list.", "তালিকায় কয়েকটি Key থাকে। প্রোগ্রাম এই পরিচয়ের Key-টি নেয়, আর নেয় শুধু নিজের তালিকা থেকেই।"],
    },
    {
      q: ["You changed the signing key at noon, and since then everybody gets `401`. What probably happened?", "দুপুরে স্বাক্ষরের Key বদলালেন, তারপর থেকে সবাই `401` পাচ্ছেন। সম্ভবত কী হয়েছে?"],
      a: [["The old key was deleted at once", "পুরোনো Key সঙ্গে সঙ্গে মুছে ফেলা হয়েছে"], ["The new key was published too early", "নতুন Key আগেভাগে তালিকায় দেওয়া হয়েছে"], ["The list contains more than one key", "তালিকায় একাধিক Key আছে"]],
      why: ["Tokens signed in the morning still need the old public key, until they expire.", "সকালে স্বাক্ষর করা Token-এর মেয়াদ থাকা পর্যন্ত পুরোনো Public Key লাগে।"],
    },
  ],
  "account-enumeration": [
    {
      q: ["Both answers say \"The email address or the password is wrong\". One takes 5 ms and the other 250 ms. What does a stranger learn?", "দুটি উত্তরেই লেখা \"The email address or the password is wrong\"। একটি আসে ৫ ms-এ, অন্যটি ২৫০ ms-এ। অচেনা কেউ এতে কী জানতে পারেন?"],
      a: [["Which address has an account", "কোন ঠিকানার অ্যাকাউন্ট আছে"], ["How long the password is", "পাসওয়ার্ডটি কত লম্বা"], ["Nothing, the texts are the same", "কিছুই না, দুটি লেখা তো একই"]],
      why: ["Only for a real account was the slow hash compared. Do the same work in both cases.", "ধীর Hash মেলানো হয়েছে শুধু সত্যিকারের অ্যাকাউন্টের বেলায়। দুই ক্ষেত্রেই একই কাজ করুন।"],
    },
    {
      q: ["Why does `quietRegister` answer before it looks into the database?", "`quietRegister` ডেটাবেস দেখার আগেই উত্তর দেয় কেন?"],
      a: [["Then it can't depend on the result", "তাহলে তা ফলাফলের ওপর নির্ভর করে না"], ["Then the database can't be attacked", "তাহলে ডেটাবেসে আক্রমণ করা যায় না"], ["Then the mail arrives before the answer", "তাহলে উত্তরের অনেক আগেই ইমেইল পৌঁছায়"]],
      why: ["Text, status code and time are the same for everybody. The mail tells the owner of the address the rest.", "লেখা, Status Code ও সময় সবার জন্য একই হয়। বাকিটা ইমেইল থেকে জানেন শুধু ঠিকানার মালিক।"],
    },
    {
      q: ["`timingSafeEqual(Buffer.from(\"abc\"), Buffer.from(\"abcd\"))` What happens?", "`timingSafeEqual(Buffer.from(\"abc\"), Buffer.from(\"abcd\"))` লিখলে কী হবে?"],
      a: [["It throws an error", "একটি ত্রুটি হবে"], ["It returns `false`", "`false` আসবে"], ["It compares three letters", "তিনটি অক্ষর মিলিয়ে দেখবে"]],
      why: ["Both sides must have the same length. Compare two SHA-256 hashes, which are always 32 bytes long.", "দুই পাশের দৈর্ঘ্য সমান হতে হয়। তাই দুটি SHA-256 Hash মেলান, সেগুলো সব সময় ৩২ Byte লম্বা।"],
    },
  ],
};
