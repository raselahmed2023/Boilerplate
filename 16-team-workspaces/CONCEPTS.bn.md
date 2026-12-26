# দলের Workspace: ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

অনেক পণ্যের ক্রেতা কোনো একজন মানুষ নন, একটি প্রতিষ্ঠান। প্রতিটি প্রতিষ্ঠান তার নিজের দল নিয়ে আসে। এখানকার ধারণাগুলো কাজের একটি বোর্ড থেকে নেওয়া, যা কয়েকটি প্রতিষ্ঠান একসঙ্গে ব্যবহার করে। একটি ছাপাখানা ও একটি কুরিয়ার প্রতিষ্ঠান একই প্রোগ্রাম ও একই ডেটাবেস ব্যবহার করে, অথচ কেউ কারও কাজ দেখতে পায় না।

<!-- contents -->
**প্রাথমিক স্তর:** [SaaS, Tenant ও Workspace](#saas-tenant-ও-workspace) · [চাহিদা থেকে টেবিল](#চাহিদা-থেকে-টেবিল) · [তথ্য আলাদা রাখার তিন উপায়](#তথ্য-আলাদা-রাখার-তিন-উপায়) · [সদস্যপদ](#সদস্যপদ) · [Workspace তৈরি করা](#workspace-তৈরি-করা) · [এক Workspace থেকে অন্যটিতে যাওয়া](#এক-workspace-থেকে-অন্যটিতে-যাওয়া)

**মধ্যম স্তর:** [Workspace-এর Guard](#workspace-এর-guard) · [Workspace-এর ভেতরের ভূমিকা](#workspace-এর-ভেতরের-ভূমিকা) · [প্রতিটি Query-তে Workspace-এর নাম](#প্রতিটি-query-তে-workspace-এর-নাম) · [Workspace-সহ Key](#workspace-সহ-key) · [Row-Level Security](#row-level-security) · [আমন্ত্রণ পাঠানো](#আমন্ত্রণ-পাঠানো) · [আমন্ত্রণ গ্রহণ করা](#আমন্ত্রণ-গ্রহণ-করা) · [সদস্য বাদ দেওয়া](#সদস্য-বাদ-দেওয়া) · [মালিকানা হস্তান্তর](#মালিকানা-হস্তান্তর) · [Workspace মুছে ফেলা](#workspace-মুছে-ফেলা) · [অনেক Workspace-এও দ্রুত Query](#অনেক-workspace-এও-দ্রুত-query) · [দেয়ালগুলোর পরীক্ষা](#দেয়ালগুলোর-পরীক্ষা)

**উচ্চতর স্তর:** [প্ল্যানের সীমা](#প্ল্যানের-সীমা) · [প্রতিটি Workspace-এর জন্য ন্যায্য সীমা](#প্রতিটি-workspace-এর-জন্য-ন্যায্য-সীমা) · [কাজের খাতা বা Audit Log](#কাজের-খাতা-বা-audit-log) · [বার্তা না হারানোর উপায়: Transactional Outbox](#বার্তা-না-হারানোর-উপায়-transactional-outbox) · [Workspace-এর তথ্য নামিয়ে দেওয়া](#workspace-এর-তথ্য-নামিয়ে-দেওয়া)
<!-- /contents -->

## SaaS, Tenant ও Workspace
<!-- id: saas-and-tenants; level: beginner -->

**SaaS** (Software as a Service) মানে ক্রেতাকে কোনো প্রোগ্রাম ইনস্টল করতে হয় না। তিনি একটি ওয়েবসাইট খোলেন, আর আপনি সবার জন্য একটিই প্রোগ্রাম চালান।

প্রতিটি ক্রেতা একজন **Tenant** বা ভাড়াটে, ঠিক যেন বহুতল বাড়ির একটি পরিবার। বাড়িটি সবার, কিন্তু প্রতিটি ফ্ল্যাটের দরজা ও চাবি আলাদা। দলের জন্য তৈরি পণ্যে এমন একটি ফ্ল্যাটকে সাধারণত **Workspace** বলা হয়।

যে প্রোগ্রাম একসঙ্গে অনেক Tenant-কে সেবা দেয়, তাকে বলে **Multi-tenant**। প্রতিটি ক্রেতার জন্য আলাদা কপি চালানোর চেয়ে এতে খরচ কম, হালনাগাদ করাও সহজ। বিনিময়ে মাঝখানের দেয়ালগুলো আপনাকেই তুলতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: ডেটাবেসে একটি Workspace

```ts src/db/schema.ts
export const workspaces = pgTable("workspaces", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  createdAt: moment("created_at").notNull().defaultNow(),
});
```

এক সারি মানে একটি প্রতিষ্ঠান। পণ্যের বাকি সবকিছু এমন কোনো একটি সারির সঙ্গে যুক্ত।

<!-- mistake -->
### সাধারণ ভুল: Workspace-এর কথা পরে ভাবা

অনেক পণ্য শুরু হয় "একজন ব্যবহারকারী, একটি তালিকা" দিয়ে। প্রথম দলটি যখন আসে, তখন সব টেবিল, Query ও ঠিকানা বদলাতে হয়। কোনো দিন দলের জন্য পণ্যটি চালু করার সম্ভাবনা থাকলে শুরু থেকেই প্রত্যেক নতুন মানুষের জন্য একটি Workspace তৈরি করুন।

## চাহিদা থেকে টেবিল
<!-- id: from-requirements-to-tables; level: beginner -->

কোড লেখার আগে পণ্যটি কী কী করবে, তা সহজ বাক্যে লিখে ফেলুন। তারপর দুটি জিনিস খুঁজুন:

- **বিশেষ্যগুলো** টেবিল হয়ে যায়: প্রতিষ্ঠান, মানুষ, প্রকল্প, কাজ, আমন্ত্রণ।
- **"এর অংশ" বা "এর অধীনে"** ধরনের কথাগুলো Key হয়ে যায়: একটি কাজ একটি প্রকল্পের অংশ।

| চাহিদা | টেবিলের জন্য এর অর্থ |
|---|---|
| একজন মানুষ কয়েকটি প্রতিষ্ঠানে কাজ করতে পারেন | মানুষ ও প্রতিষ্ঠানকে যুক্ত করে আলাদা একটি টেবিল |
| প্রতিটি প্রতিষ্ঠানের মালিক ঠিক একজন | ভূমিকা লেখা থাকে সদস্যপদের পাশে, সঙ্গে "একজন মালিক" হওয়ার নিয়ম |
| মানুষ আসেন আমন্ত্রণ পেয়ে | আমন্ত্রণ এমন একটি সারি, যা অপেক্ষা করে এবং যার মেয়াদ শেষ হতে পারে |
| কেউ চলে গেলেও কাজ থেকে যায় | কোনো মানুষ ছাড়াও একটি কাজ থাকতে পারে |

কিছু তৈরি করার আগে ফলাফলটি [ER Diagram](../14-postgresql/CONCEPTS.bn.md#er-diagram) হিসেবে এঁকে ফেলুন। এই প্রকল্পের ছবিটি [README](README.bn.md#টেবিলগুলো) ফাইলে আছে।

<!-- example -->
### বাস্তব উদাহরণ: যে চাহিদা একটি কলাম হয়েছে

```ts src/db/schema.ts
    title: text().notNull(),
    status: text({ enum: ["open", "done"] }).notNull().default("open"),
    assigneeId: uuid("assignee_id"),
```

`title` ও `status`-এ `notNull()` আছে, কিন্তু `assigneeId`-তে নেই। এই একটি শব্দ না থাকার অর্থ হলো, একটি কাজ কারও জন্য অপেক্ষা করতে পারে।

<!-- mistake -->
### সাধারণ ভুল: শুধু ভালো দিনগুলোর কথা ভাবা

মালিক চলে গেলে কী হবে, কাগজে লেখার সময় এর উত্তর দেওয়া সহজ। কিন্তু ক্রেতা যখন ফোন করে বলেন যে Workspace-টি আর কেউ খুলতে পারছেন না, তখন উত্তর দেওয়া কঠিন।

## তথ্য আলাদা রাখার তিন উপায়
<!-- id: isolation-models; level: beginner -->

অনেক প্রতিষ্ঠানের তথ্য কীভাবে আলাদা রাখবেন? এর তিনটি প্রচলিত উপায় আছে:

| উপায় | কতটা আলাদা | আপনার কাজ | যাদের জন্য ভালো |
|---|---|---|---|
| **প্রত্যেকের জন্য আলাদা ডেটাবেস** | সবচেয়ে বেশি | প্রতিটি হালনাগাদ সব ডেটাবেসে চালাতে হয় | অল্প কয়েকটি বড় ক্রেতা, যেমন ব্যাংক |
| **প্রত্যেকের জন্য আলাদা Schema** | অনেকটা | একই টেবিলের অনেকগুলো কপি | কয়েক ডজন ক্রেতা |
| `workspace_id`-সহ **সবার একই টেবিল** | আপনার কোড যতটা ভালো, ততটাই | টেবিল একবারই তৈরি করতে হয় | অনেক ছোট ও মাঝারি ক্রেতা |

বেশির ভাগ নতুন পণ্যের মতো এই প্রকল্পেও সবার জন্য একই টেবিল। দেয়ালগুলো যেহেতু আপনার কোডের ওপর নির্ভর করে, তাই এখানে তিনটি দেয়াল তোলা হয়েছে: [প্রতিটি Query-তে Workspace-এর নাম](#প্রতিটি-query-তে-workspace-এর-নাম), [Workspace-সহ Key](#workspace-সহ-key) এবং [Row-Level Security](#row-level-security)।

<!-- example -->
### বাস্তব উদাহরণ: যে কলাম সবকিছু আলাদা রাখে

```ts src/db/schema.ts
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    name: text().notNull(),
  },
```

প্রকল্প ও কাজ, দুই টেবিলেই এই কলামটি আছে এবং তা কখনো ফাঁকা থাকতে পারে না।

<!-- mistake -->
### সাধারণ ভুল: খুঁজে বের করা যায় বলে কলামটি বাদ দেওয়া

একটি কাজ একটি প্রকল্পের অংশ, আর প্রকল্পটি তার Workspace চেনে। তাহলে দুবার লেখার দরকার কী? কারণ না লিখলে কাজের প্রতিটি Query-তে শুধু নিরাপত্তার জন্যই একটি Join লাগবে, আর একদিন কেউ না কেউ সেটি লিখতে ভুলে যাবেন।

## সদস্যপদ
<!-- id: membership; level: beginner -->

একজন মানুষ অনেকগুলো Workspace-এ থাকতে পারেন, আবার একটি Workspace-এ অনেক মানুষ থাকেন। এটি একটি **Many-to-Many** সম্পর্ক, তাই এর জন্য আলাদা একটি টেবিল লাগে: `members`।

ভূমিকাটিও এই টেবিলেই থাকে। সাদিয়া একটি কুরিয়ার প্রতিষ্ঠানের মালিক, আবার ছাপাখানার কাজেও সাহায্য করেন। মানুষ একজন, কিন্তু ভূমিকা দুটি।

<!-- example -->
### বাস্তব উদাহরণ: মাঝখানের টেবিল

```ts src/db/schema.ts
    role: text({ enum: ["owner", "admin", "member"] }).notNull(),
    joinedAt: moment("joined_at").notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.workspaceId, table.userId] }),
```

Workspace ও মানুষ, এই দুটি মিলে Primary Key। তাই একই Workspace-এ কেউ দুবার থাকতে পারেন না।

<!-- mistake -->
### সাধারণ ভুল: ব্যবহারকারীর টেবিলে ভূমিকা রাখা

`users` টেবিলে `role` কলাম থাকলে এক প্রতিষ্ঠানের অ্যাডমিন সব প্রতিষ্ঠানেরই অ্যাডমিন হয়ে যান। পুরো পণ্যের দেখাশোনা যাঁরা করেন, যেমন আপনার নিজের সহায়তা দল, তাঁদের ভূমিকা Workspace-এর ভেতরের ভূমিকা থেকে আলাদা রাখুন।

## Workspace তৈরি করা
<!-- id: creating-a-workspace; level: beginner -->

একটি Workspace তৈরি করলে দুটি টেবিল বদলায়। `workspaces`-এ প্রতিষ্ঠানটি যোগ হয়, আর `members`-এ যোগ হন তার প্রথম মানুষ, অর্থাৎ মালিক। মাঝপথে প্রোগ্রাম থেমে গেলে এমন একটি Workspace থেকে যাবে, যা কেউ খুলতে পারবেন না।

তাই দুটি ধাপ একই [Transaction](../14-postgresql/CONCEPTS.bn.md#transaction-ও-lock)-এ রাখতে হয়। তাহলে হয় দুটিই হবে, নয়তো একটিও হবে না।

<!-- example -->
### বাস্তব উদাহরণ: একটি প্রতিষ্ঠান ও তার মালিক

```ts src/features/workspaces/workspaces.service.ts
  return db.transaction(async (tx) => {
    const [workspace] = await tx.insert(workspaces).values({ name }).returning();
    await tx.insert(members).values({ workspaceId: workspace!.id, userId, role: "owner" });
    return { ...workspace!, role: "owner" };
  });
```

দুটি ধাপেই `db` নয়, `tx` ব্যবহার করা হয়েছে। না হলে ধাপগুলো Transaction-এর অংশ হতো না।

<!-- mistake -->
### সাধারণ ভুল: মালিক কে হবেন, তা অনুরোধ থেকে নেওয়া

যিনি লগইন করেছেন, তিনিই মালিক। অনুরোধে `ownerId` পাঠানোর সুযোগ থাকলে যে কেউ অন্যের নামে Workspace তৈরি করতে পারতেন।

## এক Workspace থেকে অন্যটিতে যাওয়া
<!-- id: switching-workspaces; level: beginner -->

যাঁর দুটি প্রতিষ্ঠান আছে, তিনি কোনটির কথা বলছেন তা জানাতে হয়। এই API তা পড়ে নেয় ঠিকানা থেকে: `/workspaces/f982…/tasks`। অন্য Workspace-এ যেতে হলে ওয়েবসাইট শুধু অন্য একটি `id` ব্যবহার করে। সার্ভারকে কিছুই মনে রাখতে হয় না।

মেনু তৈরির তালিকাটি ওয়েবসাইট পায় `GET /workspaces` থেকে। প্রতিটি Workspace-এ মানুষটির ভূমিকা কী, তা-ও সেখানে থাকে।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি ঠিকানায় id থাকে

```ts src/features/workspaces/workspaces.routes.ts
  // Everything below is inside one workspace. Nobody gets past this line without belonging to it.
  const inside = Router({ mergeParams: true });
  router.use("/:workspaceId", enterWorkspace(db), inside);
```

`mergeParams` থাকায় ভেতরের Route-গুলোও বাইরের ঠিকানার `workspaceId` পড়তে পারে।

<!-- mistake -->
### সাধারণ ভুল: "এখনকার Workspace" সার্ভারে মনে রাখা

কেউ এক Tab-এ ছাপাখানা আর অন্য Tab-এ কুরিয়ার প্রতিষ্ঠানটি খুলেছেন। সার্ভার যদি শুধু শেষেরটি মনে রাখে, তাহলে একটি কাজ ভুল প্রতিষ্ঠানে চলে যেতে পারে। ঠিকানা প্রতিটি Tab-এর নিজের, তাই তা সব সময় ঠিক থাকে।

## Workspace-এর Guard
<!-- id: workspace-guard; level: intermediate -->

লগইন থেকে জানা যায় আপনি কে। আপনি এখানকার সদস্য কি না, তা জানা যায় না। Workspace-এর ভেতরের প্রতিটি ঠিকানায় এই দ্বিতীয় প্রশ্নটি করে **Guard**। এটি `members` টেবিলে একটি সারি খোঁজে এবং একই সঙ্গে আপনার ভূমিকাও জেনে নেয়।

প্রতিটি অনুরোধেই এটি নতুন করে দেখে। তাই কাউকে বাদ দিলে তাঁর ঠিক পরের ক্লিকটিই আর কাজ করে না।

<!-- example -->
### বাস্তব উদাহরণ: বাইরের মানুষ কিছুই দেখেন না

```ts src/features/workspaces/guard.ts
    // "Not found" and not "forbidden": strangers shouldn't learn that this workspace exists.
    if (!membership) throw notFound("This workspace");
    res.locals["membership"] = membership;
    next();
```

সত্যিকারের একটি Workspace আর বানিয়ে লেখা একটি `id`, দুটির বেলাতেই হুবহু একই উত্তর আসে। একটি পরীক্ষা এই দুটি উত্তর মিলিয়ে দেখে।

<!-- mistake -->
### সাধারণ ভুল: Token-এর ভেতরে ভূমিকা লিখে রাখা

লগইনের Token-এ কারও ভূমিকা "অ্যাডমিন" লেখা থাকলে তাঁকে বাদ দেওয়ার পরও সেটি তা-ই বলবে। হয় এখানকার মতো প্রতিবার ডেটাবেসে দেখুন, নয়তো এমন Token ব্যবহার করুন যার মেয়াদ কয়েক মিনিটেই শেষ হয়।

## Workspace-এর ভেতরের ভূমিকা
<!-- id: workspace-roles; level: intermediate -->

"ইনি কি অ্যাডমিন?", এই প্রশ্ন নানা জায়গায় না করে জিজ্ঞেস করুন, "এই ভূমিকায় কি কাজটি করা যায়?" আর উত্তরগুলো রাখুন **একটিমাত্র তালিকায়**। নিয়ম বদলালে তখন একটি লাইন বদলালেই চলে।

<!-- example -->
### বাস্তব উদাহরণ: অনুমতির তালিকা

```ts src/features/workspaces/permissions.ts
const ALLOWED = {
  "workspace:delete": ["owner"],
  "workspace:transfer": ["owner"],
  "workspace:rename": ["owner", "admin"],
  "members:manage": ["owner", "admin"],
  "projects:edit": ["owner", "admin"],
  "tasks:edit": ["owner", "admin", "member"],
} satisfies Record<string, Role[]>;
```

এরপর একটি Route শুধু জানায় তার কী দরকার: `requirePermission("projects:edit")`। TypeScript সব নাম চেনে, তাই বানান ভুল হলে সঙ্গে সঙ্গে ধরা পড়ে।

<!-- mistake -->
### সাধারণ ভুল: পরিবর্তনটি কাকে নিয়ে, তা ভুলে যাওয়া

"অ্যাডমিন সদস্যদের দেখাশোনা করতে পারেন", এটুকু বলা যথেষ্ট নয়। অ্যাডমিন কি মালিককে বাদ দিতে পারেন? এখানে আরও একটি নিয়ম কাজে লাগে: আপনি কেবল **নিজের চেয়ে নিচের** ভূমিকার মানুষকে আমন্ত্রণ জানাতে, বদলাতে ও বাদ দিতে পারেন।

## প্রতিটি Query-তে Workspace-এর নাম
<!-- id: scoping-rule; level: intermediate -->

প্রথম দেয়ালটি একটি সহজ নিয়ম: **প্রতিটি Query-তে Workspace-এর উল্লেখ থাকবে**। শুধু তালিকা দেখানোর সময় নয়, "৭ নম্বর কাজটি খোঁজো", "৭ নম্বর কাজটি বদলাও" বা "৭ নম্বর কাজটি মোছো" বলার সময়ও। কারণ ৭ নম্বর কাজটি অন্য কারও হতে পারে।

মানুষ নিয়ম ভুলে যান, তাই TypeScript-এর সাহায্য নিন। Repository-র প্রতিটি Function একটি `Scope` চায়, যার মধ্যে ডেটাবেস ও Workspace একসঙ্গে থাকে। কোন Workspace-এর কথা হচ্ছে তা না বলে কেউ Function-গুলো ব্যবহারই করতে পারেন না।

<!-- example -->
### বাস্তব উদাহরণ: একটি কাজ বদলানো

```ts src/features/tasks/tasks.repository.ts
export async function change({ tx, workspaceId }: Scope, id: number, changes: TaskChanges): Promise<Task | undefined> {
  const [task] = await tx
    .update(tasks)
    .set(changes)
    .where(and(eq(tasks.workspaceId, workspaceId), eq(tasks.id, id)))
    .returning();
  return task;
}
```

অন্য প্রতিষ্ঠানের কোনো কাজের `id` দিলে এটি কিছুই খুঁজে পায় না, আর উত্তর আসে `404`।

<!-- mistake -->
### সাধারণ ভুল: id অনুমান করা কঠিন, এই ভরসায় থাকা

এলোমেলো একটি UUID অনুমান করা কঠিন, কিন্তু সেটি গোপন কিছু নয়। ঠিকানায়, পর্দার ছবিতে ও ইমেইলে তা দেখা যায়। এই প্রকল্পে কাজগুলোর জন্য ইচ্ছা করেই ছোট সংখ্যা ব্যবহার করা হয়েছে, যাতে কোথাও যাচাই বাদ পড়লে পরীক্ষায় ধরা পড়ে।

## Workspace-সহ Key
<!-- id: workspace-keys; level: intermediate -->

আপনি যা পড়েন, প্রথম দেয়ালটি তা সুরক্ষিত রাখে। কিন্তু কেউ যদি নিজের Workspace-এ একটি কাজ তৈরি করে তার সঙ্গে অন্য প্রতিষ্ঠানের প্রকল্প জুড়ে দেন? সাধারণ Foreign Key শুধু দেখে প্রকল্পটি কোথাও আছে কি না।

দ্বিতীয় দেয়ালটি হলো **Composite Foreign Key**। এতে Workspace ও প্রকল্প, দুটি একসঙ্গে মিলতে হয়। ফলে দুই প্রতিষ্ঠানের তথ্য মিশে গেলে ডেটাবেস তা গ্রহণ করে না।

<!-- example -->
### বাস্তব উদাহরণ: একটি কাজ ও তার প্রকল্প

```ts src/db/schema.ts
    // A task can only belong to a project of the same workspace,
    foreignKey({
      name: "tasks_project",
      columns: [table.workspaceId, table.projectId],
      foreignColumns: [projects.workspaceId, projects.id],
    }).onDelete("cascade"),
```

একই কৌশলে নিশ্চিত করা হয়েছে যে, শুধু সেই Workspace-এর সদস্যরাই সেখানকার কাজ পেতে পারেন।

<!-- mistake -->
### সাধারণ ভুল: পুরো পণ্যের জন্য `unique`

শুধু প্রকল্পের নামের ওপর `unique` দিলে সব প্রতিষ্ঠান মিলে মাত্র একটির "Website" নামে প্রকল্প থাকতে পারবে। তাই এখানেও Workspace যোগ করুন: `unique("projects_name").on(table.workspaceId, table.name)`।

## Row-Level Security
<!-- id: row-level-security; level: intermediate -->

তৃতীয় দেয়ালটি আছে PostgreSQL-এর ভেতরেই। **Row-Level Security** (RLS) দিয়ে একটি টেবিলকে বলে দেওয়া যায় কোন সারিগুলো দেখা যাবে। তখন কোনো Query-তে `WHERE` লিখতে ভুলে গেলেও অন্য প্রতিষ্ঠানের সারি দেখা যায় না।

প্রতিটি কাজের আগে দুটি জিনিস করতে হয়। প্রোগ্রাম জানায় এখন কোন Workspace-এর কাজ চলছে, তারপর এমন একটি ভূমিকায় চলে যায় যাকে এই নিয়ম মানতে হয়। টেবিলের মালিক বা Superuser-কে নিয়মটি মানতে হয় না।

<!-- example -->
### বাস্তব উদাহরণ: একটি Workspace-এ ঢোকা

```ts src/db/client.ts
  return db.transaction(async (tx) => {
    // PostgreSQL now hides the rows of every other workspace. See drizzle/0001_row-level-security.sql.
    // Both settings end with the transaction, so the next request can't inherit them.
    await tx.execute(sql`SELECT set_config('app.workspace_id', ${workspaceId}, true)`);
    await tx.execute(sql`SET LOCAL ROLE workspace_data`);
    return work({ tx, workspaceId });
  });
```

নিয়মটি নিজে খুবই ছোট:

```sql drizzle/0001_row-level-security.sql
CREATE POLICY one_workspace ON tasks TO workspace_data
  USING (workspace_id = current_setting('app.workspace_id')::uuid);
```

<!-- mistake -->
### সাধারণ ভুল: অনুরোধ শেষ হওয়ার পরও সেটিং থেকে যাওয়া

ডেটাবেসের সংযোগগুলো Pool থেকে আসে এবং বারবার ব্যবহার হয়। `set_config`-এ `true` এবং পরের লাইনে `LOCAL` না লিখলে একই সংযোগের পরের ব্যবহারকারী ভুল প্রতিষ্ঠানে ঢুকে পড়তেন।

## আমন্ত্রণ পাঠানো
<!-- id: inviting-people; level: intermediate -->

আমন্ত্রণ হলো অপেক্ষায় থাকা একটি সারি। কোন ঠিকানার জন্য, কোন ভূমিকায় এবং কত দিন পর্যন্ত, তা সেখানে লেখা থাকে। মানুষটি একটি লিংক পান, যার মধ্যে লম্বা ও এলোমেলো একটি **Token** থাকে। [ভুলে যাওয়া পাসওয়ার্ডের](../15-express-auth-api/CONCEPTS.bn.md#ভুলে-যাওয়া-পাসওয়ার্ড) মতোই ডেটাবেসে রাখা হয় শুধু তার Hash।

একটি আমন্ত্রণ চারভাবে শেষ হতে পারে: কেউ তা গ্রহণ করেন, কেউ তা ফিরিয়ে নেন, নতুন একটি এসে তার জায়গা নেয়, অথবা সাত দিন পার হয়ে যায়।

<!-- example -->
### বাস্তব উদাহরণ: আবার আমন্ত্রণ জানানো

```ts src/features/invitations/invitations.service.ts
  // A second invitation replaces the first, so only the newest link works.
  const [invitation] = await db
    .insert(invitations)
    .values({ ...values, workspaceId: me.workspaceId, email })
    .onConflictDoUpdate({ target: [invitations.workspaceId, invitations.email], set: values })
    .returning(PUBLIC);
```

একটি Workspace-এ প্রতিটি ঠিকানার জন্য একটিই আমন্ত্রণ রাখা যায়, তাই এই কোড কাজ করে।

<!-- mistake -->
### সাধারণ ভুল: আমন্ত্রণকারীকে বেশি কিছু জানিয়ে দেওয়া

"এই মানুষটির এখনো কোনো অ্যাকাউন্ট নেই", কথাটি উপকারী মনে হতে পারে। কিন্তু তাহলে যে কেউ একটি Workspace খুলে পরীক্ষা করতে পারবেন কোন কোন ঠিকানা আপনার পণ্য ব্যবহার করে। এখানে Workspace-এর বাইরের সব ঠিকানার জন্য একই উত্তর আসে।

## আমন্ত্রণ গ্রহণ করা
<!-- id: accepting-an-invitation; level: intermediate -->

মানুষটি এখনো Workspace-এর সদস্য নন, তাই Guard এই ঠিকানাটি পাহারা দিতে পারে না। সে জন্য এখানে আলাদা করে যাচাই করতে হয়:

1. মানুষটি লগইন করেছেন।
2. Token-টি ঠিক আছে এবং সাত দিন পার হয়নি।
3. আমন্ত্রণটি **এই মানুষের ঠিকানাতেই** পাঠানো হয়েছিল।

কেউ ইমেইলটি অন্যকে পাঠিয়ে দিলে তৃতীয় যাচাইটি কাজে আসে। এটি না থাকলে লিংক হাতে পেলেই যে কেউ ঢুকে পড়তে পারতেন।

<!-- example -->
### বাস্তব উদাহরণ: খোঁজা ও ব্যবহার করা একই ধাপে

```ts src/features/invitations/invitations.service.ts
      .delete(invitations)
      .where(
        and(
          eq(invitations.tokenHash, hashSecret(token)),
          eq(invitations.email, user.email),
          gt(invitations.expiresAt, sql`now()`),
        ),
      )
      .returning();
```

নতুন সদস্যকে একই Transaction-এ যোগ করা হয়। তাই এমন কখনো হয় না যে আমন্ত্রণটি শেষ হয়ে গেল, অথচ কেউ যোগ দিলেন না।

<!-- mistake -->
### সাধারণ ভুল: লিংকের ভেতরে ভূমিকা লেখা

লিংকে `?role=member` লেখা থাকলে কেউ না কেউ সেটি বদলে `admin` করে দেবেন। লিংকে থাকবে শুধু Token। বাকি সবকিছু লেখা আছে ডেটাবেসে।

## সদস্য বাদ দেওয়া
<!-- id: removing-a-member; level: intermediate -->

কাউকে বাদ দেওয়া মানে শুধু একটি `DELETE`, এমনটাই মনে হয়। কিন্তু মানুষটির সঙ্গে আর কী কী জড়িয়ে আছে, দেখুন:

- **কাজ:** এগুলো প্রতিষ্ঠানের, তাই থেকে যায় এবং অন্য কারও জন্য অপেক্ষা করে।
- **অপেক্ষায় থাকা আমন্ত্রণ:** এগুলো শেষ হয়ে যায়। না হলে কেউ নিজের আরেকটি ঠিকানাকে আমন্ত্রণ জানিয়ে রেখে বাদ পড়ার পরও ফিরে আসতে পারতেন।
- **অন্য প্রতিষ্ঠানের কাজ:** যেমন ছিল, তেমনই থাকে।

নিজে থেকে চলে যাওয়াও একই ব্যাপার, শুধু মানুষটি নিজেই নিজেকে বাদ দেন।

<!-- example -->
### বাস্তব উদাহরণ: কাজগুলো রেখে দেওয়া

```ts src/features/members/members.service.ts
    // The work belongs to the company, so the tasks stay and wait for somebody else.
    await tx
      .update(tasks)
      .set({ assigneeId: null })
      .where(and(eq(tasks.workspaceId, me.workspaceId), eq(tasks.assigneeId, userId)));
    await tx.delete(members).where(oneMember(me.workspaceId, userId));
```

আমন্ত্রণের জন্য এখানে কোনো কোড লাগে না। তার Foreign Key-তেই `onDelete("cascade")` লেখা আছে।

<!-- mistake -->
### সাধারণ ভুল: ব্যবহারকারীকেই মুছে ফেলা

মানুষটির অ্যাকাউন্ট থেকে যায়, তিনি হয়তো অন্য কোথাও কাজ করেন। তাই `members` টেবিলের সারিটি মুছুন, `users` টেবিলেরটি কখনো নয়।

## মালিকানা হস্তান্তর
<!-- id: handing-over-ownership; level: intermediate -->

একটি Workspace-এর মালিক সব সময় ঠিক একজন। এ থেকে দুটি নিয়ম আসে:

- মালিক চলে যেতে পারেন না, তাঁকে বাদও দেওয়া যায় না। আগে মালিকানা হস্তান্তর করতে হয়।
- হস্তান্তর একটিই ধাপ: পুরোনো মালিক অ্যাডমিন হয়ে যান, আর নতুন মালিক দায়িত্ব নেন।

<!-- example -->
### বাস্তব উদাহরণ: দুটি পরিবর্তন, নয়তো একটিও নয়

```ts src/features/workspaces/workspaces.service.ts
    // The old owner steps down first, because the database allows only one owner.
    const [previous] = await setRole(tx, userId, "owner", "admin");
    if (!previous) throw forbidden("You don't own this workspace any more.");
    // An error here undoes the first step too, so the workspace always has an owner.
    const [next] = await setRole(tx, nextOwnerId, undefined, "owner");
    if (!next) throw notFound("This member");
```

নতুন মালিক যদি এক মুহূর্ত আগেই চলে গিয়ে থাকেন, তাহলে শেষ লাইনটি ত্রুটি জানায় এবং পুরোনো মালিকই মালিক থাকেন।

<!-- mistake -->
### সাধারণ ভুল: "মাত্র একজন" নিয়মটি শুধু কোডের ভরসায় রাখা

একই মুহূর্তে দুবার ক্লিক করলে দুজন মালিক হয়ে যেতে পারেন। কোডে যা-ই থাকুক, একটি Index তা ঠেকিয়ে দেয়। `uniqueIndex("members_one_owner")` শুধু সেই সারিগুলো গোনে, যেখানে `role = 'owner'`।

## Workspace মুছে ফেলা
<!-- id: deleting-a-workspace; level: intermediate -->

একটি অনুরোধেই একটি প্রতিষ্ঠানের সব কাজ মুছে যেতে পারে। তাই এখানে তিনটি সুরক্ষা আছে। কাজটি শুধু মালিক করতে পারেন, তাঁকে Workspace-এর নাম লিখতে হয়, আর সবকিছু হয় একটি Transaction-এর ভেতরে।

`onDelete: "cascade"` থাকায় Workspace-এর সঙ্গে যুক্ত সবকিছু ডেটাবেস নিজেই মুছে দেয়। প্রতিটি টেবিলের কথা আপনাকে মনে রাখতে হয় না।

<!-- example -->
### বাস্তব উদাহরণ: সঠিক ক্রম

```ts src/features/workspaces/workspaces.service.ts
  await db.transaction(async (tx) => {
    // Projects and their tasks go first. Otherwise the tasks would still hold on to the members.
    await tx.delete(projects).where(eq(projects.workspaceId, workspaceId));
    await tx.delete(workspaces).where(eq(workspaces.id, workspaceId));
  });
```

প্রথম লাইনটি না থাকলে PostgreSQL থেমে যায়। কারণ সে এমন একজন সদস্যকে মুছতে যায়, যাঁর নামে তখনো কাজ আছে।

<!-- mistake -->
### সাধারণ ভুল: ফেরার পথ না রাখা

মানুষ মত বদলান। তাই অনেক পণ্য শুরুতে Workspace-টিকে শুধু "মুছে ফেলা" বলে চিহ্নিত করে, আর সত্যি সত্যি মোছে ৩০ দিন পর। এমন সুযোগ দিলে পরে মুছে ফেলার প্রোগ্রামটিও লিখতে ভুলবেন না।

## অনেক Workspace-এও দ্রুত Query
<!-- id: many-workspaces; level: intermediate -->

সবার টেবিল একটিই হলে সব প্রতিষ্ঠানের কাজ এক জায়গায় জমা হয়। এক হাজার প্রতিষ্ঠানের প্রতিটির এক হাজার কাজ থাকলে একটি প্রতিষ্ঠানের Query-র জন্য দশ লাখ সারি পড়া চলবে না।

[Index](../14-postgresql/CONCEPTS.bn.md#index-ও-explain) তখনই কাজে আসে, যখন তা **Workspace দিয়ে শুরু হয়**। এটি এমন একটি ফোনবইয়ের মতো, যা আগে শহর অনুযায়ী এবং তারপর নাম অনুযায়ী সাজানো।

<!-- example -->
### বাস্তব উদাহরণ: বোর্ডের জন্য Index

```ts src/db/schema.ts
    index("tasks_board_idx").on(table.workspaceId, table.projectId, table.status),
    index("tasks_assignee_idx").on(table.workspaceId, table.assigneeId),
```

প্রথমটি "এই প্রকল্পের বাকি কাজগুলো" খুঁজতে সাহায্য করে, দ্বিতীয়টি "এই মানুষের কাজগুলো"।

<!-- mistake -->
### সাধারণ ভুল: একজন ক্রেতার জন্য বাকি সবার ধীর হয়ে যাওয়া

সবাই একই ডেটাবেস ব্যবহার করেন। একটি প্রতিষ্ঠান বিশাল কোনো তালিকা নামাতে শুরু করলে অন্যদের অপেক্ষা করতে হয়। একে বলে **Noisy Neighbor** সমস্যা। তাই একটি অনুরোধে কতটুকু তথ্য আনা যাবে এবং একটি Workspace কতগুলো অনুরোধ পাঠাতে পারবে, তার সীমা ঠিক করে দিন।

## দেয়ালগুলোর পরীক্ষা
<!-- id: testing-the-walls; level: intermediate -->

সবাই মিলে ব্যবহার করে এমন পণ্যে সবচেয়ে জরুরি পরীক্ষাটি হলো: এক প্রতিষ্ঠান অন্যটির ওপর সব রকম চেষ্টা চালাবে, আর কোনোটিই সফল হবে না।

Workspace-এর ভেতরে যত রকম অনুরোধ সম্ভব, পরীক্ষাগুলোতে তার একটি তালিকা আছে। একটি পরীক্ষা বাইরের মানুষ হিসেবে সবগুলো পাঠায়। আরেকটি পাঠায় নিজের Workspace থেকেই, তবে অন্য প্রতিষ্ঠানের `id` দিয়ে।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি দরজায় চেষ্টা করা

```ts tests/isolation.test.ts
  for (const [i, [request, body]] of requests(prints.path, prints).entries()) {
    const real = await send(courier.owner, request, body);
    const invented = await send(courier.owner, ...(requests(nowhere, prints)[i] as [string, unknown?]));
    assert.equal(real.status, 404, request);
    assert.deepEqual(real.body, invented.body, request);
  }
```

প্রতিটি দেয়ালের জন্য আলাদা পরীক্ষাও আছে। না হলে একটি দেয়াল ভাঙলেও অন্য দুটির আড়ালে তা চোখে পড়ত না।

<!-- mistake -->
### সাধারণ ভুল: মাত্র একটি প্রতিষ্ঠান দিয়ে পরীক্ষা করা

ডেটাবেসে একটিমাত্র Workspace থাকলে `WHERE` ছাড়া Query-ও সঠিক উত্তর দেয়। তাই সব সময় দুটি তৈরি করুন, যাদের জিনিসপত্রের নাম একই কিন্তু মালিক আলাদা।

## প্ল্যানের সীমা
<!-- id: plan-limits; level: advanced -->

অনেক পণ্যে বিনা মূল্যের একটি **প্ল্যান** থাকে, যার কিছু সীমা আছে। যেমন, প্রতিটি Workspace-এ তিনজন মানুষ। যাচাইটি সহজ মনে হয়: সদস্য গুনে দেখুন, জায়গা থাকলে নতুন মানুষটিকে যোগ করুন।

কিন্তু দুজন মানুষ একই মুহূর্তে আমন্ত্রণ গ্রহণ করতে পারেন। দুটি অনুরোধই গুনে দুজন সদস্য পায়, দুটিই একটি খালি জায়গা দেখে, আর শেষে মানুষ হয়ে যান চারজন। এটি একটি [Race Condition](../15-express-auth-api/CONCEPTS.bn.md#একই-মুহূর্তে-দুটি-অনুরোধ)। Unique Index এটি ঠেকাতে পারে না, কারণ সে তিন পর্যন্ত গুনতে জানে না।

তাই অনুরোধগুলোকে লাইনে দাঁড় করাতে হয়। প্রথমটি `FOR UPDATE` দিয়ে Workspace-এর সারিতে **Lock** বসায়। প্রথমটির কাজ শেষ না হওয়া পর্যন্ত দ্বিতীয়টি সেখানেই অপেক্ষা করে, গোনে তার পরে। অন্য প্রতিষ্ঠানকে অপেক্ষা করতে হয় না, কারণ প্রতিটি Workspace-এর সারি আলাদা।

<!-- example -->
### বাস্তব উদাহরণ: একটি জায়গা নেওয়া

```ts advanced/plan-limits.ts
// Call it in the same transaction that adds the person.
export async function claimSeat(tx: Database, workspaceId: string, seats = FREE_SEATS): Promise<void> {
  // Locks the workspace: a second request waits here until this transaction ends.
  const [workspace] = await tx.select().from(workspaces).where(eq(workspaces.id, workspaceId)).for("update");
  if (!workspace) throw notFound("This workspace");

  const taken = await tx.$count(members, eq(members.workspaceId, workspaceId));
  if (taken >= seats) throw conflict("plan_full", `This plan has room for ${seats} people.`);
}
```

প্ল্যানে জায়গা না থাকলে ত্রুটিটি Transaction শেষ করে দেয় এবং কিছুই জমা হয় না। তাই প্রতিষ্ঠানটি বড় প্ল্যান নেওয়ার পর একই আমন্ত্রণ আবার কাজ করে।

<!-- mistake -->
### সাধারণ ভুল: শুধু আমন্ত্রণ পাঠানোর সময় যাচাই করা

ধরুন জায়গা আছে একটি, আর আমন্ত্রণ অপেক্ষায় আছে তিনটি। শুধু আমন্ত্রণ পাঠানোর সময় যাচাই করলে তিনজনই ঢুকে পড়বেন। সংখ্যাটি যেখানে সত্যিই বদলায়, অর্থাৎ মানুষটি যখন যোগ দেন, সীমা যাচাই করুন সেখানেই। আমন্ত্রণের সময়ের যাচাই শুধু আগেভাগে জানিয়ে দেওয়ার জন্য।

## প্রতিটি Workspace-এর জন্য ন্যায্য সীমা
<!-- id: noisy-neighbors; level: advanced -->

সব প্রতিষ্ঠান একই সার্ভার ব্যবহার করে। একটি কুরিয়ার প্রতিষ্ঠান প্রোগ্রাম দিয়ে হাজার হাজার অনুরোধ পাঠালে ছাপাখানাকে অপেক্ষা করতে হয়। এটিই Noisy Neighbor সমস্যা।

[প্রতিটি IP ঠিকানার জন্য সীমা](../15-express-auth-api/CONCEPTS.bn.md#অনুরোধের-সীমা-ও-নিরাপত্তার-header) লগইনকে রক্ষা করে, কিন্তু এই সমস্যার সমাধান করে না:

| পরিস্থিতি | IP ঠিকানা ধরে সীমা | Workspace ধরে সীমা |
|---|---|---|
| দুটি প্রতিষ্ঠান একই ইন্টারনেট সংযোগ ব্যবহার করে | একে অপরের সীমা শেষ করে ফেলে | প্রত্যেকের সীমা আলাদা |
| একটি প্রতিষ্ঠান দশটি কম্পিউটার থেকে অনুরোধ পাঠায় | দশ গুণ সুযোগ পায় | একটিই সীমা পায় |

তাই প্রতিটি Workspace-এর অনুরোধও আলাদা করে গুনুন। সীমা পেরোলে উত্তর যায় `429`, আর কত সেকেন্ড অপেক্ষা করতে হবে তা লেখা থাকে `Retry-After` নামের Header-এ।

<!-- example -->
### বাস্তব উদাহরণ: মিনিটে ৩০০টি অনুরোধ

```ts advanced/fair-use.ts
export function fairUse({ limit = 300, seconds = 60 } = {}): RequestHandler {
  const windows = new Map<string, { used: number; endsAt: number }>();

  return (req, res, next) => {
    const { workspaceId } = currentMembership(res);
    const now = Date.now();
    let window = windows.get(workspaceId);
    if (!window || window.endsAt <= now) {
      window = { used: 0, endsAt: now + seconds * 1000 };
      windows.set(workspaceId, window);
    }

    window.used += 1;
    if (window.used > limit) {
      res.set("Retry-After", String(Math.ceil((window.endsAt - now) / 1000)));
      throw new AppError(429, "too_many_requests", "This workspace has sent too many requests. Please wait a moment.");
    }
    next();
  };
}
```

এই কোড থাকে [Guard](#workspace-এর-guard)-এর পরে। আগে থাকলে বাইরের মানুষও একটি প্রতিষ্ঠানের সীমা শেষ করে দিতে পারতেন, কারণ Workspace-এর `id` গোপন কিছু নয়।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি সার্ভারে আলাদা করে গোনা

এই সংখ্যাগুলো থাকে একটিমাত্র সার্ভারের মেমোরিতে। সার্ভার তিনটি হলে প্রতিটি নিজের মতো গোনে, আর একটি প্রতিষ্ঠান তিন গুণ অনুরোধ পাঠাতে পারে। একাধিক সার্ভার চালু করলে সংখ্যাগুলো এমন এক জায়গায় রাখুন, যেখানে সবাই পৌঁছাতে পারে, যেমন Redis।

## কাজের খাতা বা Audit Log
<!-- id: audit-log; level: advanced -->

"এই অর্ডারটি কে শেষ বলে চিহ্নিত করেছে?" আজ হোক কাল হোক, কোনো ক্রেতা এমন প্রশ্ন করবেনই। এর উত্তর থাকে **Audit Log**-এ। প্রতিটি গুরুত্বপূর্ণ কাজের জন্য সেখানে একটি লাইন থাকে: কে করেছেন, কী করেছেন এবং কখন।

তিনটি নিয়ম মানলে এর ওপর ভরসা করা যায়:

- **একই Transaction।** পরিবর্তন ও তার লাইন একসঙ্গে জমা হয়, তাই একটি ছাড়া অন্যটি থাকে না।
- **শুধু যোগ করা।** Workspace-এর ভেতরে প্রোগ্রাম এই টেবিলে পায় শুধু `GRANT SELECT, INSERT`। `UPDATE` ও `DELETE` করতে গেলে PostgreSQL বাধা দেয়।
- **শুধু নিজেরটুকু দেখা।** অন্য প্রতিষ্ঠানের লাইন আড়াল করে রাখে [Row-Level Security](#row-level-security)।

<!-- example -->
### বাস্তব উদাহরণ: কাজ বদলালে একটি লাইন লেখা হয়

```ts advanced/audit-log.ts
export async function changeTask(db: Database, me: Membership, id: number, changes: tasks.TaskChanges): Promise<Task> {
  return inWorkspace(db, me.workspaceId, async (scope) => {
    const task = await tasks.change(scope, id, changes);
    if (!task) throw notFound("This task");
    // The same transaction: if this line can't be saved, the task doesn't change either.
    await record(scope, me.userId, "task.changed", { id, ...changes });
    return task;
  });
}
```

`me` আসে লগইন থেকে, অনুরোধ থেকে নয়। না হলে কেউ সহকর্মীর নামে কাজ করে ফেলতে পারতেন।

<!-- mistake -->
### সাধারণ ভুল: প্রোগ্রাম নিজেই তার খাতার মালিক

আপনি যে অনুমতিই দিন, টেবিলের মালিক সব সময় সেটি বদলাতে পারে। অনুশীলনের এই প্রকল্পে সব কাজ হয় ডেটাবেসের একজন ব্যবহারকারী দিয়ে। সত্যিকারের সার্ভারে টেবিল তৈরি করুন আলাদা একজন ব্যবহারকারী দিয়ে, আর প্রোগ্রামকে দিন শুধু দরকারি অনুমতি। তাহলে কেউ প্রোগ্রামটি দখল করলেও নিজের চিহ্ন মুছতে পারবে না।

## বার্তা না হারানোর উপায়: Transactional Outbox
<!-- id: outbox; level: advanced -->

ছাপার কাজ শেষ হলে কুরিয়ার প্রতিষ্ঠানের প্রোগ্রামকে তা জানাতে হয়। জানানো হয় **Webhook** দিয়ে, অর্থাৎ তাদের দেওয়া ঠিকানায় একটি অনুরোধ পাঠিয়ে। কিন্তু নেটওয়ার্ক কখনো Transaction-এর অংশ হতে পারে না। আগে জমা রাখলে, আর তারপরই সার্ভার থেমে গেলে, বার্তাটি হারিয়ে যায়। আগে বার্তা পাঠালে, আর তারপর জমা রাখা ব্যর্থ হলে, এমন কিছু জানানো হয় যা ঘটেইনি।

**Transactional Outbox** এর সমাধান করে দুই ভাগে:

1. পরিবর্তন ও তার বার্তা একই Transaction-এ জমা হয়। বার্তাটি `outbox` টেবিলে একটি সারি হয়ে অপেক্ষা করে।
2. আড়ালে চলা ছোট একটি প্রোগ্রাম, যাকে বলে **Worker**, অপেক্ষায় থাকা সারিগুলো নিয়ে পাঠায় এবং পাঠানো হয়েছে বলে চিহ্ন দেয়।

ইমেইলও একইভাবে পাঠানো যায়।

<!-- example -->
### বাস্তব উদাহরণ: Worker একটি বার্তা পাঠায়

```ts advanced/outbox.ts
    const [message] = await tx
      .select()
      .from(outbox)
      .where(and(isNull(outbox.sentAt), lte(outbox.tryAt, sql`now()`)))
      .orderBy(asc(outbox.id))
      .limit(1)
      // A second worker skips this message and takes the next one.
      .for("update", { skipLocked: true });
    if (!message) return false;

    const sent = await send(message).then(() => true, () => false);
    const later = sql`now() + interval '1 minute' * ${2 ** message.attempts}`;
    await tx
      .update(outbox)
      .set(sent ? { sentAt: sql`now()` } : { attempts: message.attempts + 1, tryAt: later })
      .where(eq(outbox.id, message.id));
    return true;
```

পাঠানো ব্যর্থ হলে বার্তাটি থেকে যায়। আবার চেষ্টা হয় এক মিনিট পর, তারপর দুই মিনিট পর, তারপর চার মিনিট পর।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি বার্তা ঠিক একবারই আসবে ভাবা

কখনো বার্তা পৌঁছে যায়, কিন্তু উত্তরটি পথে হারিয়ে যায়। Worker তা জানতে পারে না, তাই বার্তাটি আবার পাঠায়। একে বলে **At-least-once Delivery**, অর্থাৎ অন্তত একবার পৌঁছানো। তাই বার্তার সঙ্গে তার `id`-ও পাঠান। যে `id`-র কাজ একবার হয়ে গেছে, প্রাপক যেন সেটি বাদ দেয়।

## Workspace-এর তথ্য নামিয়ে দেওয়া
<!-- id: exporting-a-workspace; level: advanced -->

তথ্যের মালিক ক্রেতা নিজে। একটি প্রতিষ্ঠান নিজের কাছে রাখার জন্য একটি কপি চাইতে পারে, আবার চলে যাওয়ার সময় সবকিছু সঙ্গে নিতে চাইতে পারে। ইউরোপের GDPR-এর মতো আইনও মানুষকে নিজের তথ্যের কপি পাওয়ার অধিকার দেয়।

আবার এখানে একটি ভুল হলেই পুরো একটি প্রতিষ্ঠানের তথ্য বাইরে চলে যায়। তাই কাজটি শুধু মালিক করতে পারেন, আর কী কী যাবে তা ঠিক করেন আপনি:

| যা থাকবে | যা কখনো থাকবে না |
|---|---|
| সদস্যদের নাম, ইমেইল ও ভূমিকা | পাসওয়ার্ডের Hash ও লগইনের Session |
| অপেক্ষায় থাকা আমন্ত্রণের ঠিকানা ও ভূমিকা | আমন্ত্রণের Token, এমনকি তার Hash-ও নয় |
| প্রকল্প ও কাজ | একই মানুষদের অন্য Workspace-এর কথা |

<!-- example -->
### বাস্তব উদাহরণ: এক মুহূর্তের ছবি, একটি প্রতিষ্ঠানের তথ্য

```ts advanced/export-workspace.ts
      const people = {
        members: await members.list(tx, workspaceId),
        invitations: await invitations.list(tx, workspaceId),
      };
      // From here on, row-level security hides the rows of every other company.
      const work = await inWorkspace(tx, workspaceId, async (scope) => ({
        projects: await projects.list(scope),
        tasks: await tasks.list(scope, {}),
      }));
      return { exportedAt: new Date(), workspace, ...people, ...work };
    },
    // All parts show the same moment, although other people keep working.
    { isolationLevel: "repeatable read", accessMode: "read only" },
```

`repeatable read` থাকায় সব Query ডেটাবেসকে শুরুর মুহূর্তের অবস্থাতেই দেখে। না হলে ফাইলে এমন কাজ থাকতে পারত, যার প্রকল্পটি তালিকায় নেই।

<!-- mistake -->
### সাধারণ ভুল: সব কলাম নিয়ে পরে গোপনগুলো বাদ দেওয়া

সব কলাম এনে তারপর `passwordHash` মুছে দেয়, এমন কোড আজ ঠিকই কাজ করে। আগামী মাসে কেউ গোপন আরেকটি কলাম যোগ করলে পরের ফাইলে সেটিও চলে যাবে। তার বদলে যে কলামগুলো বাইরে যেতে পারে, শুধু সেগুলোর নাম লিখুন। `invitations.service.ts` ফাইলের `PUBLIC` ঠিক এটিই করে।
