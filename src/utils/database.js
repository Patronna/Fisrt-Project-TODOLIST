"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
const config_1 = require("../../environnement/config");
dotenv_1.default.config();
const dbConfig = config_1.config.db;
const pool = new pg_1.Pool(dbConfig);
pool
    .connect()
    .then(() => console.log("Connected to the database successfully"))
    .catch((err) => console.error("Database connection error:", err));
exports.default = pool;
//# sourceMappingURL=database.js.map