// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "feature-folders": [
    {
      q: ["What do the controller, the service and the repository each do?", "Controller, Service ও Repository-র কাজ কী কী?"],
      a: ["The controller reads the request and sends the answer. The service knows the rules, for example that a patient may only cancel. The repository holds all the SQL. So each part has one job and is easy to find.", "Controller অনুরোধ পড়ে এবং উত্তর পাঠায়। Service নিয়মগুলো জানে, যেমন রোগী শুধু বাতিল করতে পারবেন। Repository-তে সব SQL থাকে। এভাবে প্রতিটি অংশের একটিই কাজ, আর তা খুঁজে পাওয়াও সহজ।"],
    },
    {
      q: ["Why would you sort the code by feature and not by kind of file?", "ফাইলের ধরন অনুযায়ী না সাজিয়ে কাজ অনুযায়ী কোড সাজাবেন কেন?"],
      a: ["Things that change together then lie together. If a rule about appointments changes, I open only the folder `features/appointments`. With one folder for all controllers and one for all services, I would have to jump between many folders.", "যেগুলো একসঙ্গে বদলায়, সেগুলো তখন একসঙ্গেই থাকে। সময় নেওয়ার কোনো নিয়ম বদলালে আমি শুধু `features/appointments` ফোল্ডারটি খুলি। সব Controller এক ফোল্ডারে আর সব Service আরেক ফোল্ডারে থাকলে বারবার এক ফোল্ডার থেকে অন্যটিতে যেতে হতো।"],
    },
  ],
  "zod-validation": [
    {
      q: ["What is Zod, and why do we need it if we already use TypeScript?", "Zod কী? TypeScript থাকার পরেও এটি লাগে কেন?"],
      a: ["Zod is a library that checks values while the program runs. TypeScript checks only my own code before it runs, so it can't know what a stranger sends to the API. With Zod, I describe the values once and get both the check and the type.", "Zod এমন একটি Library, যা প্রোগ্রাম চলার সময় মান যাচাই করে। TypeScript শুধু আমার লেখা কোড আগে থেকে যাচাই করে, তাই অচেনা কেউ API-তে কী পাঠাবেন তা জানে না। Zod-এ মানগুলোর বর্ণনা একবার লিখলেই যাচাই ও Type দুটিই পাওয়া যায়।"],
    },
    {
      q: ["What can happen if an API saves the whole body of a request without a list of allowed fields?", "কোন কোন ঘর নেওয়া যাবে তা ঠিক না করে অনুরোধের সবকিছু জমা রাখলে কী হতে পারে?"],
      a: ["Somebody can set fields that they should never touch. For example, they add `role` with the value admin to the registration and become an admin. I prevent that with `z.strictObject`, which refuses every field that I didn't describe.", "কেউ এমন ঘরের মান বসিয়ে দিতে পারেন, যেটিতে তাঁর হাত দেওয়ার কথা নয়। যেমন নিবন্ধনের সঙ্গে `role`-এর মান admin পাঠিয়ে তিনি অ্যাডমিন হয়ে যেতে পারেন। আমি `z.strictObject` দিয়ে তা ঠেকাই, কারণ বর্ণনায় নেই এমন কোনো ঘর এটি গ্রহণ করে না।"],
    },
  ],
  "one-answer-shape": [
    {
      q: ["Why should all answers of an API have the same shape?", "একটি API-এর সব উত্তরের গঠন একই হওয়া উচিত কেন?"],
      a: ["Then the website needs only one piece of code to read them. In this API, a good answer has `data` and a problem has `error`. The website looks for `error` and always knows where the message is.", "তাহলে উত্তর পড়তে ওয়েবসাইটের একটিমাত্র কোডই যথেষ্ট। এই API-তে কাজ সফল হলে `data` থাকে, আর সমস্যা হলে থাকে `error`। ওয়েবসাইট শুধু `error` আছে কি না দেখে, আর বার্তাটি কোথায় পাওয়া যাবে তা সব সময় জানে।"],
    },
    {
      q: ["How would you handle errors in Express without writing the same code in every route?", "প্রতিটি Route-এ একই কোড না লিখে Express-এ ত্রুটি সামলাবেন কীভাবে?"],
      a: ["I throw an error with a status and a code, and one error middleware at the end turns it into the answer. Express 5 also passes on errors from `async` functions by itself. Unknown errors go to the log, and the visitor only reads that something went wrong.", "আমি Status ও কোডসহ একটি ত্রুটি ছুড়ে দিই, আর শেষে থাকা একটি Error Middleware সেটিকে উত্তরে বদলে দেয়। Express 5 `async` Function-এর ত্রুটিও নিজে থেকেই সেখানে পাঠায়। অচেনা ত্রুটি Log-এ লেখা হয়, আর ব্যবহারকারী শুধু জানেন যে কিছু একটা সমস্যা হয়েছে।"],
    },
  ],
  "authentication-vs-authorization": [
    {
      q: ["What is the difference between authentication and authorization?", "Authentication ও Authorization-এর পার্থক্য কী?"],
      a: ["Authentication asks who you are, and authorization asks whether you may do this. A login is authentication. The rule that only admins may add a doctor is authorization. Authentication always comes first.", "Authentication জানতে চায় আপনি কে, আর Authorization জানতে চায় এই কাজের অধিকার আপনার আছে কি না। লগইন হলো Authentication। শুধু অ্যাডমিন ডাক্তার যোগ করতে পারবেন, এই নিয়মটি Authorization। সব সময় Authentication আগে আসে।"],
    },
    {
      q: ["When do you answer with `401`, and when with `403`?", "কখন `401` আর কখন `403` উত্তর দেবেন?"],
      a: ["I send `401` if I don't know who is asking, for example because the token is missing or has ended. A new login can help then. I send `403` if I know the person, but they don't have the right. Logging in again changes nothing.", "কে অনুরোধ করছেন তা জানা না গেলে `401` দিই, যেমন Token নেই বা তার মেয়াদ শেষ। তখন আবার লগইন করলে কাজ হতে পারে। মানুষটিকে চিনি, কিন্তু তাঁর অধিকার নেই, এমন হলে `403` দিই। তখন আবার লগইন করেও লাভ নেই।"],
    },
  ],
  "password-hashing": [
    {
      q: ["How do you store passwords safely?", "পাসওয়ার্ড নিরাপদে কীভাবে জমা রাখবেন?"],
      a: ["I never store the password itself, only a hash from a slow algorithm such as bcrypt or Argon2id. A hash can't be turned back. At login, I do the same calculation with the entered password and compare the results.", "পাসওয়ার্ড কখনো সরাসরি জমা রাখি না। রাখি bcrypt বা Argon2id-এর মতো ধীর Algorithm-এর তৈরি Hash। Hash থেকে আসল পাসওয়ার্ড আর বের করা যায় না। লগইনের সময় দেওয়া পাসওয়ার্ড দিয়ে একই হিসাব করে ফলাফল মিলিয়ে দেখি।"],
    },
    {
      q: ["What is a salt, and what does the cost of bcrypt change?", "Salt কী? bcrypt-এর Cost বদলালে কী হয়?"],
      a: ["A salt is a random value that is added to each password, so equal passwords get different hashes. An attacker then has to attack each hash separately. The cost says how slow bcrypt is: each step up doubles the work, for the server and for the attacker.", "Salt হলো প্রতিটি পাসওয়ার্ডের সঙ্গে যোগ করা এলোমেলো একটি মান। তাই একই পাসওয়ার্ডের Hash-ও আলাদা হয়, আর আক্রমণকারীকে প্রতিটি Hash আলাদা করে ভাঙার চেষ্টা করতে হয়। Cost ঠিক করে bcrypt কতটা ধীর হবে। এক ধাপ বাড়ালে সার্ভার ও আক্রমণকারী দুজনেরই কাজ দ্বিগুণ হয়।"],
    },
  ],
  "register-and-login": [
    {
      q: ["What happens on the server during a registration and during a login?", "নিবন্ধন ও লগইনের সময় সার্ভারে কী কী হয়?"],
      a: ["At the registration, the server checks the values, makes a hash of the password and saves the new person. At the login, it finds the person by the email address and compares the password with the hash. If it fits, it gives out tokens.", "নিবন্ধনের সময় সার্ভার তথ্য যাচাই করে, পাসওয়ার্ডের Hash তৈরি করে এবং নতুন মানুষটির তথ্য জমা রাখে। লগইনের সময় ইমেইল ঠিকানা দিয়ে মানুষটিকে খুঁজে পাসওয়ার্ডটি Hash-এর সঙ্গে মিলিয়ে দেখে। মিলে গেলে Token দেয়।"],
    },
    {
      q: ["How can a login tell strangers who has an account, and how do you prevent it?", "লগইন থেকে অচেনা মানুষ কীভাবে জানতে পারেন কার অ্যাকাউন্ট আছে? তা ঠেকাবেন কীভাবে?"],
      a: ["There are two ways: different messages and different times. So I give one answer for both mistakes: the email address or the password is wrong. I also compare a hash when there is no such person, so that both answers take equally long.", "দুভাবে জানা যায়: আলাদা বার্তা থেকে, আর উত্তর আসার সময় থেকে। তাই দুই ভুলের জন্য একই উত্তর দিই: ইমেইল ঠিকানা বা পাসওয়ার্ড ভুল। এমন কেউ না থাকলেও একটি Hash মিলিয়ে দেখি, যাতে দুই উত্তরেই সমান সময় লাগে।"],
    },
  ],
  "api-documentation": [
    {
      q: ["What is OpenAPI, and who uses such a description?", "OpenAPI কী? এই বর্ণনা কারা ব্যবহার করেন?"],
      a: ["OpenAPI is a standard way to describe the addresses, values and answers of an API. People read it as a page in Swagger UI and try out requests there. Tools such as Postman can import the same description.", "একটি API-এর ঠিকানা, তথ্য ও উত্তর লিখে রাখার প্রচলিত নিয়ম হলো OpenAPI। মানুষ Swagger UI-এর পৃষ্ঠায় তা পড়েন এবং সেখানেই অনুরোধ পাঠিয়ে দেখেন। Postman-এর মতো টুলও একই বর্ণনা নিতে পারে।"],
    },
    {
      q: ["How would you make sure that no new route is missing from the documentation?", "নতুন কোনো Route যেন নথি থেকে বাদ না পড়ে, তা কীভাবে নিশ্চিত করবেন?"],
      a: ["I make the documentation from the code, using the same schemas that check the requests. I also write a test that compares the list of routes with the description. If somebody adds a route without describing it, the test fails.", "যে Schema দিয়ে অনুরোধ যাচাই হয়, সেই কোড থেকেই নথি তৈরি করি। সেই সঙ্গে একটি পরীক্ষা লিখি, যা Route-এর তালিকা বর্ণনার সঙ্গে মিলিয়ে দেখে। কেউ বর্ণনা ছাড়া Route যোগ করলে পরীক্ষাটি ব্যর্থ হয়।"],
    },
  ],
  jwt: [
    {
      q: ["What is a JWT, and which parts does it have?", "JWT কী? এর কয়টি অংশ ও কী কী?"],
      a: ["A JWT is a small signed note that shows who somebody is. It has three parts with dots between them: the header, the content and the signature. The content holds, for example, the id of the user and the time when the token ends.", "JWT হলো স্বাক্ষর করা ছোট একটি চিরকুট, যা কারও পরিচয় জানায়। এর তিনটি অংশ: Header, মূল তথ্য ও স্বাক্ষর। মাঝে একটি করে ডট থাকে। মূল তথ্যে থাকে, যেমন, ব্যবহারকারীর পরিচয়-নম্বর ও মেয়াদ শেষের সময়।"],
    },
    {
      q: ["A JWT is signed but not encrypted. What does that mean for you?", "JWT-তে স্বাক্ষর থাকে, কিন্তু লেখা গোপন থাকে না। এর মানে কী?"],
      a: ["The signature shows whether somebody has changed the token. But everyone who has the token can read its content. So I put only ids and times in it, and never a password or a diagnosis. The secret for the signature stays on the server.", "কেউ Token বদলেছেন কি না, তা স্বাক্ষর থেকে বোঝা যায়। কিন্তু Token যাঁর হাতে আছে, তিনিই ভেতরের তথ্য পড়তে পারেন। তাই এতে শুধু পরিচয়-নম্বর ও সময় রাখি, পাসওয়ার্ড বা অসুখের নাম কখনো নয়। স্বাক্ষরের গোপন চাবি সার্ভারেই থাকে।"],
    },
  ],
  "cookies-and-headers": [
    {
      q: ["Where does a website keep the access token and the refresh token?", "ওয়েবসাইট Access Token ও Refresh Token কোথায় রাখে?"],
      a: ["The access token lives for a few minutes in a variable of the website and is sent in the `Authorization` header. The refresh token lives for days, so it is in an `HttpOnly` cookie. JavaScript can't read that cookie, and the browser sends it by itself.", "Access Token-এর মেয়াদ কয়েক মিনিট। এটি ওয়েবসাইটের একটি Variable-এ থাকে এবং `Authorization` Header-এ যায়। Refresh Token কয়েক দিন চলে, তাই তা থাকে `HttpOnly` Cookie-তে। JavaScript সেই Cookie পড়তে পারে না, ব্রাউজার নিজেই তা পাঠায়।"],
    },
    {
      q: ["What is the difference between XSS and CSRF?", "XSS ও CSRF-এর পার্থক্য কী?"],
      a: ["With XSS, a harmful script runs inside my own page and can read what the page can read, for example `localStorage`. With CSRF, another website makes the browser send a request in the visitor's name. `httpOnly` keeps scripts away from the cookie, and `sameSite` helps against CSRF.", "XSS-এ ক্ষতিকর Script আমার পৃষ্ঠার ভেতরেই চলে, আর পৃষ্ঠা যা পড়তে পারে তা-ই পড়ে, যেমন `localStorage`। CSRF-এ অন্য একটি ওয়েবসাইট ব্রাউজারকে দিয়ে ব্যবহারকারীর নামে অনুরোধ পাঠায়। `httpOnly` থাকলে Script Cookie পড়তে পারে না, আর `sameSite` CSRF ঠেকাতে সাহায্য করে।"],
    },
  ],
  "protected-routes": [
    {
      q: ["What is a guard in Express?", "Express-এ Guard কী?"],
      a: ["A guard is a middleware that stands in front of a route. It reads the token from the `Authorization` header and finds the person. If there is nobody, it stops the request with `401`. Otherwise it calls `next`, and the route can be sure that somebody is logged in.", "Guard হলো Route-এর সামনে থাকা একটি Middleware। এটি `Authorization` Header থেকে Token পড়ে মানুষটিকে খুঁজে বের করে। কাউকে না পেলে `401` দিয়ে অনুরোধ থামায়। পেলে `next` চালায়, আর Route নিশ্চিত থাকে যে কেউ লগইন করেছেন।"],
    },
    {
      q: ["What happens if a guard neither calls `next` nor sends an answer?", "Guard যদি `next` না চালায়, আবার উত্তরও না পাঠায়, তাহলে কী হয়?"],
      a: ["The request gets stuck. The route behind the guard never runs, and the browser waits until it gives up. So every way through a guard must end in one of two things: it calls `next`, or it throws an error that becomes an answer such as `401`.", "অনুরোধটি আটকে যায়। Guard-এর পেছনের Route কখনো চলে না, আর ব্রাউজার অপেক্ষা করতে করতে একসময় হাল ছেড়ে দেয়। তাই Guard-এর প্রতিটি পথ দুটির একটিতে শেষ হতে হবে: হয় `next` চালাবে, নয়তো ত্রুটি ছুড়ে দেবে, যা থেকে `401`-এর মতো উত্তর তৈরি হয়।"],
    },
  ],
  roles: [
    {
      q: ["What is role-based access control (RBAC)?", "Role-Based Access Control (RBAC) কী?"],
      a: ["The rights belong to roles, and people get a role. In the clinic, a receptionist may see all appointments, and an admin may also manage doctors. If someone gets a new job, I change only the role and not a long list of rights.", "এই পদ্ধতিতে অধিকার থাকে ভূমিকার, আর মানুষকে একটি ভূমিকা দেওয়া হয়। ক্লিনিকে অভ্যর্থনাকর্মী সবার সময়সূচি দেখতে পারেন, অ্যাডমিন ডাক্তারদের তালিকাও সামলান। কারও দায়িত্ব বদলালে অধিকারের লম্বা তালিকা নয়, শুধু ভূমিকাটি বদলাই।"],
    },
    {
      q: ["Should the role come from the token or from the database?", "ভূমিকাটি Token থেকে নেওয়া উচিত, নাকি ডেটাবেস থেকে?"],
      a: ["From the token, it is faster, because no query is needed. But then a person keeps the old role until the token ends. From the database, a change works at once. This API reads the session with every request anyway, so it takes the role from there.", "Token থেকে নিলে দ্রুত হয়, কারণ কোনো Query লাগে না। কিন্তু তখন Token-এর মেয়াদ শেষ না হওয়া পর্যন্ত পুরোনো ভূমিকাই থেকে যায়। ডেটাবেস থেকে নিলে পরিবর্তন সঙ্গে সঙ্গে কাজ করে। এই API এমনিতেই প্রতিটি অনুরোধে Session দেখে, তাই ভূমিকাও সেখান থেকে নেয়।"],
    },
  ],
  ownership: [
    {
      q: ["What is IDOR? Give an example.", "IDOR কী? একটি উদাহরণ দিন।"],
      a: ["IDOR means insecure direct object reference. The API gives out an object by its id, but doesn't check whether it belongs to the person. For example, my appointment is number 7, I ask for number 8, and I can read about a stranger's illness.", "IDOR মানে Insecure Direct Object Reference। API পরিচয়-নম্বর দেখে তথ্য দিয়ে দেয়, কিন্তু তা মানুষটির নিজের কি না, যাচাই করে না। যেমন আমার সময়সূচি ৭ নম্বর, আমি ৮ নম্বর চাইলাম, আর অচেনা একজনের অসুখের কথা পড়ে ফেললাম।"],
    },
    {
      q: ["Would long random ids instead of 7 and 8 solve the problem?", "৭ বা ৮-এর বদলে লম্বা এলোমেলো নম্বর দিলেই কি সমস্যার সমাধান হবে?"],
      a: ["They make guessing harder, but they aren't a protection. An id can leak through a link, a log or a screenshot. The API must still compare the owner of the object with the person from the login, every time it reads or changes something.", "তাতে অনুমান করা কঠিন হয়, কিন্তু সুরক্ষা হয় না। কোনো লিংক, Log বা Screenshot থেকে নম্বরটি জানাজানি হতে পারে। তাই কিছু পড়া বা বদলানোর আগে API-কে প্রতিবার দেখতে হবে, তথ্যটি লগইন করা মানুষটিরই কি না।"],
    },
  ],
  "refresh-tokens": [
    {
      q: ["Why do we use two tokens, an access token and a refresh token?", "Access Token ও Refresh Token, দুটি Token ব্যবহার করা হয় কেন?"],
      a: ["The access token goes with every request, so it ends after a few minutes. A stolen one is soon worthless. The refresh token is sent rarely and only gets a new access token. So people stay logged in without typing the password again and again.", "Access Token প্রতিটি অনুরোধের সঙ্গে যায়, তাই তার মেয়াদ কয়েক মিনিট। চুরি হলেও শিগগিরই অকেজো হয়ে যায়। Refresh Token কম পাঠানো হয়, আর তা দিয়ে শুধু নতুন Access Token নেওয়া যায়। তাই বারবার পাসওয়ার্ড না লিখেও লগইন থাকা যায়।"],
    },
    {
      q: ["What is refresh token rotation, and how does it notice a theft?", "Refresh Token Rotation কী? এতে চুরি কীভাবে ধরা পড়ে?"],
      a: ["Each refresh token works only once, and the client gets a new one every time. If an old one comes back, two people must have a copy. The server can't know who the thief is, so it ends the session, and the real person logs in again.", "প্রতিটি Refresh Token একবারই কাজ করে, আর প্রতিবার নতুন একটি দেওয়া হয়। পুরোনো একটি আবার এলে বোঝা যায়, দুজনের কাছে তার কপি আছে। কে চোর, সার্ভার তা জানে না। তাই Session শেষ করে দেয়, আর আসল মানুষটি আবার লগইন করেন।"],
    },
  ],
  "logout-and-blocking": [
    {
      q: ["Why is logging out difficult with a JWT?", "JWT ব্যবহার করলে লগআউট করানো কঠিন কেন?"],
      a: ["A JWT carries everything that is needed to check it, so it is valid until its time ends. The server can't take it back. If I only delete it in the browser, a copy still works. For a real logout, the server has to remember something, for example a session.", "যাচাই করতে যা লাগে, JWT-র ভেতরেই তা থাকে। তাই মেয়াদ শেষ না হওয়া পর্যন্ত এটি চলে, সার্ভার ফিরিয়ে নিতে পারে না। শুধু ব্রাউজার থেকে মুছলে তার কপি কাজ করতেই থাকে। সত্যিকারের লগআউটের জন্য সার্ভারকে কিছু মনে রাখতে হয়, যেমন একটি Session।"],
    },
    {
      q: ["What does it cost to check the session with every request, and what do you get?", "প্রতিটি অনুরোধে Session যাচাই করলে খরচ কী, আর লাভ কী?"],
      a: ["It costs one small query for each request. In return, logging out, blocking an account and a new password work at once and not only after 15 minutes. For a clinic with private data, that is worth it. A very large service might accept the short delay instead.", "প্রতিটি অনুরোধে ছোট একটি Query বেশি লাগে। বিনিময়ে লগআউট, অ্যাকাউন্ট বন্ধ করা ও নতুন পাসওয়ার্ড ১৫ মিনিট পরে নয়, সঙ্গে সঙ্গে কার্যকর হয়। ব্যক্তিগত তথ্য থাকা একটি ক্লিনিকের জন্য এটি লাভজনক। খুব বড় কোনো সেবা হয়তো এই অল্প দেরিটুকু মেনে নেবে।"],
    },
  ],
  "password-reset": [
    {
      q: ["How does “forgot password” work, step by step?", "“পাসওয়ার্ড ভুলে গেছি” ধাপে ধাপে কীভাবে কাজ করে?"],
      a: ["The person enters the email address. The server makes a long random token, saves only its hash with an end time, and mails a link with the token. If the link is opened in time, the person chooses a new password. The token is then deleted, and all sessions end.", "মানুষটি ইমেইল ঠিকানা লেখেন। সার্ভার লম্বা ও এলোমেলো একটি Token তৈরি করে, মেয়াদসহ শুধু তার Hash জমা রাখে এবং লিংকটি ইমেইলে পাঠায়। সময়ের মধ্যে লিংক খুললে তিনি নতুন পাসওয়ার্ড ঠিক করেন। এরপর Token মুছে যায়, আর সব Session শেষ হয়।"],
    },
    {
      q: ["Why do all sessions end when somebody sets a new password?", "কেউ নতুন পাসওয়ার্ড দিলে সব Session শেষ করা হয় কেন?"],
      a: ["People often change the password because somebody else knows it. That stranger may still be logged in on another device. If the old sessions went on, the new password wouldn't help. So everybody has to log in again with the new one.", "অনেকে পাসওয়ার্ড বদলান, কারণ অন্য কেউ তা জেনে গেছেন। সেই মানুষটি হয়তো অন্য কোনো Device-এ এখনো লগইন করা। পুরোনো Session চলতে থাকলে নতুন পাসওয়ার্ডে লাভ হতো না। তাই সবাইকে নতুন পাসওয়ার্ড দিয়ে আবার লগইন করতে হয়।"],
    },
  ],
  "rate-limits-and-headers": [
    {
      q: ["What is a rate limit, and why does a login need one?", "Rate Limit কী? লগইনে এটি লাগে কেন?"],
      a: ["A rate limit allows only a certain number of requests in a certain time. Without it, a program could try thousands of passwords per minute. In this API, an internet address gets the code `429` after 20 failed attempts in 15 minutes.", "নির্দিষ্ট সময়ে কতগুলো অনুরোধ নেওয়া হবে, Rate Limit তা ঠিক করে দেয়। এটি না থাকলে একটি প্রোগ্রাম মিনিটে হাজার হাজার পাসওয়ার্ড দিয়ে চেষ্টা করতে পারত। এই API-তে ১৫ মিনিটে ২০ বার ভুল হলে সেই ইন্টারনেট ঠিকানা `429` কোড পায়।"],
    },
    {
      q: ["What does Helmet do, and what does it not do?", "Helmet কী করে, আর কী করে না?"],
      a: ["Helmet adds headers that tell the browser to be careful, for example not to show my page inside another website. It doesn't check requests, passwords or rights. So it is one more layer of protection and can't replace validation, guards or rate limits.", "Helmet কয়েকটি Header যোগ করে, যা ব্রাউজারকে সতর্ক থাকতে বলে। যেমন অন্য ওয়েবসাইটের ভেতরে আমার পৃষ্ঠা দেখানো যাবে না। এটি অনুরোধ, পাসওয়ার্ড বা অধিকার যাচাই করে না। তাই এটি বাড়তি একটি সুরক্ষা, কিন্তু তথ্য যাচাই, Guard বা Rate Limit-এর বিকল্প নয়।"],
    },
  ],
  "dependency-injection": [
    {
      q: ["What is dependency injection? Give an example.", "Dependency Injection কী? একটি উদাহরণ দিন।"],
      a: ["A part of the program doesn't create its helpers itself, but receives them from outside. For example, the service gets a `Mailer` when it is created. The real program hands over one that sends mails, and the tests hand over one that only collects them.", "প্রোগ্রামের কোনো অংশ তার সহায়কদের নিজে তৈরি করে না, বাইরে থেকে পায়। যেমন Service তৈরি হওয়ার সময় একটি `Mailer` পায়। আসল প্রোগ্রাম এমন একটি দেয় যা ইমেইল পাঠায়, আর পরীক্ষাগুলো দেয় এমন একটি যা ইমেইল শুধু জমিয়ে রাখে।"],
    },
    {
      q: ["What do the five letters of SOLID stand for, in simple words?", "SOLID-এর পাঁচটি অক্ষরের মানে সহজ কথায় কী?"],
      a: ["S: each part has one job. O: I add new things without changing the old code. L: every version keeps the same promises. I: a part asks only for what it needs. D: I depend on a description and not on one product. Together, they make code easier to change.", "S: প্রতিটি অংশের একটিই কাজ। O: পুরোনো কোড না বদলে নতুন কিছু যোগ করা। L: প্রতিটি সংস্করণ একই প্রতিশ্রুতি রাখে। I: শুধু যা দরকার, তা-ই চাওয়া। D: নির্দিষ্ট পণ্যের ওপর নয়, বর্ণনার ওপর নির্ভর করা। সব মিলিয়ে কোড বদলানো সহজ হয়।"],
    },
  ],
  "race-conditions": [
    {
      q: ["What is a race condition? Give an example.", "Race Condition কী? একটি উদাহরণ দিন।"],
      a: ["The result depends on which of two actions is faster. For example, two patients want 10:30. Both requests look first and see that the time is free, and then both save. Now two people have the same appointment.", "দুটি কাজের কোনটি আগে শেষ হয়, ফলাফল যখন তার ওপর নির্ভর করে, তাকে Race Condition বলে। যেমন দুজন রোগী সাড়ে দশটার সময় চান। দুটি অনুরোধই আগে দেখে সময়টি খালি, তারপর দুটিই জমা হয়। ফলে একই সময় দুজন পেয়ে যান।"],
    },
    {
      q: ["Why does a unique index solve this better than an `if` in your code?", "কোডে `if` লেখার চেয়ে Unique Index এই সমস্যার ভালো সমাধান কেন?"],
      a: ["Between my `if` and the saving, another request can come in, and there may even be several servers. The database sees all of them and checks the rule in the moment of saving. The second row is refused, and I turn that error into a friendly message.", "আমার `if` আর জমা রাখার মাঝখানে অন্য অনুরোধ ঢুকে পড়তে পারে, এমনকি সার্ভারও একাধিক হতে পারে। ডেটাবেস সবগুলোই দেখে এবং জমা রাখার মুহূর্তেই নিয়মটি যাচাই করে। দ্বিতীয় সারিটি গ্রহণ করা হয় না, আর সেই ত্রুটিকে আমি সুন্দর একটি বার্তায় বদলে দিই।"],
    },
  ],
  "logs-and-shutdown": [
    {
      q: ["What is a health check, and who uses it?", "অবস্থা যাচাই বা Health Check কী? কে এটি ব্যবহার করে?"],
      a: ["It is an address such as `/health` that says whether the program and its database answer. People rarely open it. Docker or a load balancer asks it again and again. A load balancer can then stop sending requests to a server that doesn't work.", "এটি `/health`-এর মতো একটি ঠিকানা, যা জানায় প্রোগ্রাম ও তার ডেটাবেস সাড়া দিচ্ছে কি না। মানুষ এটি কমই খোলেন। Docker বা Load Balancer বারবার এটি দেখে। যে সার্ভার কাজ করছে না, Load Balancer তখন সেখানে অনুরোধ পাঠানো বন্ধ করতে পারে।"],
    },
    {
      q: ["What happens if a server simply ends at once when it gets `SIGTERM`?", "`SIGTERM` পাওয়ামাত্র সার্ভার সঙ্গে সঙ্গে বন্ধ হয়ে গেলে কী হয়?"],
      a: ["The requests that are running are cut off. A patient may see an error and not know whether the booking was saved. With a clean stop, the server takes no new connections, finishes the current requests, closes the database and only then ends.", "যে অনুরোধগুলো তখন চলছিল, সেগুলো মাঝপথে কেটে যায়। রোগী হয়তো ত্রুটি দেখেন, আর বুঝতে পারেন না সময়টি জমা হলো কি না। ঠিকভাবে থামলে সার্ভার নতুন সংযোগ নেয় না, হাতের অনুরোধ শেষ করে, ডেটাবেস বন্ধ করে, তারপর থামে।"],
    },
  ],
  "testing-logins": [
    {
      q: ["Which cases do you test for a login?", "লগইনের জন্য কোন কোন ক্ষেত্র পরীক্ষা করবেন?"],
      a: ["First the good case: the right password gives a token, and the token opens a protected route. Then what must fail: a wrong password, a changed token, a reset link used twice, and a stranger's appointment. For logins, the second group matters even more.", "প্রথমে সফল ক্ষেত্রটি: ঠিক পাসওয়ার্ডে Token পাওয়া যায়, আর তা দিয়ে সুরক্ষিত Route খোলে। এরপর যা ব্যর্থ হওয়ার কথা: ভুল পাসওয়ার্ড, বদলে দেওয়া Token, দুবার ব্যবহার করা লিংক ও অন্য রোগীর তথ্য। লগইনের বেলায় দ্বিতীয় দলটি আরও জরুরি।"],
    },
    {
      q: ["Why do these tests send real requests to the whole API with a database in memory?", "এই পরীক্ষাগুলো মেমোরিতে রাখা ডেটাবেসসহ পুরো API-তে সত্যিকারের অনুরোধ পাঠায় কেন?"],
      a: ["Many security mistakes lie between the parts, for example a guard that was never added to a router. A test of one function doesn't see that. The database in memory starts fresh each time, so nothing has to be installed or cleaned up.", "নিরাপত্তার অনেক ভুল থাকে অংশগুলোর মাঝখানে, যেমন কোনো Router-এ Guard যোগ করাই হয়নি। একটি Function-এর আলাদা পরীক্ষায় তা ধরা পড়ে না। মেমোরির ডেটাবেস প্রতিবার নতুন করে শুরু হয়, তাই কিছু ইনস্টল করতে বা পরে মুছতে হয় না।"],
    },
  ],
  "oauth-and-pkce": [
    {
      q: ["What is the difference between OAuth 2.0 and OpenID Connect?", "OAuth 2.0 ও OpenID Connect-এর পার্থক্য কী?"],
      a: ["OAuth 2.0 is about permission: a service lets my program use something, for example a calendar, without giving me the password. It doesn't say who the person is. OpenID Connect adds that. With the scope `openid`, I also get an ID token and fixed fields such as `sub`. For a login, I need OpenID Connect.", "OAuth 2.0-এর বিষয় হলো অনুমতি: পাসওয়ার্ড না দিয়েই একটি সেবা আমার প্রোগ্রামকে কিছু ব্যবহার করতে দেয়, যেমন ক্যালেন্ডার। মানুষটি কে, তা এতে জানা যায় না। সেটি যোগ করে OpenID Connect। `openid` Scope চাইলে একটি ID Token ও `sub`-এর মতো নির্দিষ্ট তথ্যও পাওয়া যায়। লগইনের জন্য আমার OpenID Connect দরকার।"],
    },
    {
      q: ["Why does the browser get only a code, and not the token itself?", "ব্রাউজারকে সরাসরি Token না দিয়ে শুধু একটি Code দেওয়া হয় কেন?"],
      a: ["The way back goes through the address of a page, and addresses end up in the history and in logs. So only a code travels there. It lives for a short time and works once. My server exchanges it directly with the other service and shows its client secret and the PKCE secret. The token never appears in the browser.", "ফেরার পথটি যায় পৃষ্ঠার ঠিকানার ভেতর দিয়ে, আর ঠিকানা থেকে যায় ব্রাউজারের ইতিহাসে ও Log-এ। তাই সেখানে শুধু Code যায়। সেটির মেয়াদ অল্প, কাজও করে একবার। আমার সার্ভার সরাসরি অন্য সেবার কাছে Client Secret ও PKCE-এর গোপন মান দেখিয়ে Token নেয়। ব্রাউজারে Token কখনো আসে না।"],
    },
  ],
  "two-factor-codes": [
    {
      q: ["How does an authenticator app know the right code?", "Authenticator App ঠিক কোডটি জানে কীভাবে?"],
      a: ["When I set it up, the app reads a secret from a QR code. The server has the same one. Both count how many steps of 30 seconds have passed since 1970, and calculate an HMAC from this number and the secret. Six digits of the result are the code. Nothing is sent, so the phone can be offline.", "চালু করার সময় App একটি QR Code থেকে গোপন মান পড়ে নেয়। সার্ভারের কাছেও একই মান থাকে। দুজনেই গোনে ১৯৭০ সাল থেকে ৩০ সেকেন্ডের কয়টি ধাপ পার হয়েছে, তারপর সেই সংখ্যা ও গোপন মান থেকে একটি HMAC হিসাব করে। ফলাফল থেকে নেওয়া ছয়টি অঙ্কই কোড। কিছু পাঠাতে হয় না, তাই ফোনে ইন্টারনেট না থাকলেও চলে।"],
    },
    {
      q: ["Somebody loses the phone with the app. What do you do?", "যে ফোনে App ছিল, সেটি হারিয়ে গেলে কী করবেন?"],
      a: ["When the second step is turned on, I show ten backup codes. Each of them works once, and I store only their hashes. If those are lost too, a person has to check who it is, for example at the reception of the clinic. An easy way by email would be weaker than the second step itself.", "দ্বিতীয় ধাপ চালু করার সময় আমি দশটি Backup Code দেখাই। প্রতিটি একবার কাজ করে, আর আমার কাছে থাকে শুধু তাদের Hash। সেগুলোও হারালে একজন মানুষকে পরিচয় যাচাই করতে হয়, যেমন ক্লিনিকের অভ্যর্থনায়। শুধু ইমেইলে সহজ কোনো পথ রাখলে সেটি দ্বিতীয় ধাপের চেয়েও দুর্বল হতো।"],
    },
  ],
  "csrf-and-xss": [
    {
      q: ["What is the difference between CSRF and XSS?", "CSRF ও XSS-এর পার্থক্য কী?"],
      a: ["With CSRF, another website makes my browser send a request, and the cookie goes along by itself. The attacker can't see the answer. With XSS, a foreign script runs inside my own page, so it can read the page, take tokens and send any request. XSS is worse, because it also gets past the protection against CSRF.", "CSRF-এ অন্য একটি ওয়েবসাইট আমার ব্রাউজারকে দিয়ে অনুরোধ পাঠায়, আর Cookie নিজে থেকেই সঙ্গে যায়। আক্রমণকারী উত্তর দেখতে পান না। XSS-এ বাইরের Script চলে আমার নিজের পৃষ্ঠার ভেতরে। তাই সে পৃষ্ঠা পড়তে, Token নিতে ও যেকোনো অনুরোধ পাঠাতে পারে। XSS বেশি ক্ষতিকর, কারণ সে CSRF-এর সুরক্ষাও পার হয়ে যায়।"],
    },
    {
      q: ["The login cookie is `HttpOnly`. Is XSS harmless then?", "লগইনের Cookie `HttpOnly`। তাহলে কি XSS আর ক্ষতি করতে পারে না?"],
      a: ["No. The script can't read the cookie and take it home. But as long as the page is open, it can send requests, and the browser adds the cookie to them. So `HttpOnly` makes the damage smaller, but doesn't prevent it. I escape every text that comes from people, and add a CSP as a second wall.", "না, তখনো পারে। Script Cookie-টি পড়তে বা অন্য কোথাও পাঠাতে পারে না। কিন্তু পৃষ্ঠা খোলা থাকলে সে অনুরোধ পাঠাতে পারে, আর ব্রাউজার তাতে Cookie জুড়ে দেয়। অর্থাৎ `HttpOnly` ক্ষতি কমায়, ঠেকায় না। তাই মানুষের পাঠানো সব লেখা আমি Escape করি, আর দ্বিতীয় দেয়াল হিসেবে CSP রাখি।"],
    },
  ],
  "signing-key-rotation": [
    {
      q: ["When would you choose `ES256` instead of `HS256` for JWTs?", "JWT-এর জন্য `HS256` না নিয়ে কখন `ES256` নেবেন?"],
      a: ["`HS256` uses one secret for signing and checking. For a single API, that's simple and safe. As soon as another program has to check the tokens, I choose `ES256`. The other program gets only the public key. If somebody breaks into it, they still can't make tokens for my API.", "`HS256`-এ স্বাক্ষর ও যাচাই দুটিই হয় একটি গোপন মান দিয়ে। একটিমাত্র API-এর জন্য এটি সহজ ও নিরাপদ। অন্য কোনো প্রোগ্রামকে Token যাচাই করতে হলেই আমি `ES256` নিই। সেই প্রোগ্রাম পায় শুধু Public Key। কেউ সেখানে ঢুকে পড়লেও আমার API-এর জন্য Token বানাতে পারেন না।"],
    },
    {
      q: ["A private signing key was stolen. What do you do?", "স্বাক্ষরের একটি Private Key চুরি হয়েছে। কী করবেন?"],
      a: ["Then I don't wait. I sign with a new key and take the stolen one out of the public list at once. Programs that keep a copy of the list have to load it again. All access tokens of the old key stop working, but the website gets new ones with its refresh token. After that, I find out how the key got out.", "তখন আর অপেক্ষা করি না। নতুন Key দিয়ে স্বাক্ষর শুরু করি এবং চুরি হওয়াটি সঙ্গে সঙ্গে তালিকা থেকে সরাই। যেসব প্রোগ্রাম তালিকার কপি রেখেছে, তাদের আবার তা নিতে হয়। পুরোনো Key-এর সব Access Token অকেজো হয়, তবে ওয়েবসাইট Refresh Token দিয়ে নতুন Token পেয়ে যায়। এরপর খুঁজে দেখি Key-টি কীভাবে বাইরে গেল।"],
    },
  ],
  "account-enumeration": [
    {
      q: ["What is account enumeration, and where does it happen?", "Account Enumeration কী, আর কোথায় কোথায় ঘটে?"],
      a: ["It means that a stranger can find out who has an account, by trying one address after the other. It happens at the login, the registration and the forgotten password. I give the same text and the same status code everywhere, and I do the same work, so that the time is equal too. A rate limit slows down the rest.", "এর মানে অচেনা কেউ একের পর এক ঠিকানা দিয়ে চেষ্টা করে বের করে ফেলেন কার অ্যাকাউন্ট আছে। এটি ঘটে লগইন, নিবন্ধন ও ভুলে যাওয়া পাসওয়ার্ডের জায়গায়। আমি সবখানে একই লেখা ও একই Status Code দিই, আর একই পরিমাণ কাজ করি, যাতে সময়ও সমান হয়। বাকি চেষ্টা ধীর করে দেয় Rate Limit।"],
    },
    {
      q: ["When do you use `timingSafeEqual`, and when is `===` enough?", "`timingSafeEqual` কখন ব্যবহার করবেন, আর কখন `===`-ই যথেষ্ট?"],
      a: ["I use `timingSafeEqual` when my code compares a secret with something that a stranger sent, such as an API key or a six-digit code. With `===`, the time could give away how much is already right. For a status, a role or an id that isn't secret, `===` is fine. For passwords, `bcrypt.compare` does the comparing.", "আমার কোড যখন কোনো গোপন মানকে অচেনা কারও পাঠানো মানের সঙ্গে মেলায়, যেমন API Key বা ছয় অঙ্কের কোড, তখন `timingSafeEqual` নিই। `===` দিলে সময় দেখে বোঝা যেতে পারে কতটুকু ঠিক হয়েছে। Status, ভূমিকা বা গোপন নয় এমন পরিচয়-নম্বরের জন্য `===`-ই যথেষ্ট। পাসওয়ার্ড মেলায় `bcrypt.compare`।"],
    },
  ],
};
