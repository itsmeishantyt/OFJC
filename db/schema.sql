-- OFJC website database (PostgreSQL 14+).
-- Apply once:  psql "$DATABASE_URL" -f db/schema.sql
-- Safe to re-run: every statement is idempotent.

-- Admission applications submitted through /admissions/apply.
create table if not exists applications (
  id              bigint generated always as identity primary key,
  reference       text        not null unique,           -- e.g. OFJC-26-7K3Q9P, shown to the applicant
  session         text        not null,                  -- e.g. 2026–27
  status          text        not null default 'received'
                  check (status in ('received', 'reviewing', 'admitted', 'waitlisted', 'rejected', 'withdrawn')),

  -- course
  class_applied   text        not null check (class_applied in ('XI', 'IX')),
  stream          text        check (stream in ('arts', 'science', 'commerce')),
  medium          text        not null check (medium in ('assamese', 'english')),
  mil_subject     text,
  electives       text[]      not null default '{}',
  hostel          text        not null default 'no' check (hostel in ('no', 'girls', 'boys')),

  -- student
  full_name       text        not null,
  date_of_birth   date        not null,
  gender          text        not null,
  caste           text        not null,
  religion        text,
  tea_garden      boolean     not null default false,
  email           text        not null,
  student_phone   text,
  village         text        not null,
  post_office     text        not null,
  district        text        not null,
  state           text        not null,
  pin             text        not null,

  -- parents / guardian
  father_name     text        not null,
  father_phone    text,
  mother_name     text        not null,
  mother_phone    text,
  guardian_name   text,
  guardian_phone  text,

  -- previous education (HSLC or equivalent)
  school_name     text        not null,
  school_address  text        not null,
  board           text        not null,
  board_other     text,
  passing_year    smallint    not null,
  roll_code       text        not null,
  roll_number     text        not null,
  total_marks     smallint    not null,
  percentage      numeric(5,2) not null check (percentage between 0 and 100),
  division        text        not null,

  declaration_at  timestamptz not null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists applications_created_at_idx on applications (created_at desc);
create index if not exists applications_status_idx on applications (status);

-- Optional uploads (photo, mark sheet), kept small by validation (≤ 2 MB each).
create table if not exists application_documents (
  id              bigint generated always as identity primary key,
  application_id  bigint      not null references applications (id) on delete cascade,
  kind            text        not null check (kind in ('photo', 'marksheet')),
  file_name       text        not null,
  mime_type       text        not null,
  size_bytes      integer     not null,
  data            bytea       not null,
  created_at      timestamptz not null default now(),
  unique (application_id, kind)
);

-- Messages from the contact form.
create table if not exists contact_messages (
  id              bigint generated always as identity primary key,
  first_name      text        not null,
  last_name       text,
  email           text        not null,
  phone           text,
  message         text        not null,
  handled         boolean     not null default false,
  created_at      timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx on contact_messages (created_at desc);

-- Rate limiting: one row per form submission attempt.
-- Stores a salted SHA-256 of the IP, never the IP itself. Rows older than a day can be deleted.
create table if not exists submission_log (
  id              bigint generated always as identity primary key,
  form            text        not null,
  ip_hash         text        not null,
  created_at      timestamptz not null default now()
);

create index if not exists submission_log_lookup_idx on submission_log (form, ip_hash, created_at desc);
