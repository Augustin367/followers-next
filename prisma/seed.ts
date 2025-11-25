import { prisma } from '../src/lib/prisma'

async function main() {
    const allProducts = await prisma.product.findMany();
    console.log('All products:', JSON.stringify(allProducts, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })