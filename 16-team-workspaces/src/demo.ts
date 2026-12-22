// Plays a short story with real requests: two companies, one API. Run it with: npm run demo
// The database is in memory, so nothing stays behind. Change the story and see what happens.
import type { AddressInfo } from "node:net";

import { createApp } from "./app.ts";
import { openDatabase } from "./db/client.ts";
import type { Mail } from "./shared/mailer.ts";

const mails: Mail[] = [];
const { db, migrate, close } = openDatabase("memory://");
await migrate();
const app = createApp({
  db,
  mailer: { send: async (mail) => void mails.push(mail) },
  websiteUrl: "http://localhost:3000",
  passwordCost: 4, // Weak, but fast. Good enough for a story.
});
const server = app.listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const address = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;

// Sends a request, prints it with its answer, and gives back the data.
async function send(who: Person | null, request: string, body?: unknown): Promise<any> {
  const [method = "GET", path = "/"] = request.split(" ");
  const response = await fetch(address + path, {
    method,
    headers: { "Content-Type": "application/json", ...(who && { Authorization: `Bearer ${who.token}` }) },
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
  const answer = response.status === 204 ? {} : await response.json();
  if (who) {
    const short = request.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, (id) => `${id.slice(0, 4)}…`);
    console.log(`  ${who.name}: ${short} → ${response.status} ${answer.error?.message ?? ""}`.trimEnd());
  }
  return answer.data;
}

interface Person {
  name: string;
  email: string;
  id: string;
  token: string;
}

async function join(name: string): Promise<Person> {
  const email = `${name.toLowerCase()}@example.com`;
  const password = "three quiet green rickshaws";
  const { id } = await send(null, "POST /accounts/register", { name, email, password });
  const { token } = await send(null, "POST /accounts/login", { email, password });
  return { name, email, id, token };
}

const chapter = (title: string) => console.log(`\n${title}`);
const showTasks = (tasks: { title: string; assignee: string | null }[]) =>
  tasks.forEach(({ title, assignee }) => console.log(`    - ${title} (${assignee ?? "nobody"})`));

const [karim, nusrat, tanvir, sadia] = [await join("Karim"), await join("Nusrat"), await join("Tanvir"), await join("Sadia")];

chapter("1. Two companies start to use the product");
const prints = await send(karim, "POST /workspaces", { name: "Rupali Prints" });
const courier = await send(sadia, "POST /workspaces", { name: "Green Courier" });

chapter("2. Karim invites a team");
const enter = async (person: Person) => {
  const token = mails.at(-1)?.text.match(/#token=(\S+)/)?.[1];
  await send(person, "POST /invitations/accept", { token });
};
await send(karim, `POST /workspaces/${prints.id}/invitations`, { email: nusrat.email, role: "admin" });
await enter(tanvir); // The link was for Nusrat.
await enter(nusrat);
await send(nusrat, `POST /workspaces/${prints.id}/invitations`, { email: tanvir.email });
await enter(tanvir);

chapter("3. The team gets to work");
const project = await send(nusrat, `POST /workspaces/${prints.id}/projects`, { name: "Wedding cards" });
await send(tanvir, `POST /workspaces/${prints.id}/projects`, { name: "Posters" });
await send(tanvir, `POST /workspaces/${prints.id}/tasks`, { projectId: project.id, title: "Choose the paper", assigneeId: tanvir.id });
await send(tanvir, `POST /workspaces/${prints.id}/tasks`, { projectId: project.id, title: "Call the customer", assigneeId: nusrat.id });
showTasks(await send(tanvir, `GET /workspaces/${prints.id}/tasks`));

chapter("4. The other company tries the same addresses");
await send(sadia, `GET /workspaces/${prints.id}/tasks`);
await send(sadia, `PATCH /workspaces/${courier.id}/tasks/1`, { status: "done" });

chapter("5. Tanvir leaves, and the tasks stay");
await send(nusrat, `DELETE /workspaces/${prints.id}/members/${tanvir.id}`);
await send(tanvir, `GET /workspaces/${prints.id}/tasks`);
showTasks(await send(karim, `GET /workspaces/${prints.id}/tasks`));

chapter("6. Karim hands over the company");
await send(karim, `DELETE /workspaces/${prints.id}/members/${karim.id}`);
await send(karim, `POST /workspaces/${prints.id}/transfer`, { userId: nusrat.id });
await send(karim, `DELETE /workspaces/${prints.id}/members/${karim.id}`);

server.close();
await close();
