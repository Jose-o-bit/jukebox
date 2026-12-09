DROP TABLE IF EXITS playlists_tracks;
DROP TABLE IF EXITS playlists;
DROP TABLE IF EXITS tracks;

CREATE TABLE playlists (
    id serial PRIMARY KEY,
    name text NOT NULL,
    description text NOT NULL
);

CREATE TABLE playlists_tracks (
    id serial PRIMARY KEY,
    playlists_id integer NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
    track_id integer NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
    UNIQUE (playlists_id, track_id)
);