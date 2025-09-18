import CryptoJS from "crypto-js";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env")
});

export const encrypt = (text) => {
    const encrypted = CryptoJS.AES.encrypt(text, process.env.ENCRYPTION_KEY).toString();
    return encrypted;
};

export const decrypt = (text) => {
    const bytes = CryptoJS.AES.decrypt(text, '8e5bfdcfb13b59e08b0ceec9e398aedce1b3bdc92ef1d5941dcccf123e026c26');
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    return originalText;
};

//console.log(encrypt("VN6XwjhnctvdE8QcBw"));
//console.log(encrypt("5QiOl9dQWVPWI3szRU60dz6WChvFpNre2iuS"));
console.log(decrypt("U2FsdGVkX1/coMiABSCygrQRk0RC0cgd1ZH+ckZrhOg=="));
// console.log(decrypt("U2FsdGVkX1+PCDOLYYIVonXGraD9zwsSStz5vHQ1gWMsuqPuE2A4G/VZjH8Vn6QA+N51AeW1DLl8AocO8dA5pw=="));
