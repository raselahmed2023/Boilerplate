-- The library's tables: what each one stores, and which values it refuses.

CREATE TABLE authors (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE books (
  id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title          text NOT NULL,
  category       text NOT NULL,
  published_year smallint CHECK (published_year BETWEEN 1000 AND 2100),
  -- Old books have no ISBN, so this column may stay empty.
  isbn           text UNIQUE CHECK (isbn ~ '^[0-9]{13}$')
);

-- Many-to-many: a book can have several authors, and an author several books.
CREATE TABLE book_authors (
  book_id   integer NOT NULL REFERENCES books (id) ON DELETE CASCADE,
  author_id integer NOT NULL REFERENCES authors (id),
  PRIMARY KEY (book_id, author_id)
);

-- The books on the shelf. The library can own several copies of one title.
CREATE TABLE copies (
  id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code      text NOT NULL UNIQUE,
  book_id   integer NOT NULL REFERENCES books (id),
  condition text NOT NULL DEFAULT 'good' CHECK (condition IN ('good', 'worn', 'lost'))
);

CREATE TABLE members (
  id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name      text NOT NULL,
  phone     text NOT NULL UNIQUE,
  email     text UNIQUE,
  joined_on date NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE loans (
  id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  copy_id     integer NOT NULL REFERENCES copies (id),
  member_id   integer NOT NULL REFERENCES members (id),
  borrowed_on date NOT NULL DEFAULT CURRENT_DATE,
  due_on      date NOT NULL DEFAULT CURRENT_DATE + 14,
  -- Empty while the member still has the book.
  returned_on date,
  CONSTRAINT loans_due_after_borrowed CHECK (due_on >= borrowed_on),
  CONSTRAINT loans_returned_after_borrowed CHECK (returned_on >= borrowed_on)
);

-- One-to-one: a loan has one fine at most, so the loan's id is also the key here.
CREATE TABLE fines (
  loan_id integer PRIMARY KEY REFERENCES loans (id) ON DELETE CASCADE,
  amount  integer NOT NULL CHECK (amount > 0),
  paid_at timestamptz
);

-- A copy can be out only once at a time. Returned loans don't count.
CREATE UNIQUE INDEX loans_one_open_per_copy ON loans (copy_id) WHERE returned_on IS NULL;

-- PostgreSQL doesn't create an index for a foreign key by itself.
CREATE INDEX loans_member_idx ON loans (member_id);
CREATE INDEX copies_book_idx ON copies (book_id);
CREATE INDEX book_authors_author_idx ON book_authors (author_id);
