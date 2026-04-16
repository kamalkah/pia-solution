import "server-only";

import mysql from "mysql2/promise";

declare global {
  var __piaMySqlPool: mysql.Pool | undefined;
}

function getRequiredEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function hasDatabaseConfig() {
  return Boolean(
    process.env.MYSQL_HOST &&
      process.env.MYSQL_USER &&
      process.env.MYSQL_DATABASE,
  );
}

export function getDb() {
  if (!global.__piaMySqlPool) {
    global.__piaMySqlPool = mysql.createPool({
      host: getRequiredEnv("MYSQL_HOST"),
      port: Number(process.env.MYSQL_PORT ?? 3306),
      user: getRequiredEnv("MYSQL_USER"),
      password: process.env.MYSQL_PASSWORD ?? "",
      database: getRequiredEnv("MYSQL_DATABASE"),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }

  return global.__piaMySqlPool;
}
