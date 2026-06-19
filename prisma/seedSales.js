import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Sembrando datos de ventas...');
  
  const salesData = [
    { month: 'Ene', sales: 4000, users: 120 },
    { month: 'Feb', sales: 3000, users: 150 },
    { month: 'Mar', sales: 2000, users: 180 },
    { month: 'Abr', sales: 2780, users: 210 },
    { month: 'May', sales: 1890, users: 240 },
    { month: 'Jun', sales: 2390, users: 270 },
    { month: 'Jul', sales: 3490, users: 300 },
    { month: 'Ago', sales: 4500, users: 340 },
    { month: 'Sep', sales: 5200, users: 380 },
    { month: 'Oct', sales: 4800, users: 420 },
    { month: 'Nov', sales: 6100, users: 460 },
    { month: 'Dic', sales: 7200, users: 500 },
  ];

  await prisma.sales.createMany({ data: salesData });
  console.log('✅ Datos de ventas sembrados exitosamente');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });