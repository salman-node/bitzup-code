// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

// export { prisma };

import {PrismaClient as GlobalPrismaClient} from '../../src/prisma/global/prisma/global-client';
import {PrismaClient as ShardPrismaClient} from '../../src/prisma/shard/prisma/shard-client';

export const globalPrisma = new GlobalPrismaClient(); // connects to bitzup_crypto_db
export const shardPrisma  = new ShardPrismaClient();

