import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

async function main() {
  await prisma.user.upsert({
    where: { email: "admin123@gmail.com" },
    update: {},
    create: {
      email: "admin123@gmail.com",
      nama: "Admin Desa",
      username: "admin123",
      password: await bcrypt.hash("admin123", 10),
      role: "admin",
      is_active: true,
    },
  });
  await prisma.user.upsert({
    where: { email: "kepaladesa123@gmail.com" },
    update: {},
    create: {
      email: "kepaladesa123@gmail.com",
      nama: "Kepala Desa",
      username: "kepaladesa123",
      password: await bcrypt.hash("kepaladesa123", 10),
      role: "kepala_desa",
      is_active: true,
    },
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    throw new Error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
