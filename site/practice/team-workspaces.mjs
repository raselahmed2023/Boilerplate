export default {
  "saas-and-tenants": [
    {
      q: ["What is a tenant?", "Tenant কী?"],
      a: [["A customer with their own space in a shared program", "একই প্রোগ্রামে নিজের জায়গা থাকা একজন ক্রেতা"], ["A server that you rent", "ভাড়া নেওয়া সার্ভার"], ["A user with admin rights", "admin অধিকার থাকা ব্যবহারকারী"]],
      why: ["It is like a flat in an apartment building: one house, but each has its own door.", "যেন একটি ভবনের ফ্ল্যাট: বাড়ি একটি, কিন্তু প্রত্যেকের দরজা আলাদা।"],
    },
    {
      q: ["40 printing shops use your multi-tenant product. How many copies of the program do you run?", "৪০টি ছাপাখানা আপনার Multi-tenant পণ্যটি ব্যবহার করে। প্রোগ্রামের কয়টি কপি চালাতে হয়?"],
      a: [["One, for all of them together", "সবার জন্য একটিই"], ["40, one for each of the shops", "৪০টি, প্রতিটি ছাপাখানার জন্য একটি"], ["One on the computer of each user", "প্রত্যেক ব্যবহারকারীর কম্পিউটারে একটি"]],
      why: ["All tenants share one running program. Only their data is kept apart.", "সব Tenant একই চলমান প্রোগ্রাম ব্যবহার করে। আলাদা থাকে শুধু তাদের তথ্য।"],
    },
    {
      q: ["What do you take on in return for running only one program?", "মাত্র একটি প্রোগ্রাম চালানোর সুবিধার বিনিময়ে আপনার ওপর কী দায়িত্ব আসে?"],
      a: [["Keeping the data of the tenants apart", "Tenant-দের তথ্য আলাদা রাখা"], ["Installing every update at each customer", "প্রতিটি ক্রেতার কাছে গিয়ে হালনাগাদ ইনস্টল করা"], ["Running a separate server for each customer", "প্রতিটি ক্রেতার জন্য আলাদা সার্ভার চালানো"]],
      why: ["One program is cheaper to run and to update, but you have to build the walls yourself.", "একটি প্রোগ্রাম চালানো ও হালনাগাদ করা সহজ, কিন্তু মাঝখানের দেয়াল আপনাকেই তুলতে হয়।"],
    },
  ],
  "from-requirements-to-tables": [
    {
      q: ["“A task belongs to a project.” What does “belongs to” become?", "“একটি কাজ একটি প্রকল্পের অংশ।” “অংশ” কথাটি ডেটাবেসে কী হয়?"],
      a: [["A key", "একটি Key"], ["A table", "একটি টেবিল"], ["A page", "একটি পৃষ্ঠা"]],
      why: ["Nouns become tables, and the words between them become keys.", "বিশেষ্যগুলো হয় টেবিল, আর তাদের সম্পর্কগুলো হয় Key।"],
    },
    {
      q: ["The column `assigneeId` of a task has no `notNull()`. What does that allow?", "একটি কাজের `assigneeId` কলামে `notNull()` নেই। এতে কী সম্ভব হয়?"],
      a: [["A task that waits for a person", "এমন কাজ, যা কোনো মানুষের জন্য অপেক্ষা করছে"], ["A task that has no title", "এমন কাজ, যার কোনো শিরোনাম নেই"], ["A task in two projects at once", "এমন কাজ, যা একসঙ্গে দুটি প্রকল্পে আছে"]],
      why: ["Without `notNull()`, the column may stay empty. So a task can exist without a person.", "`notNull()` না থাকলে কলামটি ফাঁকা থাকতে পারে। তাই কোনো মানুষ ছাড়াও একটি কাজ থাকতে পারে।"],
    },
    {
      q: ["Why should you ask “what happens when the owner leaves?” before you write code?", "“মালিক চলে গেলে কী হবে?”, এই প্রশ্ন কোড লেখার আগেই করা উচিত কেন?"],
      a: [["It's easy to solve on paper, but hard later", "কাগজে সমাধান সহজ, পরে কঠিন"], ["PostgreSQL asks for it with every new table", "নতুন টেবিল বানাতে গেলেই PostgreSQL তা জানতে চায়"], ["You can't choose column names without it", "উত্তর না জানলে কলামের নাম ঠিক করা যায় না"]],
      why: ["Later, a customer calls because nobody can open the workspace any more.", "পরে হয়তো ক্রেতা ফোন করে বলবেন, Workspace-টি আর কেউ খুলতে পারছেন না।"],
    },
  ],
  "isolation-models": [
    {
      q: ["Which way suits many small customers?", "অনেক ছোট ক্রেতার জন্য কোন উপায় মানায়?"],
      a: [["Shared tables with a `workspace_id`", "`workspace_id`-সহ একই টেবিল"], ["A database for each customer", "প্রত্যেকের জন্য আলাদা ডেটাবেস"], ["A server for each customer", "প্রত্যেকের জন্য আলাদা সার্ভার"]],
      why: ["There is one set of tables to update. In return, your code has to build the walls.", "হালনাগাদ করতে হয় একই টেবিল। তবে দেয়ালগুলো আপনার কোডকেই গড়তে হয়।"],
    },
    {
      q: ["You have three large customers. One is a bank that demands the strongest separation. What do you offer it?", "আপনার তিনটি বড় ক্রেতা আছে। তাদের একটি ব্যাংক, যে তথ্য সবচেয়ে বেশি আলাদা রাখতে চায়। তাকে কী দেবেন?"],
      a: [["A database of its own", "নিজস্ব একটি ডেটাবেস"], ["Shared tables with a `workspace_id`", "`workspace_id`-সহ সবার একই টেবিল"], ["A special role in the shared tables", "সবার একই টেবিলে একটি বিশেষ ভূমিকা"]],
      why: ["A database for each tenant separates best. With only a few customers, the extra work is acceptable.", "আলাদা ডেটাবেসেই তথ্য সবচেয়ে বেশি আলাদা থাকে। ক্রেতা অল্প কয়েকটি হলে বাড়তি কাজটুকু মেনে নেওয়া যায়।"],
    },
    {
      q: ["A project already knows its workspace. Why does each task store the `workspace_id` too?", "প্রকল্প তো তার Workspace চেনে। তাহলে প্রতিটি কাজেও `workspace_id` রাখা হয় কেন?"],
      a: [["So that no query needs a join to be safe", "যাতে নিরাপত্তার জন্য কোনো Query-তে Join না লাগে"], ["So that a task can be in two workspaces", "যাতে একটি কাজ দুটি Workspace-এ থাকতে পারে"], ["So that tasks can exist without a project", "যাতে প্রকল্প ছাড়াও কাজ থাকতে পারে"]],
      why: ["If safety depends on a join, one day somebody forgets it.", "নিরাপত্তা Join-এর ওপর নির্ভর করলে একদিন কেউ না কেউ সেটি লিখতে ভুলে যাবেন।"],
    },
  ],
  membership: [
    {
      q: ["Where does the role of a person in a workspace belong?", "Workspace-এ একজন মানুষের ভূমিকা কোথায় থাকা উচিত?"],
      a: [["In `members`", "`members`-এ"], ["In `users`", "`users`-এ"], ["In `workspaces`", "`workspaces`-এ"]],
      why: ["One person can have a different role in each company.", "একজন মানুষের একেক প্রতিষ্ঠানে একেক ভূমিকা থাকতে পারে।"],
    },
    {
      q: ["Sadia works for three companies. How many rows does she have in each table?", "সাদিয়া তিনটি প্রতিষ্ঠানে কাজ করেন। কোন টেবিলে তাঁর কয়টি সারি আছে?"],
      a: [["1 in `users`, 3 in `members`", "`users`-এ ১টি, `members`-এ ৩টি"], ["3 in `users`, 1 in `members`", "`users`-এ ৩টি, `members`-এ ১টি"], ["3 in `users`, 3 in `members`", "`users`-এ ৩টি, `members`-এ ৩টি"]],
      why: ["She is one person with one account. Each membership is a row of its own.", "মানুষ একজন, অ্যাকাউন্টও একটি। তবে প্রতিটি সদস্যপদের জন্য আলাদা সারি থাকে।"],
    },
    {
      q: ["The primary key of `members` is the pair of workspace and person. What does it prevent?", "`members`-এর Primary Key হলো Workspace ও মানুষ, এই দুটি মিলে। এতে কী আটকানো যায়?"],
      a: [["The same person twice in one workspace", "একই Workspace-এ একই মানুষ দুবার থাকা"], ["The same person in two workspaces", "একই মানুষের দুটি Workspace-এ থাকা"], ["Two people with the same role", "দুজন মানুষের একই ভূমিকা থাকা"]],
      why: ["Each pair may appear only once. The same person with another workspace is a new pair.", "প্রতিটি জোড়া একবারই থাকতে পারে। একই মানুষ অন্য Workspace-এ গেলে সেটি নতুন একটি জোড়া।"],
    },
  ],
  "creating-a-workspace": [
    {
      q: ["Why do the company and its owner go into one transaction?", "প্রতিষ্ঠান ও তার মালিক একই Transaction-এ যোগ হয় কেন?"],
      a: [["So that no workspace exists without an owner", "যাতে মালিক ছাড়া কোনো Workspace না থাকে"], ["Because it is faster", "দ্রুত হয় বলে"], ["So that nobody can delete it", "যাতে কেউ মুছতে না পারে"]],
      why: ["If the program stops in between, neither of the two is saved.", "মাঝখানে প্রোগ্রাম থেমে গেলে দুটির কোনোটিই জমা হয় না।"],
    },
    {
      q: ["Both steps use `tx`. The first insert works, but the second one fails. What is in the database afterwards?", "দুটি ধাপেই `tx` আছে। প্রথম Insert সফল হলো, কিন্তু দ্বিতীয়টি ব্যর্থ। এরপর ডেটাবেসে কী থাকে?"],
      a: [["Neither the workspace nor the owner", "Workspace বা মালিক, কোনোটিই নয়"], ["The workspace, but without an owner", "Workspace আছে, কিন্তু মালিক নেই"], ["The owner, but without a workspace", "মালিক আছেন, কিন্তু Workspace নেই"]],
      why: ["A transaction does everything or nothing, so the first step is undone too.", "Transaction-এ হয় সবকিছু হয়, নয়তো কিছুই হয় না। তাই প্রথম ধাপটিও বাতিল হয়ে যায়।"],
    },
    {
      q: ["The API takes an `ownerId` from the request. What is wrong with that?", "API অনুরোধ থেকে `ownerId` নেয়। এতে সমস্যা কী?"],
      a: [["Anybody can create workspaces in the name of others", "যে কেউ অন্যের নামে Workspace তৈরি করতে পারেন"], ["The workspace then has two owners at the same time", "Workspace-টির তখন একসঙ্গে দুজন মালিক হয়ে যান"], ["The two inserts no longer fit into one transaction", "দুটি Insert আর একই Transaction-এ রাখা যায় না"]],
      why: ["A client can send any id. The owner is the person who is logged in.", "অনুরোধে যেকোনো id পাঠানো যায়। তাই যিনি লগইন করেছেন, তিনিই মালিক।"],
    },
  ],
  "switching-workspaces": [
    {
      q: ["How does the API know which workspace you mean?", "আপনি কোন Workspace বোঝাচ্ছেন, API তা জানে কীভাবে?"],
      a: [["From the address", "ঠিকানা থেকে"], ["From the last one you opened", "শেষে যেটি খুলেছিলেন তা থেকে"], ["From your role", "আপনার ভূমিকা থেকে"]],
      why: ["The address belongs to the tab, so two tabs can show two companies.", "ঠিকানা প্রতিটি ট্যাবের নিজের, তাই দুই ট্যাবে দুই প্রতিষ্ঠান খোলা রাখা যায়।"],
    },
    {
      q: ["One tab shows `/workspaces/A/tasks`, another one `/workspaces/B/tasks`. You add a task in the first tab. Where does it go?", "এক Tab-এ `/workspaces/A/tasks`, অন্যটিতে `/workspaces/B/tasks` খোলা। প্রথম Tab-এ একটি কাজ যোগ করলে তা কোথায় যাবে?"],
      a: [["Into `A`", "`A`-তে"], ["Into `B`", "`B`-তে"], ["Into both", "দুটিতেই"]],
      why: ["The request names `A` in its address. It doesn't matter what the other tab shows.", "অনুরোধের ঠিকানাতেই `A` লেখা আছে। অন্য Tab-এ কী খোলা, তাতে কিছু যায় আসে না।"],
    },
    {
      q: ["What does `mergeParams: true` do for the inner router?", "ভেতরের Router-এর জন্য `mergeParams: true` কী করে?"],
      a: [["It can read `workspaceId` from the outer address", "বাইরের ঠিকানার `workspaceId` পড়তে দেয়"], ["It joins the tasks of all workspaces into one list", "সব Workspace-এর কাজ এক তালিকায় মেলায়"], ["It remembers the workspace that was opened last", "শেষে খোলা Workspace-টি মনে রাখে"]],
      why: ["Without it, an inner router in Express sees only the values from its own part of the address.", "এটি না থাকলে Express-এর ভেতরের Router শুধু ঠিকানার নিজের অংশের মানগুলো দেখে।"],
    },
  ],
  "workspace-guard": [
    {
      q: ["Somebody is removed from a workspace. When do they lose access?", "একজনকে Workspace থেকে সরানো হলো। কখন তাঁর প্রবেশ বন্ধ হবে?"],
      a: [["With the next request", "পরের অনুরোধেই"], ["After the next login", "পরের লগইনের পরে"], ["After seven days", "সাত দিন পরে"]],
      why: ["The guard looks into `members` with every request.", "Guard প্রতিটি অনুরোধে `members` দেখে নেয়।"],
    },
    {
      q: ["You are logged in and open a workspace that you don't belong to. What does the API answer?", "আপনি লগইন করে এমন একটি Workspace খুললেন, যার সদস্য আপনি নন। API কী উত্তর দেয়?"],
      a: [["“Not found”, as if it didn't exist", "“পাওয়া যায়নি”, যেন সেটি নেই"], ["“Forbidden”, because you aren't a member", "“অনুমতি নেই”, কারণ আপনি সদস্য নন"], ["An empty list without any error", "কোনো ত্রুটি ছাড়া একটি ফাঁকা তালিকা"]],
      why: ["“Forbidden” would tell a stranger that this workspace exists.", "“অনুমতি নেই” বললে বাইরের মানুষ জেনে যেতেন যে Workspace-টি আছে।"],
    },
    {
      q: ["Why is it risky to write the role into a login token that is valid for days?", "কয়েক দিন মেয়াদের লগইন Token-এ ভূমিকা লিখে রাখা ঝুঁকির কেন?"],
      a: [["The role stays in it after the person was removed", "মানুষটিকে বাদ দেওয়ার পরও ভূমিকাটি থেকে যায়"], ["The token gets too long for an address", "Token এত লম্বা হয় যে ঠিকানায় আঁটে না"], ["The person can then join only one workspace", "মানুষটি তখন শুধু একটি Workspace-এ থাকতে পারেন"]],
      why: ["A token isn't changed after it was handed out. Look the role up each time, or use very short-lived tokens.", "একবার দেওয়া Token আর বদলায় না। তাই ভূমিকা প্রতিবার দেখে নিন, নয়তো খুব কম মেয়াদের Token ব্যবহার করুন।"],
    },
  ],
  "workspace-roles": [
    {
      q: ["Whom may an admin remove here?", "এখানে একজন admin কাকে সরাতে পারেন?"],
      a: [["People with a role below their own", "যাঁদের ভূমিকা তাঁর নিজের চেয়ে নিচে"], ["Everybody", "সবাইকে"], ["Only the owner", "শুধু মালিককে"]],
      why: ["Otherwise an admin could throw out the owner.", "নইলে admin মালিককেই বের করে দিতে পারতেন।"],
    },
    {
      q: ["From today, members may edit projects too. What do you change in the table `ALLOWED`?", "আজ থেকে সাধারণ সদস্যরাও প্রকল্প বদলাতে পারবেন। `ALLOWED` তালিকায় কী বদলাবেন?"],
      a: [["Add `member` to `projects:edit`", "`projects:edit`-এ `member` যোগ করব"], ["Add `projects:edit` to every route", "প্রতিটি Route-এ `projects:edit` যোগ করব"], ["Remove `admin` from `tasks:edit`", "`tasks:edit` থেকে `admin` বাদ দেব"]],
      why: ["One line changes, and every route that needs `projects:edit` follows the new rule.", "একটি লাইন বদলালেই যেসব Route-এ `projects:edit` লাগে, সবগুলো নতুন নিয়ম মেনে চলে।"],
    },
    {
      q: ["Why ask “may this role do that?” and not “is this an admin?”", "“ইনি কি অ্যাডমিন?” না বলে “এই ভূমিকায় কি কাজটি করা যায়?” জিজ্ঞেস করা ভালো কেন?"],
      a: [["The rules then stand in one place", "তখন সব নিয়ম এক জায়গায় থাকে"], ["Admins may then do everything", "তখন অ্যাডমিন সবকিছু করতে পারেন"], ["The database then needs no roles", "তখন ডেটাবেসে ভূমিকা রাখতে হয় না"]],
      why: ["If the rules change, you change the table and not many places in the code.", "নিয়ম বদলালে শুধু তালিকাটি বদলাতে হয়, কোডের নানা জায়গায় হাত দিতে হয় না।"],
    },
  ],
  "scoping-rule": [
    {
      q: ["Task ids are long and random. May “find task” leave out the workspace?", "কাজের id লম্বা ও এলোমেলো। “কাজ খুঁজুন” Query-তে কি Workspace বাদ দেওয়া যায়?"],
      a: [["No, an id isn't a secret", "না, id কোনো গোপন তথ্য নয়"], ["Yes, nobody can guess it", "হ্যাঁ, কেউ অনুমান করতে পারবে না"], ["Yes, for reading", "হ্যাঁ, শুধু পড়ার জন্য"]],
      why: ["Ids appear in addresses, screenshots and emails. Every query names the workspace.", "id দেখা যায় ঠিকানায়, Screenshot-এ ও ইমেইলে। তাই প্রতিটি Query-তে Workspace লিখতে হয়।"],
    },
    {
      q: ["Task 7 belongs to another company, and `$1` is your workspace. What does `WHERE workspace_id = $1 AND id = 7` find?", "৭ নম্বর কাজটি অন্য প্রতিষ্ঠানের, আর `$1` হলো আপনার Workspace। `WHERE workspace_id = $1 AND id = 7` কী খুঁজে পায়?"],
      a: [["Nothing at all", "কিছুই না"], ["Task 7 of the other company", "অন্য প্রতিষ্ঠানের ৭ নম্বর কাজ"], ["All tasks of your workspace", "আপনার Workspace-এর সব কাজ"]],
      why: ["Both conditions must be true for the same row. The API then answers `404`.", "একই সারিতে দুটি শর্তই সত্য হতে হয়। তাই কিছু মেলে না, আর API উত্তর দেয় `404`।"],
    },
    {
      q: ["Why does every function in the repositories ask for a `Scope`?", "Repository-র প্রতিটি Function একটি `Scope` চায় কেন?"],
      a: [["So that nobody can forget the workspace", "যাতে কেউ Workspace উল্লেখ করতে ভুলতে না পারেন"], ["So that the ids are harder to guess", "যাতে id অনুমান করা আরও কঠিন হয়"], ["So that the query needs no `WHERE`", "যাতে Query-তে `WHERE` না লাগে"]],
      why: ["Without a `Scope`, TypeScript reports an error before the program even runs.", "`Scope` না দিলে প্রোগ্রাম চলার আগেই TypeScript ত্রুটি দেখায়।"],
    },
  ],
  "workspace-keys": [
    {
      q: ["What stops a task from using a project of another company?", "একটি কাজকে অন্য প্রতিষ্ঠানের প্রকল্পে যুক্ত হওয়া থেকে কী আটকায়?"],
      a: [["A foreign key on workspace and project together", "Workspace ও প্রকল্প মিলিয়ে একটি Foreign Key"], ["A foreign key on the project alone", "শুধু প্রকল্পের ওপর Foreign Key"], ["A unique name", "আলাদা নাম"]],
      why: ["The normal key only checks that the project exists somewhere.", "সাধারণ Key শুধু দেখে, প্রকল্পটি কোথাও আছে কি না।"],
    },
    {
      q: ["`unique` stands on the project name alone. One company has a “Website” project. What happens when a second company wants one too?", "`unique` দেওয়া আছে শুধু প্রকল্পের নামের ওপর। এক প্রতিষ্ঠানের “Website” নামে প্রকল্প আছে। আরেকটি প্রতিষ্ঠানও এই নাম দিতে চাইলে কী হবে?"],
      a: [["The database refuses the second one", "ডেটাবেস দ্বিতীয়টি গ্রহণ করবে না"], ["Both companies share one project", "দুই প্রতিষ্ঠান একই প্রকল্প ব্যবহার করবে"], ["The first project is overwritten", "প্রথম প্রকল্পটি মুছে তার জায়গায় নতুনটি বসবে"]],
      why: ["The name must then be unique in the whole product. Put `unique` on workspace and name together.", "তখন পুরো পণ্যে নামটি একবারই থাকতে পারে। তাই Workspace ও নাম মিলিয়ে `unique` দিন।"],
    },
    {
      q: ["The scoping rule protects what you read. What do keys with the workspace add?", "প্রতিটি Query-তে Workspace লিখলে পড়ার সময় তথ্য সুরক্ষিত থাকে। Workspace-সহ Key বাড়তি কী দেয়?"],
      a: [["They refuse rows that mix two companies", "দুই প্রতিষ্ঠান মিশে যায় এমন সারি আটকায়"], ["They hide foreign rows from every query", "সব Query থেকে অন্যের সারি আড়াল করে"], ["They check whether a person is logged in", "মানুষটি লগইন করেছেন কি না দেখে"]],
      why: ["The pair of workspace and project has to exist, or the task isn't saved.", "Workspace ও প্রকল্পের জোড়াটি সত্যিই থাকতে হয়, নইলে কাজটি জমা হয় না।"],
    },
  ],
  "row-level-security": [
    {
      q: ["Who doesn't have to obey row-level security by default?", "সাধারণভাবে কাকে Row-Level Security মানতে হয় না?"],
      a: [["The owner of the table and superusers", "টেবিলের মালিক ও Superuser-কে"], ["Every logged-in person", "লগইন করা সবাইকে"], ["Nobody, it applies to all", "কাউকেই না, সবার জন্য প্রযোজ্য"]],
      why: ["That is why the program switches to another role before it works.", "তাই কাজের আগে প্রোগ্রাম অন্য একটি Role-এ চলে যায়।"],
    },
    {
      q: ["The program works with the role `workspace_data`, and somebody forgot the `WHERE`. What does `SELECT * FROM tasks` show?", "প্রোগ্রাম `workspace_data` Role নিয়ে কাজ করছে, আর কেউ `WHERE` লিখতে ভুলে গেছেন। `SELECT * FROM tasks` কী দেখাবে?"],
      a: [["The tasks of the current workspace", "এখনকার Workspace-এর কাজগুলো"], ["The tasks of all the workspaces", "সব Workspace-এর কাজ"], ["An error about the missing `WHERE`", "`WHERE` না থাকার একটি ত্রুটি"]],
      why: ["The rule on the table decides which rows are visible, whatever the query says.", "Query-তে যা-ই লেখা থাকুক, কোন সারি দেখা যাবে তা ঠিক করে টেবিলের নিয়ম।"],
    },
    {
      q: ["Why does the code use `SET LOCAL` and pass `true` to `set_config`?", "কোডে `SET LOCAL` লেখা হয় এবং `set_config`-এ `true` দেওয়া হয় কেন?"],
      a: [["The settings then end with the transaction", "তখন Transaction-এর সঙ্গেই সেটিং শেষ হয়"], ["The settings then apply to all connections", "তখন সেটিং সব সংযোগে কাজ করে"], ["The settings then survive a server restart", "তখন সার্ভার বন্ধ করে চালালেও সেটিং থাকে"]],
      why: ["Connections are used again. Otherwise the next visitor could end up in the wrong company.", "একই সংযোগ বারবার ব্যবহার হয়। না হলে পরের ব্যবহারকারী ভুল প্রতিষ্ঠানে ঢুকে পড়তে পারতেন।"],
    },
  ],
  "inviting-people": [
    {
      q: ["What does the database keep of the invitation's token?", "আমন্ত্রণের Token-এর কোন অংশ ডেটাবেসে থাকে?"],
      a: [["Only its hash", "শুধু তার Hash"], ["The token itself", "Token-টিই"], ["Nothing", "কিছুই না"]],
      why: ["Somebody who steals the database still can't use the links.", "কেউ ডেটাবেস চুরি করলেও লিংকগুলো ব্যবহার করতে পারে না।"],
    },
    {
      q: ["You invite the same address to a workspace twice. Which link works?", "একই ঠিকানাকে একটি Workspace-এ দুবার আমন্ত্রণ জানালেন। কোন লিংকটি কাজ করবে?"],
      a: [["Only the second one", "শুধু দ্বিতীয়টি"], ["Only the first one", "শুধু প্রথমটি"], ["Both of the links", "দুটি লিংকই"]],
      why: ["There is one row for each address in a workspace. The new token replaces the old one.", "একটি Workspace-এ প্রতিটি ঠিকানার জন্য একটিই সারি থাকে। নতুন Token পুরোনোটির জায়গা নেয়।"],
    },
    {
      q: ["Why shouldn't the inviter read “this person has no account yet”?", "আমন্ত্রণকারীকে “এই মানুষটির এখনো অ্যাকাউন্ট নেই” জানানো ঠিক নয় কেন?"],
      a: [["Anybody could test who uses the product", "যে কেউ পরীক্ষা করতে পারতেন কারা পণ্যটি ব্যবহার করেন"], ["The invitation would end at once", "আমন্ত্রণটি সঙ্গে সঙ্গে শেষ হয়ে যেত"], ["The person could no longer sign up", "মানুষটি আর অ্যাকাউন্ট খুলতে পারতেন না"]],
      why: ["Anybody can create a workspace and invite addresses. So the answer is the same for all of them.", "যে কেউ Workspace খুলে নানা ঠিকানায় আমন্ত্রণ পাঠাতে পারেন। তাই সবার জন্য একই উত্তর আসে।"],
    },
  ],
  "accepting-an-invitation": [
    {
      q: ["An invitation is forwarded to a stranger. Why doesn't it work for them?", "একটি আমন্ত্রণ অচেনা কাউকে পাঠিয়ে দেওয়া হলো। তাঁর জন্য কাজ করে না কেন?"],
      a: [["It is tied to one address", "এটি একটি ঠিকানার সঙ্গে বাঁধা"], ["Links can't be forwarded", "লিংক অন্যকে পাঠানো যায় না"], ["It works only on one computer", "এটি শুধু একটি কম্পিউটারে চলে"]],
      why: ["The API compares the invited address with the address of the person who is logged in.", "API আমন্ত্রিত ঠিকানার সঙ্গে লগইন করা মানুষের ঠিকানা মিলিয়ে দেখে।"],
    },
    {
      q: ["The invitation was deleted, but adding the member fails in the same transaction. What happens to the invitation?", "আমন্ত্রণটি মোছা হয়েছে, কিন্তু একই Transaction-এ সদস্য যোগ করা ব্যর্থ হলো। আমন্ত্রণটির কী হবে?"],
      a: [["It is still there and can be used", "সেটি থেকে যায়, ব্যবহারও করা যায়"], ["It is lost, so you need a new one", "সেটি হারিয়ে যায়, নতুন একটি লাগে"], ["It stays, but it has no role now", "সেটি থাকে, কিন্তু ভূমিকা মুছে যায়"]],
      why: ["The transaction undoes both steps. So no invitation is used up without anybody joining.", "Transaction দুটি ধাপই বাতিল করে। তাই কেউ যোগ না দিলে আমন্ত্রণও খরচ হয় না।"],
    },
    {
      q: ["Why doesn't the link contain the role, such as `?role=member`?", "লিংকে `?role=member`-এর মতো করে ভূমিকা লেখা হয় না কেন?"],
      a: [["Somebody could change it to `admin`", "কেউ সেটি বদলে `admin` করে দিতে পারতেন"], ["A link can't hold more than one value", "একটি লিংকে একটির বেশি মান রাখা যায় না"], ["The guard would then block the link", "Guard তখন লিংকটি আটকে দিত"]],
      why: ["People can edit every part of an address. The role stands in the database.", "ঠিকানার যেকোনো অংশ বদলে ফেলা যায়। তাই ভূমিকা লেখা থাকে ডেটাবেসে।"],
    },
  ],
  "removing-a-member": [
    {
      q: ["Which row do you delete when somebody leaves a team?", "কেউ দল ছাড়লে কোন সারিটি মুছবেন?"],
      a: [["The one in `members`", "`members`-এর সারি"], ["The one in `users`", "`users`-এর সারি"], ["All their tasks", "তাঁর সব কাজ"]],
      why: ["The person keeps the account, and the tasks belong to the company.", "মানুষটির অ্যাকাউন্ট থেকে যায়, আর কাজগুলো প্রতিষ্ঠানের।"],
    },
    {
      q: ["Karim has three open tasks when he is removed. What happens to them?", "করিমকে বাদ দেওয়ার সময় তাঁর তিনটি কাজ বাকি ছিল। সেগুলোর কী হবে?"],
      a: [["They stay, but without a person", "থেকে যাবে, তবে কোনো মানুষ ছাড়া"], ["They are deleted together with him", "তাঁর সঙ্গে সেগুলোও মুছে যাবে"], ["They move to his next workspace", "তাঁর পরের Workspace-এ চলে যাবে"]],
      why: ["The code sets `assigneeId` to `null`, because the work belongs to the company.", "কাজগুলো প্রতিষ্ঠানের, তাই কোড শুধু `assigneeId`-এর মান `null` করে দেয়।"],
    },
    {
      q: ["Why do the open invitations of a removed person end too?", "বাদ পড়া মানুষের পাঠানো আমন্ত্রণগুলোও শেষ হয়ে যায় কেন?"],
      a: [["The person could come back with a second address", "তিনি অন্য একটি ঠিকানা দিয়ে ফিরে আসতে পারতেন"], ["Invitations belong to the table of tasks", "আমন্ত্রণগুলো কাজের টেবিলের অংশ"], ["Only the owner may send invitations", "শুধু মালিকই আমন্ত্রণ পাঠাতে পারেন"]],
      why: ["Somebody could invite their own second address first. The foreign key with `cascade` prevents that.", "কেউ আগেই নিজের আরেকটি ঠিকানাকে আমন্ত্রণ জানিয়ে রাখতে পারেন। Foreign Key-এর `cascade` তা ঠেকায়।"],
    },
  ],
  "handing-over-ownership": [
    {
      q: ["How does this project make sure that there is only one owner?", "মালিক যেন একজনই থাকেন, এই প্রকল্প তা নিশ্চিত করে কীভাবে?"],
      a: [["With a unique index in the database", "ডেটাবেসে Unique Index দিয়ে"], ["With a hidden button", "একটি বোতাম লুকিয়ে"], ["With a daily check", "প্রতিদিন একবার যাচাই করে"]],
      why: ["Two clicks at the same moment could get past the code, but not past the index.", "একই মুহূর্তের দুটি ক্লিক কোডকে ফাঁকি দিতে পারে, কিন্তু Index-কে নয়।"],
    },
    {
      q: ["The old owner has stepped down, but then the new owner isn't found, and the code throws an error. Who owns the workspace now?", "পুরোনো মালিক সরে দাঁড়ালেন, কিন্তু নতুন মালিককে পাওয়া গেল না এবং কোড ত্রুটি জানাল। এখন Workspace-টির মালিক কে?"],
      a: [["Still the old owner", "আগের মালিকই"], ["Nobody at the moment", "আপাতত কেউ নন"], ["The oldest admin", "সবচেয়ে পুরোনো অ্যাডমিন"]],
      why: ["The error undoes the whole transaction, so the first step never happened.", "ত্রুটি হলে পুরো Transaction বাতিল হয়। তাই প্রথম ধাপটিও আর থাকে না।"],
    },
    {
      q: ["Why does the old owner step down before the new one takes over, and not after?", "নতুন মালিক দায়িত্ব নেওয়ার আগেই পুরোনো মালিককে সরে দাঁড়াতে হয় কেন, পরে নয় কেন?"],
      a: [["The index never allows two owners", "Index কখনো দুজন মালিক থাকতে দেয় না"], ["An admin can't change any roles", "অ্যাডমিন কোনো ভূমিকা বদলাতে পারেন না"], ["The new owner has to log in first", "নতুন মালিককে আগে লগইন করতে হয়"]],
      why: ["In the other order, there would be two owners for a moment, and PostgreSQL would refuse that.", "উল্টো ক্রমে করলে এক মুহূর্তের জন্য দুজন মালিক হতেন, আর PostgreSQL তা মেনে নিত না।"],
    },
  ],
  "deleting-a-workspace": [
    {
      q: ["Why must the owner type the name of the workspace first?", "মালিককে আগে Workspace-এর নাম লিখতে হয় কেন?"],
      a: [["So that nobody deletes it by accident", "যাতে ভুল করে কেউ মুছে না ফেলে"], ["The database needs the name", "ডেটাবেসের নামটি দরকার"], ["To find the workspace", "Workspace খুঁজে পেতে"]],
      why: ["One request can delete the work of a whole company.", "একটি অনুরোধেই পুরো প্রতিষ্ঠানের কাজ মুছে যেতে পারে।"],
    },
    {
      q: ["Some tasks are assigned to members. The code deletes the workspace, but not the projects first. What does PostgreSQL do?", "কিছু কাজ সদস্যদের দেওয়া আছে। কোড আগে প্রকল্প না মুছে সরাসরি Workspace মুছতে গেল। PostgreSQL কী করবে?"],
      a: [["It stops with an error and deletes nothing", "ত্রুটি দেখিয়ে থামবে, কিছুই মুছবে না"], ["It deletes everything except the tasks", "কাজগুলো বাদে সবকিছু মুছে দেবে"], ["It deletes the members and keeps the rest", "সদস্যদের মুছে বাকি সব রেখে দেবে"]],
      why: ["It would have to delete a member who still has a task, and the foreign key forbids that.", "তাকে এমন সদস্য মুছতে হতো, যাঁর নামে তখনো কাজ আছে। Foreign Key তা হতে দেয় না।"],
    },
    {
      q: ["Many products only mark a workspace as deleted for 30 days. What is that good for?", "অনেক পণ্য Workspace-কে ৩০ দিন শুধু “মুছে ফেলা” বলে চিহ্নিত করে রাখে। এতে লাভ কী?"],
      a: [["The customer can still change their mind", "ক্রেতা চাইলে মত বদলাতে পারেন"], ["The database gets smaller immediately", "ডেটাবেস সঙ্গে সঙ্গে ছোট হয়ে যায়"], ["Nobody has to write a cleanup program", "পরে মোছার কোনো প্রোগ্রাম লিখতে হয় না"]],
      why: ["The rows still exist, so you can bring them back. After that, a program has to delete them.", "সারিগুলো তখনো থাকে, তাই ফিরিয়ে আনা যায়। এরপর একটি প্রোগ্রামকে সেগুলো মুছতে হয়।"],
    },
  ],
  "many-workspaces": [
    {
      q: ["Which index helps to list the open tasks of one company?", "একটি প্রতিষ্ঠানের বাকি কাজ দেখাতে কোন Index কাজে লাগে?"],
      a: ["`(workspace_id, status)`", "`(status, workspace_id)`", "`(title)`"],
      why: ["It begins with the workspace, like a phone book that is sorted by city first.", "এটি Workspace দিয়ে শুরু, যেন আগে শহর ধরে সাজানো ফোনবই।"],
    },
    {
      q: ["Which question does an index on `(workspace_id, assignee_id)` answer quickly?", "`(workspace_id, assignee_id)`-এর ওপর Index থাকলে কোন প্রশ্নের উত্তর দ্রুত আসে?"],
      a: [["Which tasks does Nadia have in this company?", "এই প্রতিষ্ঠানে নাদিয়ার কাজ কোনগুলো?"], ["Which tasks have “print” in their title?", "কোন কাজের শিরোনামে “print” আছে?"], ["Which company joined the product last?", "কোন প্রতিষ্ঠান সবার শেষে যোগ দিয়েছে?"]],
      why: ["The index is sorted by workspace first and then by person, just like the question.", "Index-টি আগে Workspace, তারপর মানুষ ধরে সাজানো। প্রশ্নটিও ঠিক তেমন।"],
    },
    {
      q: ["One company exports everything it has, and all others have to wait. What helps?", "একটি প্রতিষ্ঠান তার সব তথ্য একবারে নামাচ্ছে, আর বাকিদের অপেক্ষা করতে হচ্ছে। কী করলে কাজ হবে?"],
      a: [["A limit on how much one request can fetch", "এক অনুরোধে কতটুকু আনা যাবে তার সীমা"], ["A second owner for the largest company", "সবচেয়ে বড় প্রতিষ্ঠানে দ্বিতীয় একজন মালিক"], ["A unique name for each of the tasks", "প্রতিটি কাজের জন্য আলাদা একটি নাম"]],
      why: ["This is the noisy neighbor problem: all companies share the same database.", "একে বলে Noisy Neighbor সমস্যা, কারণ সব প্রতিষ্ঠান একই ডেটাবেস ব্যবহার করে।"],
    },
  ],
  "testing-the-walls": [
    {
      q: ["Why does a test need at least two workspaces?", "একটি Test-এ অন্তত দুটি Workspace লাগে কেন?"],
      a: [["With one, a query without `WHERE` looks right", "একটি থাকলে `WHERE` ছাড়া Query-ও ঠিক মনে হয়"], ["PostgreSQL needs two", "PostgreSQL-এর দুটি লাগে"], ["To measure the speed", "গতি মাপার জন্য"]],
      why: ["Only a second company shows that the rows of others really stay hidden.", "দ্বিতীয় প্রতিষ্ঠান থাকলে তবেই বোঝা যায়, অন্যের সারি সত্যিই আড়ালে থাকে।"],
    },
    {
      q: ["A stranger asks for a real workspace and for one that was made up. What should the test expect?", "বাইরের একজন মানুষ একটি সত্যিকারের Workspace ও একটি বানানো Workspace চাইলেন। পরীক্ষায় কী আশা করা উচিত?"],
      a: [["Exactly the same answer twice", "দুবারই হুবহু একই উত্তর"], ["An error only for the made-up one", "শুধু বানানোটির জন্য ত্রুটি"], ["Two different error messages", "দুটি আলাদা ত্রুটির বার্তা"]],
      why: ["Any difference would tell the stranger which workspaces exist.", "সামান্য পার্থক্য থাকলেও বাইরের মানুষ বুঝে যেতেন কোন Workspace-টি সত্যিই আছে।"],
    },
    {
      q: ["Why does each of the three walls have a test of its own?", "তিনটি দেয়ালের প্রতিটির জন্য আলাদা পরীক্ষা আছে কেন?"],
      a: [["Two good walls can hide a broken one", "দুটি ভালো দেয়াল একটি ভাঙা দেয়ালকে আড়াল করতে পারে"], ["Each wall protects another company", "প্রতিটি দেয়াল আলাদা প্রতিষ্ঠানকে রক্ষা করে"], ["One test can send only one request", "একটি পরীক্ষা মাত্র একটি অনুরোধ পাঠাতে পারে"]],
      why: ["If one wall fails, the others still stop the request, and nobody notices the damage.", "একটি দেয়াল ভাঙলেও অন্যগুলো অনুরোধ আটকে দেয়। তাই ক্ষতিটি কারও চোখে পড়ে না।"],
    },
  ],
};
