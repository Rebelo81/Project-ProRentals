const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed...");

  // Criar categorias
  await prisma.category.createMany({
    data: [
      {
        name: "Ferramentas Elétricas",
        slug: "ferramentas-eletricas",
        description: "Furadeiras, serras, lixadeiras",
        order: 1
      },
      {
        name: "Equipamentos de Construção",
        slug: "equipamentos-construcao",
        description: "Betoneiras, compactadores",
        order: 2
      }
    ],
    skipDuplicates: true
  });

  // Criar usuário admin
  const hashedPassword = await bcrypt.hash("admin123", 10);
  
  const admin = await prisma.user.upsert({
    where: { email: "admin@prorentals.com" },
    update: {},
    create: {
      email: "admin@prorentals.com",
      password: hashedPassword,
      name: "Super Admin",
      role: "SUPER_ADMIN"
    }
  });

  console.log("✅ Seed concluído!");
  console.log("📧 Login: admin@prorentals.com");
  console.log("🔑 Senha: admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
