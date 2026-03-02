import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import path from 'path';

// 1. Ruta absoluta a tu base de datos
const dbPath = path.join(process.cwd(), 'prisma', 'dev.db');

// 2. LA MAGIA DE PRISMA 7: Le pasamos un objeto con la propiedad "url"
const adapter = new PrismaBetterSqlite3({
  url: `file:${dbPath}`
});

// 3. El cliente ahora solo recibe el adapter
export const prisma = new PrismaClient({
  adapter
});