interface User {
  id: number;
  name: string;
}

const users: User[] = [{ id: 1, name: "Nusrat" }];

function getGreeting(user: User): string {
  return `Welcome, ${user.name}`;
}

// An async function always returns a Promise
async function findUser(id: number): Promise<User | undefined> {
  return users.find((user) => user.id === id);
}

const user = await findUser(1);
if (user) console.log(getGreeting(user));

// Try it: remove "await" and read the error
