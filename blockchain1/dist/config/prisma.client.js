"use strict";
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();
Object.defineProperty(exports, "__esModule", { value: true });
exports.shardPrisma = exports.globalPrisma = void 0;
// export { prisma };
const global_client_1 = require("../../src/prisma/global/prisma/global-client");
const shard_client_1 = require("../../src/prisma/shard/prisma/shard-client");
exports.globalPrisma = new global_client_1.PrismaClient(); // connects to bitzup_crypto_db
exports.shardPrisma = new shard_client_1.PrismaClient();
//# sourceMappingURL=prisma.client.js.map