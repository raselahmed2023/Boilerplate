-- The clinic's doctors and their appointments.

CREATE TABLE doctors (
  id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name      text NOT NULL,
  specialty text NOT NULL,
  room      text NOT NULL
);

CREATE TABLE appointments (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  doctor_id  integer NOT NULL REFERENCES doctors (id),
  patient_id uuid NOT NULL REFERENCES users (id),
  starts_at  timestamptz NOT NULL,
  reason     text NOT NULL,
  status     text NOT NULL DEFAULT 'booked' CHECK (status IN ('booked', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- A doctor sees one patient at a time. A cancelled appointment frees the time again.
CREATE UNIQUE INDEX appointments_one_per_time ON appointments (doctor_id, starts_at) WHERE status <> 'cancelled';
CREATE INDEX appointments_patient_idx ON appointments (patient_id, starts_at);
