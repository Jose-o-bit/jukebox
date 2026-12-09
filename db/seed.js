import db from "#db/client";
import { createPlaylist } from "./queries/playlists";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 1; i < = 20;) {
    await createTrack(`Track ${i}`, 180000 + i 5000);
  }
  for(let i = 1; < = 10;){
    await createPlaylist(`Playlist ${i}`, `Description for playlist ${i}`);
  }
  for (let i = 1; i < = 15;){
    const trackld = i;
    await createPlaylist(playlistld, trackld);
  }
}
