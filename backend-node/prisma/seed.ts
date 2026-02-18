import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma.js";

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@admin.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";

  const exists = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (exists) {
    console.log("⚠️ Admin já existe, seed ignorado.");
    return;
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.create({
    data: {
      username: "admin",
      email: adminEmail,
      passwordHash,
      isSuperUser: true,
    },
  });

  console.log("✅ Admin criado com sucesso!");
}

main()
  .catch((e) => {
    console.error("❌ Seed falhou:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
