// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "saas-and-tenants": [
    {
      q: ["What is a multi-tenant SaaS product?", "Multi-tenant SaaS পণ্য কী?"],
      a: ["It's a program that customers use through a website, without installing it. One running program serves many customers, called tenants, and each of them sees only its own data. An example is a task board that a printing shop and a courier service both use.", "এটি এমন একটি প্রোগ্রাম, যা ক্রেতারা ইনস্টল না করে ওয়েবসাইট থেকেই ব্যবহার করেন। একটি চলমান প্রোগ্রাম অনেক ক্রেতা বা Tenant-কে সেবা দেয়, আর প্রত্যেকে শুধু নিজের তথ্য দেখে। যেমন কাজের একটি বোর্ড, যা একটি ছাপাখানা ও একটি কুরিয়ার প্রতিষ্ঠান দুটিই ব্যবহার করে।"],
    },
    {
      q: ["Why would you create a workspace for each new person, even if they work alone?", "কেউ একা কাজ করলেও প্রত্যেক নতুন মানুষের জন্য একটি Workspace তৈরি করবেন কেন?"],
      a: ["Because teams often come later. If every list belongs to a user, all tables, queries and addresses have to change when the first team arrives. If it belongs to a workspace from the start, you only add more members.", "কারণ দল অনেক সময় পরে আসে। প্রতিটি তালিকা একজন ব্যবহারকারীর হলে প্রথম দলটি আসার সময় সব টেবিল, Query ও ঠিকানা বদলাতে হয়। শুরু থেকেই তালিকাগুলো Workspace-এর হলে শুধু নতুন সদস্য যোগ করলেই চলে।"],
    },
  ],
  "from-requirements-to-tables": [
    {
      q: ["How do you get from requirements to database tables?", "চাহিদা থেকে ডেটাবেসের টেবিল কীভাবে ঠিক করবেন?"],
      a: ["I first write down in plain sentences what the product must do. The nouns, such as project and task, become tables. Words like “belongs to” become keys between them. Then I draw an ER diagram before I create anything.", "প্রথমে পণ্যটি কী কী করবে, তা সহজ বাক্যে লিখি। প্রকল্প বা কাজের মতো বিশেষ্যগুলো টেবিল হয়, আর “এর অংশ” ধরনের কথাগুলো হয় তাদের মাঝের Key। এরপর কিছু তৈরি করার আগে একটি ER Diagram এঁকে নিই।"],
    },
    {
      q: ["The requirement says: “When somebody leaves, the work stays.” How does that change your tables?", "চাহিদায় লেখা আছে: “কেউ চলে গেলেও কাজ থেকে যায়।” এতে আপনার টেবিলে কী বদলাবে?"],
      a: ["The person of a task must be optional, so the column `assignee_id` may be empty. The title and the status stay required. When somebody leaves, the program empties this column and keeps the task, so somebody else can take it over.", "কাজের সঙ্গে মানুষ যুক্ত থাকা বাধ্যতামূলক করা যাবে না, তাই `assignee_id` কলামটি ফাঁকা থাকতে পারবে। শিরোনাম ও অবস্থা অবশ্য থাকতেই হবে। কেউ চলে গেলে প্রোগ্রাম কলামটি খালি করে কাজটি রেখে দেয়, যাতে অন্য কেউ তা নিতে পারেন।"],
    },
  ],
  "isolation-models": [
    {
      q: ["What are the three common ways to keep the data of many customers apart?", "অনেক ক্রেতার তথ্য আলাদা রাখার তিনটি প্রচলিত উপায় কী কী?"],
      a: ["A database for each tenant, a schema for each tenant, or shared tables with a column such as `workspace_id`. The first way separates best, but every update has to run in every database. Shared tables are the easiest to update, but the code has to build the walls.", "প্রত্যেকের জন্য আলাদা ডেটাবেস, প্রত্যেকের জন্য আলাদা Schema, অথবা `workspace_id`-এর মতো কলামসহ সবার একই টেবিল। প্রথমটিতে তথ্য সবচেয়ে বেশি আলাদা থাকে, কিন্তু প্রতিটি হালনাগাদ সব ডেটাবেসে চালাতে হয়। একই টেবিল হালনাগাদ করা সবচেয়ে সহজ, তবে দেয়ালগুলো কোডকেই তুলতে হয়।"],
    },
    {
      q: ["When would you choose shared tables, and how do you reduce the risk?", "সবার জন্য একই টেবিল কখন বেছে নেবেন, আর ঝুঁকি কমাবেন কীভাবে?"],
      a: ["I'd choose them for many small and medium customers. The risk is a query that forgets the workspace and shows the data of others. So I'd build several walls: every query names the workspace, the keys include it, and PostgreSQL checks it with row-level security.", "ছোট ও মাঝারি ক্রেতা অনেক হলে এটি বেছে নেব। ঝুঁকি হলো, কোনো Query-তে Workspace লিখতে ভুলে গেলে অন্যের তথ্য দেখা যেতে পারে। তাই কয়েকটি দেয়াল তুলব: প্রতিটি Query-তে Workspace থাকবে, Key-তেও থাকবে, আর PostgreSQL নিজে Row-Level Security দিয়ে তা যাচাই করবে।"],
    },
  ],
  membership: [
    {
      q: ["What is a many-to-many relation, and how do you store it?", "Many-to-Many সম্পর্ক কী, আর তা কীভাবে রাখা হয়?"],
      a: ["It means that each side can have many of the other: one person can be in many workspaces, and one workspace has many people. A relational database keeps this in a table of its own. In `members`, each row connects one person with one workspace.", "এর মানে দুই পক্ষেরই অন্য পক্ষের অনেকগুলো থাকতে পারে: একজন মানুষ অনেক Workspace-এ থাকতে পারেন, আবার একটি Workspace-এ অনেক মানুষ থাকেন। Relational ডেটাবেসে এর জন্য আলাদা একটি টেবিল লাগে। `members`-এর প্রতিটি সারি একজন মানুষকে একটি Workspace-এর সঙ্গে যুক্ত করে।"],
    },
    {
      q: ["What is the difference between a role for the whole platform and a role inside a workspace?", "পুরো পণ্যের ভূমিকা আর একটি Workspace-এর ভেতরের ভূমিকার পার্থক্য কী?"],
      a: ["A platform role is for the people who run the product, such as the support team. A workspace role counts in one company only, so it stands in the membership. If you mix the two, an admin of one company could suddenly manage all the others.", "পুরো পণ্যের ভূমিকা তাঁদের জন্য, যাঁরা পণ্যটি চালান, যেমন সহায়তা দল। Workspace-এর ভূমিকা শুধু একটি প্রতিষ্ঠানে খাটে, তাই তা সদস্যপদের সঙ্গে লেখা থাকে। দুটি মিশিয়ে ফেললে এক প্রতিষ্ঠানের অ্যাডমিন হঠাৎ বাকি সব প্রতিষ্ঠানও চালাতে পারতেন।"],
    },
  ],
  "creating-a-workspace": [
    {
      q: ["What is a transaction, and why does creating a workspace need one?", "Transaction কী, আর Workspace তৈরি করতে এটি লাগে কেন?"],
      a: ["A transaction is a group of changes that either all happen or not at all. A new workspace needs a row in `workspaces` and a row for its owner in `members`. Without a transaction, a crash in between could leave a workspace that nobody can open.", "Transaction হলো কয়েকটি পরিবর্তনের একটি দল, যার হয় সবগুলো হয়, নয়তো একটিও হয় না। নতুন Workspace-এর জন্য `workspaces`-এ একটি সারি এবং মালিকের জন্য `members`-এ একটি সারি লাগে। Transaction না থাকলে মাঝপথে প্রোগ্রাম থেমে গিয়ে এমন Workspace থেকে যেতে পারে, যা কেউ খুলতে পারেন না।"],
    },
    {
      q: ["What happens if one step inside a transaction uses `db` instead of `tx`?", "Transaction-এর ভেতরে একটি ধাপে `tx`-এর বদলে `db` লিখলে কী হয়?"],
      a: ["That step isn't part of the transaction. It runs on its own and is saved at once. If a later step fails, PostgreSQL undoes everything that used `tx`, but the change made with `db` stays. So half of the work is left in the database.", "ধাপটি তখন আর Transaction-এর অংশ থাকে না। সেটি আলাদাভাবে চলে এবং সঙ্গে সঙ্গে জমা হয়ে যায়। পরের কোনো ধাপ ব্যর্থ হলে `tx` দিয়ে করা সবকিছু PostgreSQL বাতিল করে, কিন্তু `db` দিয়ে করা পরিবর্তনটি থেকে যায়। ফলে ডেটাবেসে অর্ধেক কাজ পড়ে থাকে।"],
    },
  ],
  "switching-workspaces": [
    {
      q: ["How does a person switch from one workspace to another in this API?", "এই API-তে একজন মানুষ এক Workspace থেকে অন্যটিতে যান কীভাবে?"],
      a: ["The website loads the list for its menu with `GET /workspaces`. When the person chooses another one, the website simply uses the new id in the address, as in `/workspaces/B/tasks`. The server doesn't have to remember anything.", "ওয়েবসাইট মেনুর তালিকাটি আনে `GET /workspaces` দিয়ে। মানুষটি অন্য একটি বেছে নিলে ওয়েবসাইট ঠিকানায় শুধু নতুন id-টি ব্যবহার করে, যেমন `/workspaces/B/tasks`। সার্ভারকে কিছুই মনে রাখতে হয় না।"],
    },
    {
      q: ["Is it a security problem that the workspace id is visible in the address?", "ঠিকানায় Workspace-এর id দেখা যাওয়া কি নিরাপত্তার সমস্যা?"],
      a: ["No, as long as the server checks it. Anybody can type another id, so the id only says what the person wants, not what they may do. With every request, the API looks up whether the logged-in person belongs to that workspace.", "না, যদি সার্ভার তা যাচাই করে। যে কেউ অন্য একটি id লিখতে পারেন। তাই id থেকে শুধু বোঝা যায় মানুষটি কী চান, তাঁর অনুমতি আছে কি না তা নয়। প্রতিটি অনুরোধে API দেখে নেয়, লগইন করা মানুষটি ওই Workspace-এর সদস্য কি না।"],
    },
  ],
  "workspace-guard": [
    {
      q: ["What does the workspace guard check that the login doesn't?", "লগইন যা যাচাই করে না, Workspace-এর Guard তার কোনটি যাচাই করে?"],
      a: ["The login only says who you are. The guard checks whether you belong to this workspace. It looks for your row in `members` before any address inside the workspace does its work, and it finds your role at the same time.", "লগইন শুধু বলে আপনি কে। আপনি এই Workspace-এর সদস্য কি না, তা যাচাই করে Guard। Workspace-এর ভেতরের কোনো ঠিকানা কাজ শুরু করার আগেই সে `members`-এ আপনার সারিটি খোঁজে এবং একই সঙ্গে আপনার ভূমিকাও জেনে নেয়।"],
    },
    {
      q: ["Looking into the database with every request costs time. Why is it still worth it?", "প্রতিটি অনুরোধে ডেটাবেস দেখতে সময় লাগে। তবু এটি করা ভালো কেন?"],
      a: ["Because the answer is always up to date: if somebody is removed, the very next click fails. The lookup is also quick, since workspace and person together are the primary key. A role in a token saves this query, but it can be out of date until the token ends.", "কারণ উত্তরটি সব সময় হালনাগাদ থাকে: কাউকে বাদ দিলে তাঁর ঠিক পরের ক্লিকটিই আর কাজ করে না। খোঁজাটাও দ্রুত হয়, কারণ Workspace ও মানুষ মিলেই Primary Key। Token-এ ভূমিকা রাখলে এই Query লাগে না, তবে মেয়াদ শেষ হওয়া পর্যন্ত তথ্যটি পুরোনো থেকে যেতে পারে।"],
    },
  ],
  "workspace-roles": [
    {
      q: ["What is role-based access control?", "ভূমিকা অনুযায়ী অনুমতি (Role-Based Access Control) বলতে কী বোঝায়?"],
      a: ["Each person gets a role, and the role decides what they may do. For example, only an owner may delete a workspace, an admin may also manage members, and a member may edit tasks. The rules stand in one table in the code.", "প্রত্যেক মানুষের একটি ভূমিকা থাকে, আর তিনি কী কী করতে পারবেন তা ঠিক হয় সেই ভূমিকা থেকে। যেমন Workspace মুছতে পারেন শুধু মালিক, সদস্যদের দেখাশোনা অ্যাডমিনও করতে পারেন, আর সাধারণ সদস্য কাজ বদলাতে পারেন। নিয়মগুলো কোডের একটি তালিকাতেই লেখা থাকে।"],
    },
    {
      q: ["Admins may manage members. Why does the code need one more rule?", "অ্যাডমিন সদস্যদের দেখাশোনা করতে পারেন। তবু কোডে আরও একটি নিয়ম লাগে কেন?"],
      a: ["The permission doesn't say who the change is about. With it alone, an admin could remove the owner or turn a friend into an owner. So the code also compares the roles: the other person's role has to be below your own, both before and after the change.", "অনুমতিটি বলে না পরিবর্তনটি কাকে নিয়ে। শুধু এটুকু থাকলে অ্যাডমিন মালিককে বাদ দিতে পারতেন, এমনকি বন্ধুকে মালিক বানিয়ে দিতে পারতেন। তাই কোড ভূমিকাও মিলিয়ে দেখে: পরিবর্তনের আগে ও পরে দুবারই অন্যজনের ভূমিকা আপনার চেয়ে নিচে হতে হবে।"],
    },
  ],
  "scoping-rule": [
    {
      q: ["What is the most important rule for queries in a multi-tenant program?", "Multi-tenant প্রোগ্রামে Query লেখার সবচেয়ে জরুরি নিয়ম কী?"],
      a: ["Every query names the workspace, not only the ones that show lists. To change a task, I search for its id and the workspace together. If the task belongs to another company, nothing is found, and the API answers `404`.", "প্রতিটি Query-তে Workspace-এর উল্লেখ থাকবে, শুধু তালিকা দেখানোর সময় নয়। একটি কাজ বদলাতে হলে তার id ও Workspace একসঙ্গে মিলিয়ে খুঁজি। কাজটি অন্য প্রতিষ্ঠানের হলে কিছুই পাওয়া যায় না, আর API উত্তর দেয় `404`।"],
    },
    {
      q: ["How would you make sure that nobody in your team forgets this rule?", "দলের কেউ যেন এই নিয়ম না ভোলেন, তা কীভাবে নিশ্চিত করবেন?"],
      a: ["I wouldn't rely on memory. The functions that talk to the database ask for the workspace as a required value, so TypeScript reports an error if it's missing. Tests with two companies find a query that still ignores it.", "মানুষের মনে রাখার ওপর ভরসা করব না। যেসব Function ডেটাবেসের সঙ্গে কাজ করে, সেগুলোতে Workspace দেওয়া বাধ্যতামূলক করব, যাতে না দিলে TypeScript ত্রুটি দেখায়। তারপরও কোনো Query তা এড়িয়ে গেলে দুটি প্রতিষ্ঠান দিয়ে করা পরীক্ষায় ধরা পড়বে।"],
    },
  ],
  "workspace-keys": [
    {
      q: ["What is a composite foreign key?", "Composite Foreign Key কী?"],
      a: ["It's a foreign key made of two or more columns, and the whole combination has to exist in the other table. In `tasks`, for example, workspace and project together must match one row in `projects`. So a task can't use a project of another company.", "এটি দুই বা তার বেশি কলাম মিলে তৈরি একটি Foreign Key, যার পুরো জোড়াটি অন্য টেবিলে থাকতে হয়। যেমন `tasks`-এর Workspace ও প্রকল্প একসঙ্গে `projects`-এর একটি সারির সঙ্গে মিলতে হবে। তাই কোনো কাজে অন্য প্রতিষ্ঠানের প্রকল্প জুড়ে দেওয়া যায় না।"],
    },
    {
      q: ["How can the database make sure that only members of a workspace get its tasks?", "শুধু Workspace-এর সদস্যরাই সেখানকার কাজ পাবেন, ডেটাবেস তা কীভাবে নিশ্চিত করতে পারে?"],
      a: ["With the same kind of key. The pair of workspace and assignee in `tasks` points to the pair of workspace and person in `members`. If that person isn't in the workspace, PostgreSQL refuses the task, even if the code forgot to check.", "একই ধরনের Key দিয়ে। `tasks`-এর Workspace ও দায়িত্ব পাওয়া মানুষের জোড়াটি `members`-এর Workspace ও মানুষের জোড়ার সঙ্গে যুক্ত থাকে। মানুষটি ওই Workspace-এ না থাকলে PostgreSQL কাজটি গ্রহণ করে না, কোডে যাচাই বাদ পড়লেও নয়।"],
    },
  ],
  "row-level-security": [
    {
      q: ["What is row-level security in PostgreSQL?", "PostgreSQL-এর Row-Level Security কী?"],
      a: ["It's a rule on a table that decides which rows can be seen and changed. For example, a policy lets through only the rows whose `workspace_id` is the current workspace. If a query forgets its `WHERE`, the rows of other companies still stay hidden.", "এটি টেবিলের ওপর দেওয়া একটি নিয়ম, যা ঠিক করে কোন সারি দেখা বা বদলানো যাবে। যেমন একটি Policy শুধু সেই সারিগুলো দেখায়, যেগুলোর `workspace_id` এখনকার Workspace-এর সঙ্গে মেলে। কোনো Query-তে `WHERE` লিখতে ভুলে গেলেও অন্য প্রতিষ্ঠানের সারি আড়ালেই থাকে।"],
    },
    {
      q: ["If you have row-level security, why do you still name the workspace in every query?", "Row-Level Security থাকলেও প্রতিটি Query-তে Workspace লিখতে হয় কেন?"],
      a: ["Because every wall can have a gap. Row-level security doesn't help if the program works as the owner of the table, for example because somebody forgot to switch the role. Then the condition in the query still protects the data. And if the condition is missing, the rule in PostgreSQL steps in.", "কারণ যেকোনো দেয়ালেই ফাঁক থাকতে পারে। কেউ Role বদলাতে ভুলে গেলে প্রোগ্রাম টেবিলের মালিক হিসেবে কাজ করে, তখন Row-Level Security কাজে আসে না। সে সময় Query-র শর্তটিই তথ্য রক্ষা করে। আবার শর্তটি বাদ পড়লে PostgreSQL-এর নিয়ম কাজে লাগে।"],
    },
  ],
  "inviting-people": [
    {
      q: ["How does an invitation by email work?", "ইমেইলে আমন্ত্রণ পাঠানোর ব্যবস্থাটি কীভাবে কাজ করে?"],
      a: ["The program stores a row with the address, the role and an end date. Then it sends a link with a long random token and keeps only the hash of that token. The invitation waits until somebody accepts it, withdraws it or replaces it, or until seven days are over.", "প্রোগ্রাম একটি সারিতে ঠিকানা, ভূমিকা ও মেয়াদ লিখে রাখে। তারপর লম্বা ও এলোমেলো Token-সহ একটি লিংক পাঠায়, আর নিজের কাছে রাখে শুধু Token-টির Hash। কেউ গ্রহণ করা, ফিরিয়ে নেওয়া, নতুন একটি পাঠানো বা সাত দিন পার হওয়া পর্যন্ত আমন্ত্রণটি অপেক্ষা করে।"],
    },
    {
      q: ["Why should an invitation end after a few days?", "কয়েক দিন পর আমন্ত্রণের মেয়াদ শেষ হওয়া উচিত কেন?"],
      a: ["An open link is like a spare key. The longer it lies in a mailbox, the more likely it is that the wrong person finds it, or that the company no longer wants this person. After seven days the link stops working, and it's easy to send a new one.", "খোলা একটি লিংক যেন বাড়তি একটি চাবি। যত বেশি দিন তা ইমেইলে পড়ে থাকে, ভুল মানুষের হাতে যাওয়ার বা প্রতিষ্ঠানের মত বদলে যাওয়ার সম্ভাবনা তত বাড়ে। তাই সাত দিন পর লিংকটি আর কাজ করে না, আর দরকার হলে সহজেই নতুন একটি পাঠানো যায়।"],
    },
  ],
  "accepting-an-invitation": [
    {
      q: ["What does the API check before somebody can accept an invitation?", "কেউ আমন্ত্রণ গ্রহণ করার আগে API কী কী যাচাই করে?"],
      a: ["The person has to be logged in, the token has to be right, and the seven days mustn't be over. The invitation must also have been sent to this person's address. Only then does the API add the new member.", "মানুষটিকে লগইন করা থাকতে হবে, Token ঠিক হতে হবে এবং সাত দিন পার হওয়া চলবে না। আমন্ত্রণটি এই মানুষের ঠিকানাতেই পাঠানো হয়ে থাকতে হবে। সব ঠিক থাকলে তবেই API নতুন সদস্যকে যোগ করে।"],
    },
    {
      q: ["Why can't the workspace guard protect the address where people accept invitations?", "যে ঠিকানায় আমন্ত্রণ গ্রহণ করা হয়, Workspace-এর Guard সেটি পাহারা দিতে পারে না কেন?"],
      a: ["The guard lets only members through, but the invited person isn't a member yet. They would never get in. So this address stands outside the guard and has checks of its own, and it takes the role from the invitation in the database.", "Guard শুধু সদস্যদের ঢুকতে দেয়, কিন্তু আমন্ত্রিত মানুষটি তখনো সদস্য নন। তিনি তাহলে কখনোই ঢুকতে পারতেন না। তাই এই ঠিকানাটি Guard-এর বাইরে থাকে, নিজের যাচাই নিজেই করে, আর ভূমিকা নেয় ডেটাবেসে রাখা আমন্ত্রণ থেকে।"],
    },
  ],
  "removing-a-member": [
    {
      q: ["What has to happen when somebody leaves a workspace?", "কেউ Workspace ছেড়ে গেলে কী কী করতে হয়?"],
      a: ["Their row in `members` is deleted, but their account stays. Their tasks remain with the company and wait for somebody else. Their open invitations end, and their work for other companies doesn't change.", "`members` থেকে তাঁর সারিটি মুছতে হয়, তবে তাঁর অ্যাকাউন্ট থেকে যায়। কাজগুলো প্রতিষ্ঠানের কাছেই থাকে এবং অন্য কারও জন্য অপেক্ষা করে। তাঁর পাঠানো অপেক্ষায় থাকা আমন্ত্রণগুলো শেষ হয়ে যায়, আর অন্য প্রতিষ্ঠানের কাজে কোনো বদল আসে না।"],
    },
    {
      q: ["Why does the code release the tasks before it deletes the member?", "সদস্যকে মোছার আগে কোড তাঁর কাজগুলো ছাড়িয়ে নেয় কেন?"],
      a: ["Each assigned task points to the member with a foreign key, and PostgreSQL doesn't delete a row that others still point to. So the code first sets `assigneeId` to `null` and then deletes the member. Both steps are in one transaction, so nothing is left half done.", "প্রতিটি দেওয়া কাজ Foreign Key দিয়ে সদস্যের সঙ্গে যুক্ত, আর কোনো সারির সঙ্গে অন্য সারি যুক্ত থাকলে PostgreSQL তা মুছতে দেয় না। তাই কোড আগে `assigneeId`-এর মান `null` করে, তারপর সদস্যকে মোছে। দুটি ধাপ একই Transaction-এ থাকায় কাজ অর্ধেক হয়ে পড়ে থাকে না।"],
    },
  ],
  "handing-over-ownership": [
    {
      q: ["How do you hand over a workspace to a new owner safely?", "নতুন মালিকের কাছে একটি Workspace নিরাপদে হস্তান্তর করবেন কীভাবে?"],
      a: ["The old owner becomes an admin and the new one becomes the owner, both in one transaction. If the second change fails, the first is undone. The owner can't leave or be removed before that, so there is always exactly one owner.", "একই Transaction-এ পুরোনো মালিক অ্যাডমিন হন, আর নতুনজন মালিক হন। দ্বিতীয় পরিবর্তনটি ব্যর্থ হলে প্রথমটিও বাতিল হয়। হস্তান্তরের আগে মালিক চলে যেতে পারেন না, তাঁকে বাদও দেওয়া যায় না। তাই মালিক সব সময় ঠিক একজনই থাকেন।"],
    },
    {
      q: ["What is a partial unique index, and why is it safer here than a check in the code?", "Partial Unique Index কী, আর এখানে কোডের যাচাইয়ের চেয়ে তা বেশি নিরাপদ কেন?"],
      a: ["It's a unique index that counts only certain rows, here those with `role = 'owner'`. So each workspace can have one owner, but many admins. A check in the code can fail if two requests come at the same moment, because both see the old state. The index refuses the second one.", "এটি এমন একটি Unique Index, যা শুধু নির্দিষ্ট কিছু সারি গোনে, এখানে যেগুলোতে `role = 'owner'`। তাই একটি Workspace-এ মালিক একজনই, তবে অ্যাডমিন অনেকজন হতে পারেন। একই মুহূর্তে দুটি অনুরোধ এলে দুটিই পুরোনো অবস্থা দেখে, তাই কোডের যাচাই ব্যর্থ হতে পারে। Index দ্বিতীয়টি আটকে দেয়।"],
    },
  ],
  "deleting-a-workspace": [
    {
      q: ["What does `onDelete: \"cascade\"` do?", "`onDelete: \"cascade\"` কী করে?"],
      a: ["If a row is deleted, the database also deletes the rows that point to it. When a workspace goes, its projects and memberships go with it. So the code doesn't have to remember every table, but you should use it with care, because one command can delete a lot.", "একটি সারি মুছলে তার সঙ্গে যুক্ত সারিগুলোও ডেটাবেস মুছে দেয়। Workspace মুছলে তার প্রকল্প ও সদস্যপদও মুছে যায়। তাই কোডকে প্রতিটি টেবিলের কথা মনে রাখতে হয় না। তবে সাবধানে ব্যবহার করতে হয়, কারণ একটি নির্দেশেই অনেক কিছু মুছে যেতে পারে।"],
    },
    {
      q: ["What is the difference between a soft delete and a hard delete?", "Soft Delete ও Hard Delete-এর পার্থক্য কী?"],
      a: ["A hard delete removes the rows at once and for good. A soft delete only marks them as deleted, so the customer can change their mind, for example within 30 days. In return, every query has to skip the marked rows, and a program has to delete them later.", "Hard Delete-এ সারিগুলো সঙ্গে সঙ্গে চিরতরে মুছে যায়। Soft Delete-এ শুধু “মুছে ফেলা” বলে চিহ্ন দেওয়া হয়, তাই ক্রেতা মত বদলাতে পারেন, যেমন ৩০ দিনের মধ্যে। বিনিময়ে প্রতিটি Query-তে চিহ্ন দেওয়া সারিগুলো বাদ দিতে হয়, আর পরে একটি প্রোগ্রাম দিয়ে সেগুলো মুছতে হয়।"],
    },
  ],
  "many-workspaces": [
    {
      q: ["How do queries stay fast when thousands of companies share one table?", "হাজার হাজার প্রতিষ্ঠান একই টেবিল ব্যবহার করলেও Query দ্রুত থাকে কীভাবে?"],
      a: ["With an index that begins with the workspace, for example `(workspace_id, project_id, status)`. PostgreSQL then goes straight to the rows of one company and doesn't read all the others. It's like a phone book that is sorted by city first and then by name.", "Workspace দিয়ে শুরু হওয়া একটি Index দিয়ে, যেমন `(workspace_id, project_id, status)`। তখন PostgreSQL সরাসরি একটি প্রতিষ্ঠানের সারিগুলোতে চলে যায়, বাকিগুলো পড়ে না। এটি এমন ফোনবইয়ের মতো, যা আগে শহর এবং তারপর নাম অনুযায়ী সাজানো।"],
    },
    {
      q: ["What is the noisy neighbor problem, and what can you do about it?", "Noisy Neighbor সমস্যা কী, আর এর সমাধান কী হতে পারে?"],
      a: ["All tenants share one database, so one company with a huge export can slow down everybody else. I'd limit how many rows one request can fetch and how many requests one workspace can send. A very large customer could also get a database of its own.", "সব Tenant একই ডেটাবেস ব্যবহার করে, তাই একটি প্রতিষ্ঠান বিশাল তালিকা নামাতে শুরু করলে বাকি সবাই ধীর হয়ে যেতে পারে। আমি এক অনুরোধে কত সারি আনা যাবে এবং একটি Workspace কতগুলো অনুরোধ পাঠাতে পারবে, তার সীমা ঠিক করে দেব। খুব বড় ক্রেতাকে আলাদা ডেটাবেসও দেওয়া যায়।"],
    },
  ],
  "testing-the-walls": [
    {
      q: ["How do you test that one company can't see the data of another?", "এক প্রতিষ্ঠান যে অন্যটির তথ্য দেখতে পায় না, তা কীভাবে পরীক্ষা করবেন?"],
      a: ["I create two companies with different owners. Then the owner of one sends every possible request to the other company, and each has to fail with `404`. I also send requests in their own workspace, but with ids from the other one.", "আলাদা মালিকের দুটি প্রতিষ্ঠান তৈরি করি। তারপর একটির মালিক হিসেবে অন্যটিতে সম্ভাব্য সব অনুরোধ পাঠাই, আর প্রতিটির উত্তর `404` হতে হবে। নিজের Workspace থেকেও অনুরোধ পাঠাই, তবে অন্য প্রতিষ্ঠানের id দিয়ে।"],
    },
    {
      q: ["Your API gets a new address next month. How do you make sure that it's tested against strangers too?", "আগামী মাসে আপনার API-তে নতুন একটি ঠিকানা যোগ হবে। বাইরের মানুষ যে সেখানেও ঢুকতে পারবেন না, সেই পরীক্ষা কীভাবে নিশ্চিত করবেন?"],
      a: ["The tests keep one list of all requests that are possible inside a workspace, and they go through it in a loop. I add the new address to that list, and every isolation test then covers it. So I don't have to write a new test for each address.", "পরীক্ষাগুলোতে Workspace-এর ভেতরের সম্ভাব্য সব অনুরোধের একটি তালিকা থাকে, আর একটি Loop সেগুলো একে একে চালায়। নতুন ঠিকানাটি সেই তালিকায় যোগ করলেই সব পরীক্ষায় সেটিও চলে আসে। তাই প্রতিটি ঠিকানার জন্য আলাদা পরীক্ষা লিখতে হয় না।"],
    },
  ],
  "plan-limits": [
    {
      q: ["How do you make sure that a free plan never gets more than three members?", "বিনা মূল্যের প্ল্যানে যে কখনো তিনজনের বেশি সদস্য হবে না, তা কীভাবে নিশ্চিত করবেন?"],
      a: ["I count and add in one transaction, and before counting I lock the row of the workspace with `SELECT … FOR UPDATE`. If two people join at once, the second request waits until the first is finished. Then it counts again and sees that the plan is full. Without the lock, both could see a free seat.", "একই Transaction-এর ভেতরে গুনি ও যোগ করি, আর গোনার আগে `SELECT … FOR UPDATE` দিয়ে Workspace-এর সারিতে Lock বসাই। দুজন একসঙ্গে যোগ দিলে প্রথমটির কাজ শেষ না হওয়া পর্যন্ত দ্বিতীয় অনুরোধ অপেক্ষা করে। তারপর গুনে দেখে যে আর জায়গা নেই। Lock না থাকলে দুটিই খালি জায়গা দেখতে পেত।"],
    },
    {
      q: ["Why do you lock the workspace, and not the members that already exist?", "আগে থেকে থাকা সদস্যদের সারিতে নয়, Workspace-এর সারিতে Lock বসান কেন?"],
      a: ["A lock holds only rows that exist. The new member isn't a row yet, so locking the old members doesn't stop anybody from adding another one. But every request for this company has to pass the same row in `workspaces`. That makes it a good place to queue, and other companies aren't slowed down.", "Lock শুধু সেই সারি ধরে রাখতে পারে, যা আছে। নতুন সদস্যের সারি তখনো তৈরিই হয়নি, তাই পুরোনো সদস্যদের সারিতে Lock বসালে নতুন কাউকে যোগ করা আটকায় না। কিন্তু এই প্রতিষ্ঠানের প্রতিটি অনুরোধকে `workspaces`-এর একই সারি পার হতে হয়। তাই লাইনে দাঁড় করানোর জন্য জায়গাটি ভালো, আর অন্য প্রতিষ্ঠানও ধীর হয় না।"],
    },
  ],
  "noisy-neighbors": [
    {
      q: ["Your API already has a rate limit for each IP address. Why add one for each workspace?", "আপনার API-তে প্রতিটি IP ঠিকানার জন্য সীমা আছে। তবু প্রতিটি Workspace-এর জন্য আলাদা সীমা কেন?"],
      a: ["An IP address isn't a customer. Two companies in the same building may share one address, and one company may send from many addresses. If I count by workspace, each customer gets the same share. I keep the limit by IP address for the login, because nobody has a workspace there yet.", "IP ঠিকানা আর ক্রেতা এক জিনিস নয়। একই ভবনের দুটি প্রতিষ্ঠানের ঠিকানা এক হতে পারে, আবার একটি প্রতিষ্ঠান অনেক ঠিকানা থেকে অনুরোধ পাঠাতে পারে। Workspace ধরে গুনলে প্রত্যেক ক্রেতা সমান সুযোগ পান। লগইনের জন্য IP ঠিকানা ধরে সীমা রেখে দিই, কারণ সেখানে তখনো কোনো Workspace নেই।"],
    },
    {
      q: ["What is the weak point of counting in fixed minutes, and what is a token bucket?", "প্রতি মিনিটে আলাদা করে গোনার দুর্বলতা কোথায়? Token Bucket কী?"],
      a: ["With fixed minutes, somebody can send the full limit at the end of one minute and again at the start of the next. For a moment, that's twice as much. A token bucket is smoother: each request takes a token, and new tokens arrive steadily, for example five per second. When the bucket is empty, the request has to wait.", "নির্দিষ্ট মিনিট ধরে গুনলে কেউ এক মিনিটের শেষে পুরো সীমা, আবার পরের মিনিটের শুরুতে পুরো সীমা ব্যবহার করতে পারেন। তখন অল্প সময়ে দ্বিগুণ অনুরোধ আসে। Token Bucket-এ চাপ সমান থাকে: প্রতিটি অনুরোধ একটি Token নেয়, আর নতুন Token আসে নিয়মিত, যেমন সেকেন্ডে পাঁচটি। Bucket ফাঁকা হলে অনুরোধকে অপেক্ষা করতে হয়।"],
    },
  ],
  "audit-log": [
    {
      q: ["What is the difference between an audit log and the normal log of a server?", "Audit Log আর সার্ভারের সাধারণ Log-এর পার্থক্য কী?"],
      a: ["The normal log is for developers. It shows errors and slow requests, and it may be deleted after a few weeks. An audit log is for the customer: who did what, and when. It belongs to one workspace, stands in the database, is saved together with the change, and nobody may edit it.", "সাধারণ Log ডেভেলপারের জন্য। সেখানে ত্রুটি ও ধীর অনুরোধ দেখা যায়, আর কয়েক সপ্তাহ পর তা মুছে ফেলা যায়। Audit Log ক্রেতার জন্য: কে, কী, কখন করেছেন। এটি একটি Workspace-এর অংশ, ডেটাবেসে থাকে, পরিবর্তনের সঙ্গে একসঙ্গে জমা হয়, আর কেউ তা বদলাতে পারেন না।"],
    },
    {
      q: ["How do you prevent somebody from changing the audit log afterwards?", "পরে কেউ যেন Audit Log বদলাতে না পারেন, তা কীভাবে ঠেকাবেন?"],
      a: ["With the rights in PostgreSQL. The role that my program uses gets only `SELECT` and `INSERT` on this table, so an `UPDATE` or `DELETE` fails, even if there is a mistake in my code. The table has to belong to another database user, because an owner can always give the rights back to itself.", "PostgreSQL-এর অনুমতি দিয়ে। আমার প্রোগ্রাম যে Role ব্যবহার করে, এই টেবিলে সে পায় শুধু `SELECT` ও `INSERT`। তাই কোডে ভুল থাকলেও `UPDATE` বা `DELETE` ব্যর্থ হয়। টেবিলের মালিক হতে হবে ডেটাবেসের অন্য একজন ব্যবহারকারী, কারণ মালিক চাইলেই নিজেকে অনুমতি ফিরিয়ে দিতে পারে।"],
    },
  ],
  outbox: [
    {
      q: ["What problem does the transactional outbox solve?", "Transactional Outbox কোন সমস্যার সমাধান করে?"],
      a: ["I want to change the database and tell another program about it, but one transaction can't cover both. If something fails in between, the two no longer agree. So I save the message in a table, in the same transaction as the change. A worker sends it later and tries again until it works.", "আমি ডেটাবেস বদলাতে চাই, আবার অন্য একটি প্রোগ্রামকে তা জানাতেও চাই, কিন্তু একটি Transaction-এ দুটি কাজ রাখা যায় না। মাঝখানে কিছু ব্যর্থ হলে দুই পক্ষের তথ্য আর মেলে না। তাই পরিবর্তনের সঙ্গে একই Transaction-এ বার্তাটি একটি টেবিলে জমা রাখি। পরে একটি Worker সেটি পাঠায় এবং সফল না হওয়া পর্যন্ত চেষ্টা করে।"],
    },
    {
      q: ["What does at-least-once delivery mean for the program that receives the messages?", "At-least-once Delivery হলে বার্তার প্রাপক প্রোগ্রামকে কী খেয়াল রাখতে হয়?"],
      a: ["It has to expect the same message twice, for example when its answer got lost on the way. So each message carries an id. The receiver saves the ids that it has handled, best in the same transaction as its own work. If an id comes again, it answers with success and does nothing.", "একই বার্তা দুবার আসতে পারে, যেমন যখন তার উত্তরটি পথে হারিয়ে যায়। তাই প্রতিটি বার্তার সঙ্গে একটি id থাকে। যে id-গুলোর কাজ হয়ে গেছে, প্রাপক সেগুলো জমা রাখে, সবচেয়ে ভালো হয় নিজের কাজের সঙ্গে একই Transaction-এ রাখলে। একই id আবার এলে সে সফল বলে উত্তর দেয়, কিন্তু কিছু করে না।"],
    },
  ],
  "exporting-a-workspace": [
    {
      q: ["A customer wants all of their data. How do you make sure that nothing from other companies is in the file?", "একজন ক্রেতা তাঁর সব তথ্য চান। ফাইলে যে অন্য প্রতিষ্ঠানের কিছু নেই, তা কীভাবে নিশ্চিত করবেন?"],
      a: ["I use the same walls as everywhere else: each query names the workspace, and row-level security hides the rest. Only the owner may start the export. A test creates two companies with a person who belongs to both, exports one of them, and searches the file for names from the other.", "অন্য সব জায়গার মতো এখানেও একই দেয়াল ব্যবহার করি: প্রতিটি Query-তে Workspace-এর উল্লেখ থাকে, আর বাকি সব আড়াল করে Row-Level Security। কাজটি শুধু মালিক শুরু করতে পারেন। একটি পরীক্ষায় দুটি প্রতিষ্ঠান তৈরি করি, যেখানে একজন মানুষ দুটিরই সদস্য। তারপর একটির তথ্য নামিয়ে ফাইলে অন্যটির নাম খুঁজি।"],
    },
    {
      q: ["The export of a large company takes several minutes. What would you change?", "বড় একটি প্রতিষ্ঠানের তথ্য নামাতে কয়েক মিনিট লাগে। আপনি কী বদলাবেন?"],
      a: ["I wouldn't let one request wait that long. The request only creates a job, and a worker builds the file in the background, part by part. When it's finished, the owner gets an email with a link that ends after a day. The link checks the login again, because the file contains the whole company.", "একটি অনুরোধকে এতক্ষণ অপেক্ষা করাব না। অনুরোধটি শুধু একটি কাজ জমা দেবে, আর আড়ালে একটি Worker অল্প অল্প করে ফাইলটি তৈরি করবে। শেষ হলে মালিক ইমেইলে একটি লিংক পাবেন, যার মেয়াদ এক দিন। লিংক খুললে লগইন আবার যাচাই করা হবে, কারণ ফাইলটিতে পুরো প্রতিষ্ঠানের তথ্য আছে।"],
    },
  ],
};
