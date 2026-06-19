const { PrismaClient } = require('@prisma/client'); 
const prisma = new PrismaClient(); 
 
async function main() { 
  console.log('?? Sembrando usuarios de prueba...'); 
 
  await prisma.user.createMany({ 
    data: [ 
      { name: 'Jos‚ P‚rez', email: 'jose@empresa.com', password: '123456', role: 'Admin', status: 'Activo' }, 
      { name: 'Mar¡a Garc¡a', email: 'maria@empresa.com', password: '123456', role: 'User', status: 'Activo' }, 
      { name: 'Carlos L¢pez', email: 'carlos@empresa.com', password: '123456', role: 'Editor', status: 'Inactivo' }, 
      { name: 'Ana Mart¡nez', email: 'ana@empresa.com', password: '123456', role: 'User', status: 'Activo' }, 
      { name: 'Luis Rodr¡guez', email: 'luis@empresa.com', password: '123456', role: 'Admin', status: 'Pendiente' }, 
    ] 
  }); 
 
  console.log('? Usuarios creados exitosamente'); 
} 
 
main() 
  .catch((e) =
    console.error(e); 
    process.exit(1); 
  }) 
  .finally(async () =
    await prisma.$disconnect(); 
  }); 
