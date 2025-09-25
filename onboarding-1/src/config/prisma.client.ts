// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

// export { prisma };

import {PrismaClient as GlobalPrismaClient} from '../../src/prisma/global/prisma/global-client';
import {PrismaClient as ShardPrismaClient} from '../../src/prisma/shard/prisma/shard-client';

export const globalPrisma = new GlobalPrismaClient() as GlobalPrismaClient & {
  otp: typeof GlobalPrismaClient.prototype.otp;
  users: typeof GlobalPrismaClient.prototype.users;
  
};
export const shardPrisma  = new ShardPrismaClient() as ShardPrismaClient & {
  activity_logs: typeof ShardPrismaClient.prototype.activity_logs;

};
