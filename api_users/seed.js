
import { PrismaClient } from './generated/prisma/index.js';

const prisma = new PrismaClient();

async function main() {
    try {
        const user = await prisma.user.create({
            data: {
                name: 'Convidado Especial',
                email: 'convidado@exemplo.com',
                age: '25',
                password: 'GUEST2025'
            },
        });
        console.log('User created:', user);
    } catch (e) {
        if (e.code === 'P2002') {
            console.log('User already exists');
        } else {
            console.error(e);
        }
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
