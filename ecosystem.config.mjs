import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 3000;

const config = {
  apps: [
    {
      name: "aus.zonvoir.com",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      args: `start -p ${port}`,
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: port,
        HOSTNAME: "0.0.0.0",
      },
      // Server/app env vars (NEXT_PUBLIC_SITE_URL, CONSULTATION_API_URL,
      // CONSULTATION_SOURCE) are loaded automatically by Next.js from .env.local
      // or you can override them here under env.
      error_file: "./logs/pm2-error.log",
      out_file: "./logs/pm2-out.log",
      merge_logs: true,
      time: true,
    },
  ],
};

export default config;
