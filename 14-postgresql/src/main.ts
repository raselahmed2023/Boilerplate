// A morning at the desk: uses each function once and prints the results.
import { openDatabase } from "./db.ts";
import { borrowCopies, returnCopy, searchBooks } from "./library.ts";
import { createLibrary, isLibraryReady } from "./sql-files.ts";

const db = await openDatabase();
try {
  if (!(await isLibraryReady(db))) await createLibrary(db);

  console.log('Books with "pro" in the title');
  console.table(await searchBooks(db, "pro"));

  const [tanvir] = await db.query<{ id: number }>("SELECT id FROM members WHERE phone = $1", ["01000000002"]);
  const loans = await borrowCopies(db, tanvir!.id, ["C-003", "C-004"]);
  console.log("Tanvir borrows two books:", loans.map((loan) => `${loan.code} until ${loan.due_on}`));

  try {
    await borrowCopies(db, tanvir!.id, ["C-005"]);
  } catch (error) {
    console.log("One more is refused:", (error as Error).message);
  }

  console.log("\nBooks that are out now");
  console.table(await db.query("SELECT title, member, due_on, days_late FROM open_loans ORDER BY due_on, title"));

  for (const { code } of loans) {
    const { fine } = await returnCopy(db, code);
    console.log(`${code} is back. To pay: ${fine} taka`);
  }

  // Removes the example's loans, so that the practice queries always give the same answers.
  await db.query("DELETE FROM loans WHERE id = ANY($1)", [loans.map((loan) => loan.id)]);
} finally {
  await db.close();
}
