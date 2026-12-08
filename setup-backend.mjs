import {
    copyFileSync,
    existsSync,
    mkdirSync,
    readFileSync,
    writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const backend = resolve(root, "backend");
const envFile = resolve(backend, ".env");
const envExample = resolve(backend, ".env.example");
const databaseDir = resolve(backend, "database");
const databaseFile = resolve(databaseDir, "database.sqlite");

function run(command, args) {
    const result = spawnSync(command, args, {
        cwd: backend,
        stdio: "inherit",
        shell: process.platform === "win32",
    });

    if (result.error) throw result.error;
    if (result.status !== 0) {
        process.exit(result.status ?? 1);
    }
}

if (!existsSync(envFile)) {
    copyFileSync(envExample, envFile);
    console.log("Created backend/.env from .env.example");
}

mkdirSync(databaseDir, { recursive: true });

if (!existsSync(databaseFile)) {
    writeFileSync(databaseFile, "");
    console.log("Created SQLite database");
}

const env = readFileSync(envFile, "utf8");
const appKey = env
    .match(/^APP_KEY\s*=\s*(.*)$/m)?.[1]
    ?.trim()
    .replace(/^["']|["']$/g, "");

if (!appKey) {
    run("php", ["artisan", "key:generate", "--force"]);
}

run("php", ["artisan", "migrate", "--seed"]);
