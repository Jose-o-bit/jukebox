import db from "#db/client";

export async function createPlaylistTrack(playlistls, trackls) {
  const sql = `
    INSERT INTO playlists_tracks (playlist_id, track_id)
    VALUES ($1, $2)
    RETURNING *
    `;
  const {
    rows: [playlistTracks],
  } = await db.query(sql, [playlistld, trackld]);
  return playlistTrack;
}
