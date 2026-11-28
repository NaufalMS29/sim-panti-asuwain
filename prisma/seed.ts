import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const INITIAL_ROLES = [
  "Admin",
  "Pengurus Panti",
  "Anak Panti",
  "Donatur Tetap",
  "Donatur Tidak Tetap",
] as const;

function requireEnvironmentValue(name: string): string {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`Variabel environment ${name} wajib diisi untuk seeder.`);
  }
  return value;
}

async function seed() {
  const username = requireEnvironmentValue("ADMIN_BOOTSTRAP_USERNAME").trim();
  const email = requireEnvironmentValue("ADMIN_BOOTSTRAP_EMAIL")
    .trim()
    .toLowerCase();
  const password = requireEnvironmentValue("ADMIN_BOOTSTRAP_PASSWORD");

  if (username.length > 100) {
    throw new Error("ADMIN_BOOTSTRAP_USERNAME maksimal 100 karakter.");
  }
  if (email.length > 100) {
    throw new Error("ADMIN_BOOTSTRAP_EMAIL maksimal 100 karakter.");
  }
  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error(
      "ADMIN_BOOTSTRAP_PASSWORD maksimal 72 byte agar tidak terpotong oleh bcrypt.",
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.$transaction(async (tx) => {
    const rolesByName = new Map<string, number>();

    for (const nama_role of INITIAL_ROLES) {
      const role = await tx.roles.upsert({
        where: { nama_role },
        update: {},
        create: { nama_role },
      });
      rolesByName.set(nama_role, role.id_role);
    }

    const adminRoleId = rolesByName.get("Admin");
    if (!adminRoleId) {
      throw new Error("Role Admin gagal disiapkan.");
    }

    await tx.users.upsert({
      where: { username },
      update: { role_id: adminRoleId },
      create: {
        username,
        email,
        password: hashedPassword,
        role_id: adminRoleId,
      },
    });
  });
}

seed()
  .then(async () => {
    console.info("Seeder selesai: role awal dan akun Admin telah disiapkan.");
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    console.error("Seeder gagal:", error);
    await prisma.$disconnect();
    process.exitCode = 1;
  });
