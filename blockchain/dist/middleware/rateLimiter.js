"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApirateLimiter = exports.globalLimiter = void 0;
const express_rate_limit_1 = __importStar(require("express-rate-limit"));
const rate_limit_redis_1 = __importDefault(require("rate-limit-redis"));
const defaults_1 = __importDefault(require("../config/defaults"));
// import { verifyToken } from '../utility/utility.functions';
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const redisConnection_1 = require("../config/redisConnection");
redisConnection_1.redisClient.connect().then(() => {
    console.log('Connected to Redis');
}).catch((error) => {
    console.error('Error connecting to Redis:', error);
});
const createRateLimiter = (maxRequests, windowMs) => {
    console.log(`Creating rate limiter: maxRequests=${maxRequests}, windowMs=${windowMs}`);
    return (0, express_rate_limit_1.default)({
        windowMs,
        max: maxRequests,
        standardHeaders: true,
        legacyHeaders: false,
        store: new rate_limit_redis_1.default({
            sendCommand: (...args) => redisConnection_1.redisClient.sendCommand(args),
            prefix: 'ratelimit:',
        }),
        keyGenerator: (req) => {
            var _a;
            try {
                const token = (_a = req.headers.authorization) === null || _a === void 0 ? void 0 : _a.split(' ')[1];
                const ip = req.headers['x-real-ip'] || req.ip;
                if (token) {
                    console.log(`Token found for rate limiting: ${token}`);
                    const payload = jsonwebtoken_1.default.verify(token, defaults_1.default.jwtsecret);
                    if ((payload === null || payload === void 0 ? void 0 : payload.token_string) && typeof payload.token_string === 'string') {
                        return `user:${payload.token_string}`;
                    }
                }
                console.log("Token not found or invalid, falling back to IP for rate limiting");
                const ipKey = (0, express_rate_limit_1.ipKeyGenerator)(ip);
                console.log(`Rate limit key generated: ${ipKey} , method: ${req.method}, path: ${req.originalUrl}`);
                return `ip:${ipKey}`;
            }
            catch (err) {
                // In case token is invalid or verify fails, fallback to IP
                return `ip:${req.headers['x-real-ip'] || req.ip}`;
            }
        },
        handler: (req, res) => {
            const apiPath = req.originalUrl;
            const method = req.method;
            console.error(`🚫 Rate limit exceeded on ${method} ${apiPath}`);
            return res.status(200).json({
                status: '0',
                status_code: 200,
                message: 'Too many requests. Please try again later.',
            });
        },
    });
};
exports.globalLimiter = createRateLimiter(50, 60 * 1000); // 50 requests per minute
exports.ApirateLimiter = createRateLimiter(50, 60 * 1000); // 10 requests per minute
//# sourceMappingURL=rateLimiter.js.map