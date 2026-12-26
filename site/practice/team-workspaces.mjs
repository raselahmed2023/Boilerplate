export default {
  "saas-and-tenants": {
    q: ["What is a tenant?", "Tenant কী?"],
    a: [["A customer with their own space in a shared program", "একই প্রোগ্রামে নিজের জায়গা থাকা একজন ক্রেতা"], ["A server that you rent", "ভাড়া নেওয়া সার্ভার"], ["A user with admin rights", "admin অধিকার থাকা ব্যবহারকারী"]],
    why: ["It is like a flat in an apartment building: one house, but each has its own door.", "যেন একটি ভবনের ফ্ল্যাট: বাড়ি একটি, কিন্তু প্রত্যেকের দরজা আলাদা।"],
  },
  "from-requirements-to-tables": {
    q: ["“A task belongs to a project.” What does “belongs to” become?", "“একটি কাজ একটি প্রকল্পের অংশ।” “অংশ” কথাটি ডেটাবেসে কী হয়?"],
    a: [["A key", "একটি Key"], ["A table", "একটি টেবিল"], ["A page", "একটি পৃষ্ঠা"]],
    why: ["Nouns become tables, and the words between them become keys.", "বিশেষ্যগুলো হয় টেবিল, আর তাদের সম্পর্কগুলো হয় Key।"],
  },
  "isolation-models": {
    q: ["Which way suits many small customers?", "অনেক ছোট ক্রেতার জন্য কোন উপায় মানায়?"],
    a: [["Shared tables with a `workspace_id`", "`workspace_id`-সহ একই টেবিল"], ["A database for each customer", "প্রত্যেকের জন্য আলাদা ডেটাবেস"], ["A server for each customer", "প্রত্যেকের জন্য আলাদা সার্ভার"]],
    why: ["There is one set of tables to update. In return, your code has to build the walls.", "হালনাগাদ করতে হয় একই টেবিল। তবে দেয়ালগুলো আপনার কোডকেই গড়তে হয়।"],
  },
  membership: {
    q: ["Where does the role of a person in a workspace belong?", "Workspace-এ একজন মানুষের ভূমিকা কোথায় থাকা উচিত?"],
    a: [["In `members`", "`members`-এ"], ["In `users`", "`users`-এ"], ["In `workspaces`", "`workspaces`-এ"]],
    why: ["One person can have a different role in each company.", "একজন মানুষের একেক প্রতিষ্ঠানে একেক ভূমিকা থাকতে পারে।"],
  },
  "creating-a-workspace": {
    q: ["Why do the company and its owner go into one transaction?", "প্রতিষ্ঠান ও তার মালিক একই Transaction-এ যোগ হয় কেন?"],
    a: [["So that no workspace exists without an owner", "যাতে মালিক ছাড়া কোনো Workspace না থাকে"], ["Because it is faster", "দ্রুত হয় বলে"], ["So that nobody can delete it", "যাতে কেউ মুছতে না পারে"]],
    why: ["If the program stops in between, neither of the two is saved.", "মাঝখানে প্রোগ্রাম থেমে গেলে দুটির কোনোটিই জমা হয় না।"],
  },
  "switching-workspaces": {
    q: ["How does the API know which workspace you mean?", "আপনি কোন Workspace বোঝাচ্ছেন, API তা জানে কীভাবে?"],
    a: [["From the address", "ঠিকানা থেকে"], ["From the last one you opened", "শেষে যেটি খুলেছিলেন তা থেকে"], ["From your role", "আপনার ভূমিকা থেকে"]],
    why: ["The address belongs to the tab, so two tabs can show two companies.", "ঠিকানা প্রতিটি ট্যাবের নিজের, তাই দুই ট্যাবে দুই প্রতিষ্ঠান খোলা রাখা যায়।"],
  },
  "workspace-guard": {
    q: ["Somebody is removed from a workspace. When do they lose access?", "একজনকে Workspace থেকে সরানো হলো। কখন তাঁর প্রবেশ বন্ধ হবে?"],
    a: [["With the next request", "পরের অনুরোধেই"], ["After the next login", "পরের লগইনের পরে"], ["After seven days", "সাত দিন পরে"]],
    why: ["The guard looks into `members` with every request.", "Guard প্রতিটি অনুরোধে `members` দেখে নেয়।"],
  },
  "workspace-roles": {
    q: ["Whom may an admin remove here?", "এখানে একজন admin কাকে সরাতে পারেন?"],
    a: [["People with a role below their own", "যাঁদের ভূমিকা তাঁর নিজের চেয়ে নিচে"], ["Everybody", "সবাইকে"], ["Only the owner", "শুধু মালিককে"]],
    why: ["Otherwise an admin could throw out the owner.", "নইলে admin মালিককেই বের করে দিতে পারতেন।"],
  },
  "scoping-rule": {
    q: ["Task ids are long and random. May “find task” leave out the workspace?", "কাজের id লম্বা ও এলোমেলো। “কাজ খুঁজুন” Query-তে কি Workspace বাদ দেওয়া যায়?"],
    a: [["No, an id isn't a secret", "না, id কোনো গোপন তথ্য নয়"], ["Yes, nobody can guess it", "হ্যাঁ, কেউ অনুমান করতে পারবে না"], ["Yes, for reading", "হ্যাঁ, শুধু পড়ার জন্য"]],
    why: ["Ids appear in addresses, screenshots and emails. Every query names the workspace.", "id দেখা যায় ঠিকানায়, Screenshot-এ ও ইমেইলে। তাই প্রতিটি Query-তে Workspace লিখতে হয়।"],
  },
  "workspace-keys": {
    q: ["What stops a task from using a project of another company?", "একটি কাজকে অন্য প্রতিষ্ঠানের প্রকল্পে যুক্ত হওয়া থেকে কী আটকায়?"],
    a: [["A foreign key on workspace and project together", "Workspace ও প্রকল্প মিলিয়ে একটি Foreign Key"], ["A foreign key on the project alone", "শুধু প্রকল্পের ওপর Foreign Key"], ["A unique name", "আলাদা নাম"]],
    why: ["The normal key only checks that the project exists somewhere.", "সাধারণ Key শুধু দেখে, প্রকল্পটি কোথাও আছে কি না।"],
  },
  "row-level-security": {
    q: ["Who doesn't have to obey row-level security by default?", "সাধারণভাবে কাকে Row-Level Security মানতে হয় না?"],
    a: [["The owner of the table and superusers", "টেবিলের মালিক ও Superuser-কে"], ["Every logged-in person", "লগইন করা সবাইকে"], ["Nobody, it applies to all", "কাউকেই না, সবার জন্য প্রযোজ্য"]],
    why: ["That is why the program switches to another role before it works.", "তাই কাজের আগে প্রোগ্রাম অন্য একটি Role-এ চলে যায়।"],
  },
  "inviting-people": {
    q: ["What does the database keep of the invitation's token?", "আমন্ত্রণের Token-এর কোন অংশ ডেটাবেসে থাকে?"],
    a: [["Only its hash", "শুধু তার Hash"], ["The token itself", "Token-টিই"], ["Nothing", "কিছুই না"]],
    why: ["Somebody who steals the database still can't use the links.", "কেউ ডেটাবেস চুরি করলেও লিংকগুলো ব্যবহার করতে পারে না।"],
  },
  "accepting-an-invitation": {
    q: ["An invitation is forwarded to a stranger. Why doesn't it work for them?", "একটি আমন্ত্রণ অচেনা কাউকে পাঠিয়ে দেওয়া হলো। তাঁর জন্য কাজ করে না কেন?"],
    a: [["It is tied to one address", "এটি একটি ঠিকানার সঙ্গে বাঁধা"], ["Links can't be forwarded", "লিংক অন্যকে পাঠানো যায় না"], ["It works only on one computer", "এটি শুধু একটি কম্পিউটারে চলে"]],
    why: ["The API compares the invited address with the address of the person who is logged in.", "API আমন্ত্রিত ঠিকানার সঙ্গে লগইন করা মানুষের ঠিকানা মিলিয়ে দেখে।"],
  },
  "removing-a-member": {
    q: ["Which row do you delete when somebody leaves a team?", "কেউ দল ছাড়লে কোন সারিটি মুছবেন?"],
    a: [["The one in `members`", "`members`-এর সারি"], ["The one in `users`", "`users`-এর সারি"], ["All their tasks", "তাঁর সব কাজ"]],
    why: ["The person keeps the account, and the tasks belong to the company.", "মানুষটির অ্যাকাউন্ট থেকে যায়, আর কাজগুলো প্রতিষ্ঠানের।"],
  },
  "handing-over-ownership": {
    q: ["How does this project make sure that there is only one owner?", "মালিক যেন একজনই থাকেন, এই প্রকল্প তা নিশ্চিত করে কীভাবে?"],
    a: [["With a unique index in the database", "ডেটাবেসে Unique Index দিয়ে"], ["With a hidden button", "একটি বোতাম লুকিয়ে"], ["With a daily check", "প্রতিদিন একবার যাচাই করে"]],
    why: ["Two clicks at the same moment could get past the code, but not past the index.", "একই মুহূর্তের দুটি ক্লিক কোডকে ফাঁকি দিতে পারে, কিন্তু Index-কে নয়।"],
  },
  "deleting-a-workspace": {
    q: ["Why must the owner type the name of the workspace first?", "মালিককে আগে Workspace-এর নাম লিখতে হয় কেন?"],
    a: [["So that nobody deletes it by accident", "যাতে ভুল করে কেউ মুছে না ফেলে"], ["The database needs the name", "ডেটাবেসের নামটি দরকার"], ["To find the workspace", "Workspace খুঁজে পেতে"]],
    why: ["One request can delete the work of a whole company.", "একটি অনুরোধেই পুরো প্রতিষ্ঠানের কাজ মুছে যেতে পারে।"],
  },
  "many-workspaces": {
    q: ["Which index helps to list the open tasks of one company?", "একটি প্রতিষ্ঠানের বাকি কাজ দেখাতে কোন Index কাজে লাগে?"],
    a: ["`(workspace_id, status)`", "`(status, workspace_id)`", "`(title)`"],
    why: ["It begins with the workspace, like a phone book that is sorted by city first.", "এটি Workspace দিয়ে শুরু, যেন আগে শহর ধরে সাজানো ফোনবই।"],
  },
  "testing-the-walls": {
    q: ["Why does a test need at least two workspaces?", "একটি Test-এ অন্তত দুটি Workspace লাগে কেন?"],
    a: [["With one, a query without `WHERE` looks right", "একটি থাকলে `WHERE` ছাড়া Query-ও ঠিক মনে হয়"], ["PostgreSQL needs two", "PostgreSQL-এর দুটি লাগে"], ["To measure the speed", "গতি মাপার জন্য"]],
    why: ["Only a second company shows that the rows of others really stay hidden.", "দ্বিতীয় প্রতিষ্ঠান থাকলে তবেই বোঝা যায়, অন্যের সারি সত্যিই আড়ালে থাকে।"],
  },
};
