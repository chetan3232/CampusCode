import winston from "winston";
import path from "path";
import fs from "fs";

const logDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// Log levels as requested by the PRD
const customLevels = {
  levels: {
    critical: 0,
    error: 1,
    warning: 2,
    info: 3,
  },
  colors: {
    critical: "red bold",
    error: "red",
    warning: "yellow",
    info: "green",
  }
};

winston.addColors(customLevels.colors);

const format = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss:ms" }),
  winston.format.errors({ stack: true }),
  winston.format.printf(
    (info) => `[${info.timestamp}] [${info.level.toUpperCase()}]: ${info.message}${info.stack ? `\n${info.stack}` : ""}`
  )
);

const transports = [
  new winston.transports.Console({
    level: "info",
    format: winston.format.combine(
      winston.format.colorize({ all: true }),
      winston.format.printf(
        (info) => `[${info.timestamp}] [${info.level}]: ${info.message}${info.stack ? `\n${info.stack}` : ""}`
      )
    ),
  }),
  new winston.transports.File({
    filename: path.join(logDir, "error.log"),
    level: "error",
  }),
  new winston.transports.File({ 
    filename: path.join(logDir, "combined.log"),
    level: "info"
  }),
];

const logger = winston.createLogger({
  levels: customLevels.levels,
  level: "info",
  format,
  transports,
}) as winston.Logger & {
  critical: (message: string, ...meta: any[]) => winston.Logger;
  error: (message: string, ...meta: any[]) => winston.Logger;
  warning: (message: string, ...meta: any[]) => winston.Logger;
  info: (message: string, ...meta: any[]) => winston.Logger;
};

export default logger;
