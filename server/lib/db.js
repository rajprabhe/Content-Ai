import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };

export const connecteDB = async () => {
    try {
        await prisma.$connect()
        console.log("Database connected succesfully")
    } catch (error) {
        console.log("Database connection error", error.message)
    }
}