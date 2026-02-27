import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpa todas as tabelas (em ordem de dependência)
  console.log('🗑️  Limpando banco de dados...');
  await prisma.sale.deleteMany();
  await prisma.client.deleteMany();
  await prisma.product.deleteMany();
  await prisma.productCategory.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.collaborator.deleteMany();
  await prisma.organizationAdmin.deleteMany();
  await prisma.passwordRecovery.deleteMany();
  await prisma.organization.deleteMany();

  console.log('✅ Banco de dados limpo!');

  // Cria a organização Master
  console.log('🏢 Criando organização Master...');
  const organization = await prisma.organization.create({
    data: {
      name: 'PayHub Master',
      address: 'Endereço da Empresa Master',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '00000-000',
    },
  });

  console.log(`✅ Organização criada: ${organization.name} (ID: ${organization.id})`);

  // Cria o usuário Master
  console.log('👤 Criando usuário Master...');
  const masterPassword = 'master123'; // Senha padrão - altere em produção!
  const hashedPassword = await bcrypt.hash(masterPassword, 10);

  const master = await prisma.organizationAdmin.create({
    data: {
      organizationId: organization.id,
      fullName: 'Master Admin',
      email: 'master@payhub.com',
      hashedPassword,
      role: UserRole.MASTER,
    },
  });

  console.log(`✅ Usuário Master criado:`);
  console.log(`   Email: ${master.email}`);
  console.log(`   Senha: ${masterPassword}`);
  console.log(`   ID: ${master.id}`);
  console.log(`   Organização: ${organization.name}`);

  console.log('\n🎉 Seed concluído com sucesso!');
  console.log('\n📝 Credenciais de acesso:');
  console.log(`   Email: ${master.email}`);
  console.log(`   Senha: ${masterPassword}`);
  console.log(`   Organization ID: ${organization.id}`);
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
