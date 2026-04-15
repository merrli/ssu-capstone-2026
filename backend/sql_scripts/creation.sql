DROP TABLE IF EXISTS buildings CASCADE;

CREATE TABLE buildings (
    id serial PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

DROP TABLE IF EXISTS rooms CASCADE;

DROP TYPE IF EXISTS room_type;
CREATE TYPE room_type AS ENUM ('single', 'double', 'suite');

CREATE TABLE rooms (
    id serial PRIMARY KEY,
    roomNumber VARCHAR(50) NOT NULL UNIQUE,
    building_id INTEGER NOT NULL REFERENCES buildings(id) ON DELETE CASCADE,
    property room_type NOT NULL default 'double'
);

DROP TABLE IF EXISTS users CASCADE;

DROP TYPE IF EXISTS user_role;
CREATE TYPE user_role AS ENUM ('admin', 'user');

CREATE TABLE users (
    id serial PRIMARY KEY NOT NULL,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'user',
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    school_year VARCHAR(50),
    gender VARCHAR(50) DEFAULT 'Prefer not to say',
    bio VARCHAR(500),
    changeRequest BOOLEAN DEFAULT FALSE,
    petAccommodation BOOLEAN DEFAULT FALSE,
    genderInclusiveHousing BOOLEAN DEFAULT FALSE,
    room_id INTEGER REFERENCES rooms(id) ON DELETE SET NULL,
    personables JSONB
);

CREATE TABLE chatrooms (
  chat_room_id serial PRIMARY KEY,
  user_1 integer NOT NULL,
  user_2 integer NOT NULL,
  created_by integer NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT fk_chatrooms_created_by
    FOREIGN KEY (created_by) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE CASCADE,

  CONSTRAINT fk_chatrooms_user_1
    FOREIGN KEY (user_1) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE CASCADE,

  CONSTRAINT fk_chatrooms_user_2
    FOREIGN KEY (user_2) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE CASCADE,

  -- integrity rules
  CONSTRAINT chk_distinct_users CHECK (user_1 <> user_2),
  CONSTRAINT chk_creator_is_participant CHECK (created_by = user_1 OR created_by = user_2)
);

-- Prevent duplicate rooms for the same unordered pair (A,B) vs (B,A)
CREATE UNIQUE INDEX ux_chatrooms_pair
  ON chatrooms (LEAST(user_1, user_2), GREATEST(user_1, user_2));

-- Helpful lookup indexes
CREATE INDEX idx_chatrooms_user_1 ON chatrooms(user_1);
CREATE INDEX idx_chatrooms_user_2 ON chatrooms(user_2);

DROP TABLE IF EXISTS messages CASCADE;

CREATE TABLE messages (
    message_id serial PRIMARY KEY,
    chat_room_id INTEGER REFERENCES chatrooms(chat_room_id) ON DELETE CASCADE,
    sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    message_text TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);