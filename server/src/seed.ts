import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.challenge.createMany({
    data: [
      {
        title: 'Two Sum',
        description: 'Dado un array de enteros, retorna los índices de los dos números que suman el objetivo.',
        difficulty: 'Easy',
      },
      {
        title: 'Reverse String',
        description: 'Escribe una función que invierta una cadena de texto.',
        difficulty: 'Easy',
      },
      {
        title: 'Fibonacci',
        description: 'Retorna el número de Fibonacci en la posición n.',
        difficulty: 'Medium',
      },
    ],
  });
  console.log('Datos de ejemplo creados correctamente.');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());