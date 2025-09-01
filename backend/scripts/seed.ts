import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();

async function main() {
  const pw = await bcrypt.hash("password123", 10);
  const u = await prisma.user.upsert({
    where: { email: "alice@example.com" },
    update: {},
    create: { email: "alice@example.com", password: pw, name: "Alice" },
  });

  await prisma.song.createMany({
    data: [
      { title: "Song A", artist: "Artist 1", album: "Album X", genre: "Pop", durationSec: 210 },
      { title: "Song B", artist: "Artist 2", album: "Album Y", genre: "Rock", durationSec: 185 },
      { title: "Song C", artist: "Artist 3", album: null, genre: "Jazz", durationSec: 240 }
    ]
  });

  console.log("Seed finished");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
