import "dotenv/config";

function mustGet(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

export const env = {
  // App
  PORT: Number(process.env.PORT ?? 8000),
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? "http://localhost:5173",

  // Database
  DATABASE_URL: mustGet("DATABASE_URL"),

  // JWT
  JWT_ACCESS_SECRET: mustGet("JWT_ACCESS_SECRET"),
  JWT_REFRESH_SECRET: mustGet("JWT_REFRESH_SECRET"),

  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN ?? "45m",
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN ?? "1d",

  // Uploads
  UPLOAD_DIR: process.env.UPLOAD_DIR ?? "uploads",

  // Google
  GOOGLE_CLIENT_ID: mustGet("GOOGLE_CLIENT_ID"),
};
