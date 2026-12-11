import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "@/config/env";

// Node gives each address only 250ms to accept a TCP connection before it
// moves to the next one, then fails with ETIMEDOUT. From India, a round trip
// to Neon in us-east-1 takes longer than that, so every query failed in
// local dev. Allow 2s per address instead.
setDefaultAutoSelectFamilyAttemptTimeout(2000);

// Prevents exhausting DB connections from Next.js hot-reload creating a new
// PrismaClient on every module reload in development.
//
// The cached client is tied to the DATABASE_URL it was built with. If .env
// changes while `next dev` is running, the old client would keep dialing the
// old database (ECONNREFUSED on every query), so build a fresh one instead.
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  prismaUrl?: string;
};

function createPrismaClient() {
  const adapter = new PrismaPg({
    connectionString: env.DATABASE_URL,
    // Fail a stuck connection attempt after 15s (covers a Neon cold start)
    // instead of hanging the request forever.
    connectionTimeoutMillis: 15_000,
    keepAlive: true,
  });
  return new PrismaClient({
    adapter,
    log: env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

const cached =
  globalForPrisma.prismaUrl === env.DATABASE_URL ? globalForPrisma.prisma : undefined;
if (globalForPrisma.prisma && !cached) {
  void globalForPrisma.prisma.$disconnect().catch(() => {});
}

export const prisma = cached ?? createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
  globalForPrisma.prismaUrl = env.DATABASE_URL;
}
