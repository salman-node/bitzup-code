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
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = __importStar(require("dotenv"));
dotenv.config();
exports.default = {
    port: 4004,
    saltworkFactor: 10,
    jwtsecret: process.env.JWT_SECRET || "",
    jwtExp: '15d',
    ICON_URL1: process.env.ICON_URL1 || "https://bitzupicons.blr1.cdn.digitaloceanspaces.com/",
    ICON_URL: process.env.ICON_URL || "https://bitzupicons.blr1.cdn.digitaloceanspaces.com/",
    BASE_URL: process.env.APP_ENV === 'development'
        ? 'http://localhost:4004'
        : 'http://localhost:4004',
    zoho_token: process.env.ZOHO_TOKEN,
    zepto_url: 'https://api.zeptomail.in/v1.1/email',
    HTTP_BAD_REQUEST: 400,
    HTTP_UNAUTHORISED: 401,
    HTTP_FORBIDDEN: 403,
    HTTP_NOTFOUND: 404,
    HTTP_SERVER_ERROR: 500,
    HTTP_SUCCESS: 200,
    HTTP_SUCCESSFULLY_CREATED: 201,
    Wallet_server_getAddress_url: process.env.Wallet_server_getAddress_url || '',
    wallet_server_token: process.env.wallet_server_token,
    //redis connection details
    REDIS_HOST: process.env.REDIS_HOST,
    REDIS_PORT: 18514,
    REDIS_USER: process.env.REDIS_USER || 'default',
    REDIS_AUTH: process.env.REDIS_AUTH,
};
//# sourceMappingURL=defaults.js.map