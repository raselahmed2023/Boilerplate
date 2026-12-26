# দলের Workspace

[English](README.md) | [বাংলা](README.bn.md)

এটি কাজের একটি বোর্ডের API, যা অনেক প্রতিষ্ঠান একসঙ্গে ব্যবহার করে। প্রতিটি প্রতিষ্ঠানের নিজের একটি Workspace আছে, সঙ্গে আছে দল, ভূমিকা ও আমন্ত্রণ। একটি ছাপাখানা ও একটি কুরিয়ার প্রতিষ্ঠান একই প্রোগ্রাম ও একই ডেটাবেস ব্যবহার করে, কিন্তু কেউ কারও কাজ দেখতে পায় না।

এটি TypeScript-এ লেখা। সঙ্গে ব্যবহার করা হয়েছে Express, PostgreSQL ও [Drizzle](https://orm.drizzle.team/)।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৪-একটি-পূর্ণাঙ্গ-ব্যাকএন্ড) চতুর্থ ধাপ।** আগে পড়ুন: [লগইনসহ Express API](../15-express-auth-api/README.bn.md) ও [Drizzle ORM](../11-drizzle-orm/README.bn.md)।

## যেভাবে চালাবেন

[Node.js](https://nodejs.org/) ২২.১৮ বা তার পরের সংস্করণ লাগবে। PostgreSQL আলাদা করে ইনস্টল করতে হবে না। শুরুতে এতে [PGlite](https://pglite.dev/) ব্যবহার করা হয়, যা Node.js-এর ভেতরেই চলা সত্যিকারের PostgreSQL।

```bash
cd 16-team-workspaces
npm install
npm run demo
```

শেষ কমান্ডটি সত্যিকারের অনুরোধ পাঠিয়ে ছোট একটি গল্প দেখায়। দুটি প্রতিষ্ঠান কাজ শুরু করে, একটি দল গড়ে ওঠে, বাইরের একজন ভেতরে উঁকি দিতে চান, কেউ চলে যান এবং মালিক প্রতিষ্ঠানটি অন্যের হাতে তুলে দেন। কে কী চাইলেন আর API কী উত্তর দিল, প্রতিটি লাইনে তা দেখা যায়:

```text
4. The other company tries the same addresses
  Sadia: GET /workspaces/f982…/tasks → 404 This workspace was not found.
  Sadia: PATCH /workspaces/2cb2…/tasks/1 → 404 This task was not found.
```

পাশে [`src/demo.ts`](src/demo.ts) ফাইলটি খুলে গল্পটি বদলে দেখুন।

সত্যিকারের সার্ভার হিসেবে চালাতে চাইলে নিচের কমান্ডগুলো ব্যবহার করুন। তখন তথ্য থাকবে `data/` ফোল্ডারে:

```bash
npm run migrate
npm start
```

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm run demo` | মেমোরিতে থাকা ডেটাবেসে গল্পটি দেখায় |
| `npm run migrate` | টেবিলগুলো তৈরি বা হালনাগাদ করে |
| `npm start` | `http://localhost:4000/api` ঠিকানায় API চালু করে |
| `npm run dev` | API চালু করে এবং প্রতিটি পরিবর্তনের পর নতুন করে চালায় |
| `npm run generate` | Schema বদলানোর পর একটি Migration লেখে |
| `npm run check` | Type যাচাই করে |
| `npm test` | মেমোরিতে থাকা ডেটাবেসে পরীক্ষাগুলো চালায় |

## কে কী করতে পারেন

| কাজ | মালিক | অ্যাডমিন | সদস্য |
|---|---|---|---|
| বোর্ডের কাজ যোগ করা ও বদলানো | হ্যাঁ | হ্যাঁ | হ্যাঁ |
| Workspace ছেড়ে যাওয়া | হস্তান্তরের পর | হ্যাঁ | হ্যাঁ |
| প্রকল্প যোগ করা ও মোছা | হ্যাঁ | হ্যাঁ | না |
| সদস্যদের আমন্ত্রণ জানানো, বদলানো ও বাদ দেওয়া | হ্যাঁ | হ্যাঁ | না |
| অ্যাডমিনদের আমন্ত্রণ জানানো, বদলানো ও বাদ দেওয়া | হ্যাঁ | না | না |
| Workspace-এর নাম বদলানো | হ্যাঁ | হ্যাঁ | না |
| Workspace হস্তান্তর করা বা মুছে ফেলা | হ্যাঁ | না | না |

## API-এর ঠিকানাগুলো

সব ঠিকানা `/api` দিয়ে শুরু। লগইন থেকে পাওয়া Token-টি `Authorization: Bearer <token>` হিসেবে পাঠাতে হয়।

| ঠিকানা | Method | যা করে |
|---|---|---|
| `/accounts/register`, `/accounts/login`, `/accounts/logout` | `POST` | ছোট একটি লগইনের ব্যবস্থা |
| `/accounts/me` | `GET` | নিজের অ্যাকাউন্ট দেখায় |
| `/workspaces` | `GET`, `POST` | আপনার Workspace-গুলোর তালিকা দেখায় বা নতুন একটি তৈরি করে |
| `/workspaces/{id}` | `GET`, `PATCH`, `DELETE` | একটি Workspace দেখায়, তার নাম বদলায় বা মুছে ফেলে |
| `/workspaces/{id}/transfer` | `POST` | অন্য কোনো সদস্যের কাছে হস্তান্তর করে |
| `/workspaces/{id}/members` | `GET` | দলের তালিকা দেখায় |
| `/workspaces/{id}/members/{userId}` | `PATCH`, `DELETE` | কারও ভূমিকা বদলায় বা তাঁকে বাদ দেয়। নিজে চলে যেতেও এটি লাগে। |
| `/workspaces/{id}/invitations` | `GET`, `POST` | অপেক্ষায় থাকা আমন্ত্রণ দেখায় বা কাউকে আমন্ত্রণ জানায় |
| `/workspaces/{id}/invitations/{invitationId}` | `DELETE` | একটি আমন্ত্রণ ফিরিয়ে নেয় |
| `/invitations/accept` | `POST` | ইমেইলে পাওয়া Token দিয়ে Workspace-এ যোগ দেয় |
| `/workspaces/{id}/projects` | `GET`, `POST` | প্রকল্পের তালিকা দেখায় বা নতুন প্রকল্প যোগ করে |
| `/workspaces/{id}/projects/{projectId}` | `DELETE` | কাজগুলোসহ একটি প্রকল্প মুছে ফেলে |
| `/workspaces/{id}/tasks` | `GET`, `POST` | কাজের তালিকা দেখায় বা নতুন কাজ যোগ করে। বাছাই করা যায় `projectId`, `status` ও `assigneeId` দিয়ে। |
| `/workspaces/{id}/tasks/{taskId}` | `PATCH`, `DELETE` | একটি কাজ বদলায় বা মুছে ফেলে |

## টেবিলগুলো

```mermaid
erDiagram
    users ||--o{ sessions : "logs in with"
    users ||--o{ members : "joins as"
    workspaces ||--|{ members : "has"
    workspaces ||--o{ projects : "owns"
    members ||--o{ invitations : "sends"
    projects ||--o{ tasks : "contains"
    members |o--o{ tasks : "works on"

    users {
        uuid id PK
        text name
        text email UK
        text password_hash
    }
    sessions {
        text token_hash PK
        uuid user_id FK
        timestamptz expires_at
    }
    workspaces {
        uuid id PK
        text name
    }
    members {
        uuid workspace_id PK, FK
        uuid user_id PK, FK
        text role
    }
    invitations {
        uuid id PK
        uuid workspace_id FK
        uuid invited_by FK
        text email
        text role
        text token_hash UK
        timestamptz expires_at
    }
    projects {
        integer id PK
        uuid workspace_id FK
        text name
    }
    tasks {
        integer id PK
        uuid workspace_id FK
        integer project_id FK
        uuid assignee_id FK
        text title
        text status
    }
```

দাগগুলোর অর্থ কীভাবে বুঝবেন, তা [ER Diagram](../14-postgresql/CONCEPTS.bn.md#er-diagram) অংশে বলা আছে।

## এই ক্রমে কোড পড়ুন

1. [`src/db/schema.ts`](src/db/schema.ts): টেবিলগুলো। `workspaceId` খুঁজুন এবং দেখুন কতবার সেটি কোনো Key-র অংশ হয়েছে।
2. [`src/features/workspaces/guard.ts`](src/features/workspaces/guard.ts) ও [`permissions.ts`](src/features/workspaces/permissions.ts): কে ভেতরে ঢুকতে পারেন এবং কে কী করতে পারেন।
3. [`src/features/workspaces/workspaces.routes.ts`](src/features/workspaces/workspaces.routes.ts): একটিমাত্র Guard কীভাবে তার নিচের সবকিছু পাহারা দেয়।
4. [`src/db/client.ts`](src/db/client.ts) ও [`src/features/tasks/tasks.repository.ts`](src/features/tasks/tasks.repository.ts): একটি Query কীভাবে একটি Workspace-এর ভেতরেই থাকে।
5. [`src/features/invitations/invitations.service.ts`](src/features/invitations/invitations.service.ts): মানুষ কীভাবে দলে আসেন।
6. [`src/features/members/members.service.ts`](src/features/members/members.service.ts) ও [`workspaces.service.ts`](src/features/workspaces/workspaces.service.ts): তাঁরা কীভাবে চলে যান এবং মালিক কীভাবে বদলায়।
7. [`tests/isolation.test.ts`](tests/isolation.test.ts): এক প্রতিষ্ঠান অন্যটির ভেতরে ঢুকতে চাইলে কী হয়।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `src/db/` | টেবিল, ডেটাবেসের সংযোগ ও `inWorkspace` |
| `src/features/accounts/` | ছোট একটি লগইনের ব্যবস্থা |
| `src/features/workspaces/` | Workspace, Guard ও অনুমতির তালিকা |
| `src/features/members/`, `src/features/invitations/` | দলের সদস্য ও আমন্ত্রণ |
| `src/features/projects/`, `src/features/tasks/` | প্রকল্প ও কাজ, সব সময় একটি Workspace-এর ভেতরে |
| `src/shared/` | ত্রুটি, ইমেইল ও যাচাইয়ের কোড, যা সবখানে লাগে |
| `src/app.ts`, `src/server.ts` | সব অংশ জোড়া দেয় ও সার্ভার চালু করে |
| `src/demo.ts` | গল্পটি |
| `drizzle/` | Migration। দ্বিতীয়টি Row-Level Security যোগ করে। |
| `advanced/` | উচ্চতর স্তরের পাঠগুলোর কোড: প্ল্যানের সীমা, ন্যায্য সীমা, Audit Log, Outbox ও তথ্য নামিয়ে দেওয়া। API নিজে এগুলো ব্যবহার করে না। |
| `tests/` | সত্যিকারের API ও ডেটাবেস দিয়ে চালানো ৩১টি পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `src/demo.ts` ফাইলে সাদিয়াকে দিয়ে `PATCH` অনুরোধে ছাপাখানার নাম বদলানোর চেষ্টা করুন। কোন Status Code আসে? সেটি `403` নয় কেন?
2. `src/features/workspaces/permissions.ts` ফাইলে সদস্যদেরও প্রকল্প বদলানোর অনুমতি দিন। এরপর গল্পটি আবার চালিয়ে তৃতীয় অংশ দেখুন।
3. `src/features/tasks/tasks.repository.ts` ফাইলের `list` থেকে `eq(tasks.workspaceId, workspaceId),` মুছে `npm test` চালান। একটি দেয়াল ভেঙে গেল, আর একটি পরীক্ষা তা ধরে ফেলল। তবু কেউ অন্য প্রতিষ্ঠানের কাজ দেখতে পান না, কারণ Row-Level Security সেগুলো বাদ দেয়। শেষে পরিবর্তনটি ফিরিয়ে নিন।

## সত্যিকারের PostgreSQL সার্ভার ব্যবহার করা

1. [PostgreSQL ইনস্টল করুন](https://www.postgresql.org/download/), ১৭ বা তার পরের সংস্করণ। তারপর `createdb -U postgres teams` দিয়ে একটি ফাঁকা ডেটাবেস তৈরি করুন।
2. `.env.example` ফাইলটি `.env` নামে কপি করুন এবং তাতে `DATABASE_URL=postgres://postgres:YOUR-PASSWORD@localhost:5432/teams` লিখুন।
3. আবার `npm run migrate` ও `npm start` চালান।

Migration-টি ডেটাবেসে `workspace_data` নামে একটি Role তৈরি করে। `postgres` ছাড়া অন্য কোনো ব্যবহারকারী দিয়ে চালালে তাঁর Role তৈরির অধিকার থাকতে হবে।

## নিজের প্রকল্পে ব্যবহার করুন

ফোল্ডারটি কপি করে প্রকল্প ও কাজের জায়গায় নিজের পণ্যের কোড লিখুন। প্রতিটি নতুন টেবিলের জন্য:

1. `workspaceId` যোগ করুন এবং প্রতিটি Foreign Key ও `unique`-এর মধ্যে সেটি রাখুন।
2. তার Query-গুলো `Scope` দিয়ে লিখুন এবং `inWorkspace`-এর মাধ্যমে চালান।
3. নতুন একটি Migration-এ তার জন্য Policy যোগ করুন। `npx drizzle-kit generate --custom` একটি ফাঁকা Migration তৈরি করে দেয়।
4. তার Route-গুলো `tests/isolation.test.ts` ফাইলের তালিকায় যোগ করুন।

এখানকার লগইনটি ইচ্ছা করেই ছোট রাখা হয়েছে। সত্যিকারের মানুষ ব্যবহার শুরু করার আগে [লগইনসহ Express API](../15-express-auth-api/README.bn.md) থেকে লগইনের অংশটি নিন। সেখানে ভুল পাসওয়ার্ডের সীমা এবং নতুন পাসওয়ার্ড ঠিক করার উপায়ও আছে। ইমেইল পাঠানোর সত্যিকারের একটি সেবার জন্য `Mailer`-ও লিখতে হবে, কারণ এখানকারটি শুধু টার্মিনালে দেখায়।

---

**এরপর পড়ুন:** [Docker](../12-docker/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
