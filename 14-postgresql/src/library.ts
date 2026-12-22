// The work at the desk: find a book, lend copies and take them back.
import type { Database, Queryable } from "./db.ts";
import { LibraryError } from "./errors.ts";

const MAX_OPEN_LOANS = 3;
const PAGE_SIZE = 5;

export interface FoundBook {
  title: string;
  authors: string | null;
  available: number;
}

export interface Loan {
  id: number;
  code: string;
  due_on: string;
}

// Finds books by a part of the title, one page at a time.
export async function searchBooks(db: Queryable, text = "", page = 1): Promise<FoundBook[]> {
  // % and _ have a meaning in ILIKE, so a visitor's own % and _ need a backslash.
  const pattern = `%${text.replace(/[\\%_]/g, "\\$&")}%`;
  return db.query<FoundBook>(
    `SELECT
       books.title,
       (SELECT string_agg(authors.name, ', ' ORDER BY authors.name)
        FROM book_authors
        JOIN authors ON authors.id = book_authors.author_id
        WHERE book_authors.book_id = books.id) AS authors,
       (SELECT count(*)
        FROM copies
        WHERE copies.book_id = books.id
          AND copies.condition <> 'lost'
          AND NOT EXISTS (
            SELECT 1 FROM loans WHERE loans.copy_id = copies.id AND loans.returned_on IS NULL
          )) AS available
     FROM books
     WHERE books.title ILIKE $1
     ORDER BY books.title, books.id
     LIMIT $2 OFFSET $3`,
    [pattern, PAGE_SIZE, (page - 1) * PAGE_SIZE],
  );
}

// Lends all of the copies, or none of them.
export async function borrowCopies(db: Database, memberId: number, codes: string[]): Promise<Loan[]> {
  // Sorted, so that two desks lock the same copies in the same order.
  const wanted = [...new Set(codes)].sort();

  return db.transaction(async (tx) => {
    // Locks the member's row: a second desk waits here until this transaction ends.
    const [member] = await tx.query("SELECT id FROM members WHERE id = $1 FOR UPDATE", [memberId]);
    if (!member) throw new LibraryError("NOT_FOUND", `There is no member ${memberId}`);

    const [open] = await tx.query<{ count: number }>(
      "SELECT count(*) AS count FROM loans WHERE member_id = $1 AND returned_on IS NULL",
      [memberId],
    );
    if (open!.count + wanted.length > MAX_OPEN_LOANS) {
      throw new LibraryError("TOO_MANY_LOANS", `A member can have ${MAX_OPEN_LOANS} books at a time`);
    }

    const loans: Loan[] = [];
    for (const code of wanted) {
      const [loan] = await tx.query<Loan>(
        `INSERT INTO loans (copy_id, member_id)
         SELECT id, $2 FROM copies WHERE code = $1 AND condition <> 'lost'
         ON CONFLICT (copy_id) WHERE returned_on IS NULL DO NOTHING
         RETURNING id, $1 AS code, due_on`,
        [code, memberId],
      );
      if (!loan) throw new LibraryError("NOT_AVAILABLE", `Copy ${code} isn't available`);
      loans.push(loan);
    }
    return loans;
  });
}

// Takes a copy back and says how much the member has to pay. A trigger saves the fine.
export async function returnCopy(db: Queryable, code: string): Promise<{ fine: number }> {
  const [loan] = await db.query<{ fine: number }>(
    `UPDATE loans
     SET returned_on = CURRENT_DATE
     FROM copies
     WHERE copies.id = loans.copy_id AND copies.code = $1 AND loans.returned_on IS NULL
     RETURNING late_fee(loans.due_on, loans.returned_on) AS fine`,
    [code],
  );
  if (!loan) throw new LibraryError("NOT_BORROWED", `Copy ${code} isn't borrowed`);
  return loan;
}
