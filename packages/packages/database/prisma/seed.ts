import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Criar categorias
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Ferramentas Elétricas',
        slug: 'ferramentas-eletricas',
        description: 'Furadeiras, serras, lixadeiras e mais',
        order: 1,
        isActive: true
      }
    }),
    prisma.category.create({
      data: {
        name: 'Equipamentos de Construção',
        slug: 'equipamentos-construcao',
        description: 'Betoneiras, compactadores, geradores',
        order: 2,
        isActive: true
      }
    }),
    prisma.category.create({
      data: {
        name: 'Jardinagem',
        slug: 'jardinagem',
        description: 'Cortadores de grama, motosserras',
        order: 3,
        isActive: true
      }
    })
  ]);

  // Criar usuário Super Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const superAdmin = await prisma.user.create({
    data: {
      email: 'admin@prorentals.com',
      password: hashedPassword,
      name: 'Super Admin',
      role: 'SUPER_ADMIN'
    }
  });

  console.log('✅ Seed concluído!');
  console.log('📧 Login: admin@prorentals.com');
  console.log('🔑 Senha: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });