export default {
  "feature-folders": {
    q: ["Which layer knows the SQL?", "কোন স্তরে SQL থাকে?"],
    a: ["Repository", "Service", "Controller"],
    why: ["The service knows the rules, and the controller knows the web. Only the repository knows SQL.", "Service জানে নিয়ম, Controller জানে ওয়েব। SQL জানে শুধু Repository।"],
  },
  "zod-validation": {
    q: ['Someone registers with an extra `"role": "admin"`. What stops them?', 'কেউ নিবন্ধনের সময় বাড়তি `"role": "admin"` পাঠাল। কী তাকে থামাবে?'],
    a: ["`strictObject`", ["The TypeScript types", "TypeScript-এর Type"], ["A longer password", "আরও লম্বা পাসওয়ার্ড"]],
    why: ["It refuses every field that isn't in the list. Types don't check anything at run time.", "তালিকায় নেই এমন সব ঘর এটি ফিরিয়ে দেয়। প্রোগ্রাম চলার সময় Type কিছু যাচাই করে না।"],
  },
  "one-answer-shape": {
    q: ["Which part of an error should a program look at?", "ত্রুটির কোন অংশটি প্রোগ্রামের দেখা উচিত?"],
    a: ["`code`", "`message`", "`requestId`"],
    why: ["`code` never changes. `message` is for people, and `requestId` helps you find the line in the log.", "`code` কখনো বদলায় না। `message` মানুষের জন্য, আর `requestId` দিয়ে Log-এর লাইন খোঁজা যায়।"],
  },
  "authentication-vs-authorization": {
    q: ["A patient is logged in and tries to add a doctor. Which code fits?", "একজন রোগী লগইন করে ডাক্তার যোগ করতে চাইলেন। কোন কোডটি মানায়?"],
    a: ["`403`", "`401`", "`200`"],
    why: ["We know who it is, but they may not do this. `401` means: log in first.", "আমরা তাঁকে চিনি, কিন্তু তাঁর এই কাজের অনুমতি নেই। `401` মানে: আগে লগইন করুন।"],
  },
  "password-hashing": {
    q: ["Why isn't SHA-256 right for passwords?", "পাসওয়ার্ডের জন্য SHA-256 ঠিক নয় কেন?"],
    a: [["It is too fast", "এটি অতিরিক্ত দ্রুত"], ["It can be turned back", "এটি উল্টে ফেলা যায়"], ["It is too long", "এটি বেশি লম্বা"]],
    why: ["An attacker could try billions per second. bcrypt and Argon2id are slow on purpose.", "আক্রমণকারী সেকেন্ডে শত শত কোটি চেষ্টা করতে পারে। bcrypt ও Argon2id ইচ্ছা করেই ধীর।"],
  },
  "register-and-login": {
    q: ["The address is unknown. What should the login answer?", "ঠিকানাটি অচেনা। লগইনের উত্তর কী হওয়া উচিত?"],
    a: [["The same as for a wrong password", "ভুল পাসওয়ার্ডের মতোই একই উত্তর"], ["“This address has no account”", "“এই ঠিকানায় কোনো অ্যাকাউন্ট নেই”"], ["“Please register first”", "“আগে নিবন্ধন করুন”"]],
    why: ["Otherwise anybody could find out who has an account.", "নইলে যে কেউ জেনে নিতে পারত, কার অ্যাকাউন্ট আছে।"],
  },
  "api-documentation": {
    q: ["How does the documentation of an API stay right?", "API-এর নির্দেশিকা কীভাবে ঠিক থাকে?"],
    a: [["You make it from the code", "কোড থেকেই তৈরি করলে"], ["You write it by hand once", "একবার হাতে লিখে রাখলে"], ["You keep it short", "ছোট রাখলে"]],
    why: ["Documentation written by hand is wrong after a few changes.", "হাতে লেখা নির্দেশিকা কয়েকটি পরিবর্তনের পরই ভুল হয়ে যায়।"],
  },
  jwt: {
    q: ["Who can read the content of a JWT?", "JWT-এর ভেতরের তথ্য কে পড়তে পারে?"],
    a: [["Everybody who has it", "যার কাছে এটি আছে, সবাই"], ["Only the server", "শুধু সার্ভার"], ["Nobody", "কেউ না"]],
    why: ["It is signed, not encrypted. Nobody can change it unnoticed, but anybody can read it.", "এটি স্বাক্ষর করা, কিন্তু গোপন করা নয়। কেউ চুপিচুপি বদলাতে পারে না, তবে পড়তে পারে।"],
  },
  "cookies-and-headers": {
    q: ["Where does the refresh token belong?", "Refresh Token কোথায় রাখা উচিত?"],
    a: [["In a cookie that JavaScript can't read", "যে Cookie JavaScript পড়তে পারে না, সেখানে"], ["In `localStorage`", "`localStorage`-এ"], ["In the address of the page", "পৃষ্ঠার ঠিকানায়"]],
    why: ["A harmful script can read `localStorage`, but not an `HttpOnly` cookie.", "ক্ষতিকর Script `localStorage` পড়তে পারে, কিন্তু `HttpOnly` Cookie পারে না।"],
  },
  "protected-routes": {
    q: ["How do you protect twenty routes most safely?", "বিশটি Route সবচেয়ে নিরাপদে রক্ষা করবেন কীভাবে?"],
    a: [["`router.use(loginOnly)` at the top", "শুরুতেই `router.use(loginOnly)` লিখে"], ["One check in each route", "প্রতিটি Route-এ আলাদা যাচাই দিয়ে"], ["Hiding the links", "লিংকগুলো লুকিয়ে"]],
    why: ["Every route below that line is safe by default, so none can be forgotten.", "ওই লাইনের নিচের সব Route আগে থেকেই নিরাপদ, তাই কোনোটি বাদ পড়ে না।"],
  },
  roles: {
    q: ["“Update my profile” receives `role: \"admin\"`. What should happen?", "“আমার Profile বদলান” অনুরোধে `role: \"admin\"` এল। কী হওয়া উচিত?"],
    a: [["The API refuses the field", "API ঘরটি নেবে না"], ["The person becomes an admin", "মানুষটি admin হয়ে যাবেন"], ["The person is deleted", "মানুষটির অ্যাকাউন্ট মুছে যাবে"]],
    why: ["Only admins may change roles, and never their own.", "ভূমিকা বদলাতে পারেন শুধু admin, তাও নিজেরটি নয়।"],
  },
  ownership: {
    q: ["Appointment 7 is mine. I open number 8, and I see a stranger's illness. What is missing?", "৭ নম্বর অ্যাপয়েন্টমেন্ট আমার। ৮ নম্বর খুলে অন্যের অসুখের কথা দেখলাম। কী বাদ পড়েছে?"],
    a: [["A check whose appointment it is", "অ্যাপয়েন্টমেন্টটি কার, সেই যাচাই"], ["A login", "লগইন"], ["A longer number", "আরও বড় নম্বর"]],
    why: ["Both patients are logged in and have the same role. This hole is called IDOR.", "দুজনেই লগইন করা, ভূমিকাও এক। এই দুর্বলতাকে IDOR বলে।"],
  },
  "refresh-tokens": {
    q: ["An old refresh token is used a second time. What does the API do?", "পুরোনো একটি Refresh Token দ্বিতীয়বার এল। API কী করবে?"],
    a: [["It ends the session", "Session শেষ করে দেবে"], ["It gives out a new one", "নতুন একটি দেবে"], ["It ignores it", "উপেক্ষা করবে"]],
    why: ["Then two people have it, and one of them may be a thief.", "তার মানে এটি দুজনের কাছে আছে, আর তাঁদের একজন চোর হতে পারে।"],
  },
  "logout-and-blocking": {
    q: ["Why does this API look at the table `sessions` with every request?", "এই API প্রতিটি অনুরোধে `sessions` টেবিল দেখে কেন?"],
    a: [["So that logging out and blocking work at once", "যাতে লগআউট ও Block সঙ্গে সঙ্গে কাজ করে"], ["To count the visitors", "দর্শক গোনার জন্য"], ["To make it faster", "দ্রুত করার জন্য"]],
    why: ["A JWT alone is valid until it ends, and nobody can take it back.", "শুধু JWT থাকলে মেয়াদ শেষ না হওয়া পর্যন্ত তা চলে, আর কেউ ফেরত নিতে পারে না।"],
  },
  "password-reset": {
    q: ["How often does a reset link work?", "পাসওয়ার্ড বদলানোর লিংক কতবার কাজ করে?"],
    a: [["Once", "একবার"], ["Until the next login", "পরের লগইন পর্যন্ত"], ["Always", "সব সময়"]],
    why: ["It is as powerful as a password, so it works once and only for 30 minutes.", "এটি পাসওয়ার্ডের মতোই শক্তিশালী। তাই একবারই কাজ করে, তাও ৩০ মিনিটের মধ্যে।"],
  },
  "rate-limits-and-headers": {
    q: ["What does the code `429` say?", "`429` কোড কী বোঝায়?"],
    a: [["Too many attempts, wait a while", "অনেকবার চেষ্টা হয়েছে, একটু অপেক্ষা করুন"], ["Wrong password", "ভুল পাসওয়ার্ড"], ["The server is broken", "সার্ভার নষ্ট"]],
    why: ["A rate limit stops programs that try thousands of passwords.", "যেসব প্রোগ্রাম হাজার হাজার পাসওয়ার্ড দিয়ে চেষ্টা করে, Rate Limit সেগুলোকে থামায়।"],
  },
  "dependency-injection": {
    q: ["The service gets a `Mailer` from outside. What does that make easy?", "Service বাইরে থেকে একটি `Mailer` পায়। এতে কী সহজ হয়?"],
    a: [["Testing without sending real mails", "আসল মেইল না পাঠিয়ে পরীক্ষা করা"], ["Sending mails faster", "দ্রুত মেইল পাঠানো"], ["Writing fewer tests", "কম Test লেখা"]],
    why: ["The service knows only the description, so a test can hand over its own mailer.", "Service শুধু বর্ণনাটি চেনে, তাই Test নিজের Mailer দিতে পারে।"],
  },
  "race-conditions": {
    q: ["Two patients book 10:30 at the same moment. What prevents a double booking?", "দুজন রোগী একই মুহূর্তে ১০:৩০ নিলেন। একসঙ্গে দুজনের বুকিং ঠেকায় কোনটি?"],
    a: [["A unique rule in the database", "ডেটাবেসের Unique নিয়ম"], ["A check before saving", "জমা করার আগে যাচাই"], ["A faster server", "আরও দ্রুত সার্ভার"]],
    why: ["Both checks may say “free”. The database does one thing after the other and refuses the second.", "দুটি যাচাই-ই “খালি” বলতে পারে। ডেটাবেস একটির পর একটি কাজ করে, আর দ্বিতীয়টি ফিরিয়ে দেয়।"],
  },
  "logs-and-shutdown": {
    q: ["What must never appear in a log?", "Log-এ কখনো কী থাকা উচিত নয়?"],
    a: [["Tokens and passwords", "Token ও পাসওয়ার্ড"], ["The status code", "Status Code"], ["The time of the request", "অনুরোধের সময়"]],
    why: ["Many people can read logs, and logs live for a long time.", "Log অনেকে পড়তে পারেন, আর তা অনেক দিন থেকে যায়।"],
  },
  "testing-logins": {
    q: ["A test expects `401`, but the route is broken for everybody. What does the test show?", "একটি Test `401` আশা করে, কিন্তু Route-টি সবার জন্যই নষ্ট। Test কী দেখাবে?"],
    a: [["That all is well, which is wrong", "সব ঠিক আছে, যা আসলে ভুল"], ["That the route is broken", "Route-টি নষ্ট"], ["Nothing", "কিছুই না"]],
    why: ["Always test the good case too, so that the test can fail for the right reason.", "সঠিক ক্ষেত্রটিও সব সময় পরীক্ষা করুন, যাতে Test ঠিক কারণেই ব্যর্থ হতে পারে।"],
  },
};
