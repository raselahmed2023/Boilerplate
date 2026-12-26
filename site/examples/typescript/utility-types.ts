interface User {
  id: number;
  name: string;
  email: string;
}

type PublicUser = Pick<User, "id" | "name">;
type NewUser = Omit<User, "id">;
type Changes = Partial<NewUser>;

const added: NewUser = { name: "Tanvir", email: "tanvir@example.com" };
const changes: Changes = { name: "Tanvir Hasan" };
const user: User = { id: 1, ...added, ...changes };

// Build a new object: a type alone doesn't remove the email
const shown: PublicUser = { id: user.id, name: user.name };
console.log(shown);
