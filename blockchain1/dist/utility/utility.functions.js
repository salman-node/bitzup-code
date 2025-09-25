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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateUniqueId = exports.sendNotification = exports.getClientInfo = exports.verifyOtp = exports.sendOTPVerificationEmail = exports.checkPassword = exports.checkOtp = exports.verifyToken = exports.stringifyBigInts = exports.getToken = void 0;
exports.validateIntegerStringOnly = validateIntegerStringOnly;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = require("crypto");
const defaults_1 = __importDefault(require("../config/defaults"));
const prisma_client_1 = require("../config/prisma.client");
const mail_function_1 = __importDefault(require("./mail.function"));
const admin = __importStar(require("firebase-admin"));
const dotenv = require('dotenv');
;
const activity_logs_1 = require("./activity.logs");
const uuid_1 = require("uuid");
const joi_1 = __importDefault(require("joi"));
dotenv.config();
/*----- Generate token -----*/
const getToken = (user_id) => __awaiter(void 0, void 0, void 0, function* () {
    if (!defaults_1.default.jwtsecret) {
        throw new Error('JWT secret is not defined in the configuration.');
    }
    return jsonwebtoken_1.default.sign({ user_id: user_id }, defaults_1.default.jwtsecret, {
        expiresIn: defaults_1.default.jwtExp,
    });
});
exports.getToken = getToken;
const stringifyBigInts = (obj) => {
    return JSON.parse(JSON.stringify(obj, (_key, value) => typeof value === 'bigint' ? value.toString() : value));
};
exports.stringifyBigInts = stringifyBigInts;
const verifyToken = (token) => __awaiter(void 0, void 0, void 0, function* () {
    if (!defaults_1.default.jwtsecret) {
        throw new Error('JWT secret is not defined in the configuration.');
    }
    return new Promise((resolve, reject) => {
        jsonwebtoken_1.default.verify(token, defaults_1.default.jwtsecret, (err, decoded) => {
            if (err) {
                if (err.name === 'TokenExpiredError') {
                    console.log('Token expired');
                    return reject(new Error('Session expired, please login again.'));
                }
                else if (err.name === 'JsonWebTokenError') {
                    return reject(new Error('Invalid token signature.'));
                }
                else {
                    return reject(err);
                }
            }
            if (typeof decoded === 'string' || !decoded) {
                return reject(new Error('Invalid token payload.'));
            }
            return resolve(decoded);
        });
    });
});
exports.verifyToken = verifyToken;
/*----- Check OTP -----*/
const checkOtp = (otp, hashedOTP) => {
    return new Promise((resolve, reject) => {
        bcrypt_1.default.compare(otp, hashedOTP, (err, validOTP) => {
            if (err) {
                reject(err);
            }
            console.log("in check otp: ", validOTP);
            resolve(validOTP);
        });
    });
};
exports.checkOtp = checkOtp;
/*----- Check password -----*/
const checkPassword = (password, passwordHash) => __awaiter(void 0, void 0, void 0, function* () {
    return new Promise((resolve, reject) => {
        bcrypt_1.default.compare(password, passwordHash, (err, same) => {
            if (err) {
                reject(err);
            }
            resolve(same);
        });
    });
});
exports.checkPassword = checkPassword;
/*----- Send General OTP -----*/
// export const sendGeneralOTP = async (
//   email: string,
//   subject: string,
//   client_info: IClientInfo | undefined,
//   user_id:string
// ) => {
//   try {
//     // const randomOTP = `${Math.floor(100000 + Math.random() * 900000)}`;
//     const randomOTP = randomBytes(3).toString('hex');
//     const hashedOTP = await bcrypt.hash(randomOTP, config.saltworkFactor);
//     // storing hashed OTP to db
//     await prisma.otp.create({
//       data: {
//         user_id,
//         otp: hashedOTP,
//         createdAt: Date.now(),
//         expiresAt: Date.now() + 300000,
//       },
//     });
//     // sending OTP mail
//     await sendOTPEmail(email, subject, randomOTP, client_info);
//   } catch (err) {
//     console.log((err as Error).message);
//   }
// };
/*----- Send OTP Verification Email -----*/
const sendOTPVerificationEmail = (email, 
// client_info: IClientInfo | undefined,
user_id, anti_phishing_code) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // const userOtpRecord = await prisma.otp.findFirst({
        //   where: { user_id: user_id },
        // })
        // if (userOtpRecord) {
        //   // user otp record exist
        //   const expiresAt = userOtpRecord.expiresAt;
        //   if (Number(expiresAt) > Date.now()) {
        //     // user otp has not expired
        //     return {
        //       verified: false,
        //       msg: 'OTP already sent. Please check your email.',
        //     };
        //   } else {
        //     // user otp has expired
        //     await prisma.otp.deleteMany({ where: { user_id:user_id } });
        //   }
        // }
        // const randomOTP = `${Math.floor(100000 + Math.random() * 900000)}`;
        const randomOTP = (0, crypto_1.randomBytes)(3).toString('hex');
        const hashedOTP = yield bcrypt_1.default.hash(randomOTP, defaults_1.default.saltworkFactor);
        // storing hashed OTP to db
        yield prisma_client_1.globalPrisma.otp.create({
            data: {
                user_id: user_id,
                otp: hashedOTP,
                createdAt: Date.now(),
                expiresAt: Date.now() + 300000,
            },
        });
        // sending mail
        yield (0, mail_function_1.default)(email, randomOTP, anti_phishing_code);
    }
    catch (err) {
        console.log(err.message);
    }
});
exports.sendOTPVerificationEmail = sendOTPVerificationEmail;
function validateIntegerStringOnly(value) {
    const schema = joi_1.default.string()
        .pattern(/^(?!.*e).*$/i, { name: "no scientific notation" }) // reject e/E
        .pattern(/^[0-9]+$/, { name: "integer only" }) // only digits
        .required();
    const { error } = schema.validate(value);
    return error !== null && error !== void 0 ? error : null;
}
/*----- Verify OTP -----*/
const verifyOtp = (user_id, otp) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Check OTP
        const userOtpRecord = yield prisma_client_1.globalPrisma.otp.findFirst({
            where: { user_id: user_id },
            orderBy: { id: 'desc' }
        });
        if (!userOtpRecord) {
            return {
                verified: false,
                msg: `Invalid otp.`,
            };
        }
        // user otp record exist
        const expiresAt = userOtpRecord.expiresAt;
        const hashedOTP = userOtpRecord.otp;
        console.log('expiresAt', Number(expiresAt), 'now', Date.now());
        if (Number(expiresAt) < Date.now()) {
            // user otp has expired
            yield prisma_client_1.globalPrisma.otp.deleteMany({ where: { user_id: user_id } });
            return {
                verified: false,
                msg: 'OTP has expired. Please please sign up or log in again.',
            };
        }
        else {
            const validOTP = yield (0, exports.checkOtp)(otp, hashedOTP);
            console.log('in verify otp', validOTP);
            if (!validOTP) {
                // supplied otp is wrong
                return {
                    verified: false,
                    msg: "Invalid OTP",
                };
            }
            else {
                // success
                yield prisma_client_1.globalPrisma.otp.deleteMany({ where: { user_id: user_id } });
                return {
                    verified: true,
                    msg: 'User Account verified successfully',
                };
            }
        }
    }
    catch (err) {
        console.log(err.message);
    }
});
exports.verifyOtp = verifyOtp;
/*------ Get Client Information ------*/
const getClientInfo = (ip, device_type, device_info) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const location = yield (0, activity_logs_1.getIplocation)(ip);
        // client object
        const client_obj = {
            ip: ip,
            location: location,
            device_type: device_type,
            device_info: device_info,
        };
        return client_obj;
    }
    catch (err) {
        console.log(err.message);
    }
});
exports.getClientInfo = getClientInfo;
/*------- Send Notifications --------*/
const sendNotification = (fcm_token, title, body) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!admin.apps.length) {
            const serviceAccount = {
                type: process.env.FIREBASE_TYPE || '',
                project_id: process.env.FIREBASE_PROJECT_ID || '',
                private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID || '',
                private_key: (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
                client_email: process.env.FIREBASE_CLIENT_EMAIL || '',
                client_id: process.env.FIREBASE_CLIENT_ID || '',
                auth_uri: process.env.FIREBASE_AUTH_URI || '',
                token_uri: process.env.FIREBASE_TOKEN_URI || '',
                auth_provider_x509_cert_url: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL || '',
                client_x509_cert_url: process.env.FIREBASE_CLIENT_X509_CERT_URL || '',
                universe_domain: 'googleapis.com',
            };
            admin.initializeApp({
                credential: admin.credential.cert(Object(serviceAccount)),
            });
        }
        // Check if FCM token is provided
        if (!fcm_token) {
            console.log('Fcm token is not provided');
        }
        // Send the notification using the FCM token
        const response = yield admin.messaging().send({
            token: fcm_token,
            notification: {
                title,
                body,
            },
            // data: {
            //   click_action: 'YOUR_ACTION',
            // },
        });
        // Handle the response
        console.log('Notification sent:', response);
        return {
            verified: true,
            msg: "Notification sent",
        };
    }
    catch (error) {
        console.log('Error in Sending Notifications: ', error, error.message);
        // return {
        //   verified: false,
        //   msg: (error as Error).message,
        // };
    }
});
exports.sendNotification = sendNotification;
const generateUniqueId = (prefix, length) => __awaiter(void 0, void 0, void 0, function* () {
    let uuid = (0, uuid_1.v4)().replace(/-/g, "");
    let uuidLength = length - prefix.length;
    let trimmedUuid = uuid.substring(0, uuidLength);
    return (prefix + trimmedUuid).toUpperCase();
});
exports.generateUniqueId = generateUniqueId;
//# sourceMappingURL=utility.functions.js.map