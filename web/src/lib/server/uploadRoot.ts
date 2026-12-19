import "server-only";
import path from "node:path";

/**
 * The folder for files the website keeps itself (assignment submissions, message attachments, studio uploads).
 * WEB_UPLOAD_DIR moves it, for example onto a mounted disk. Where the folder cannot be written (Vercel's
 * deployed files are read-only) these features fail instead of losing files quietly: see docs/DEPLOYMENT.md.
 */
export const UPLOAD_ROOT = path.resolve(process.env.WEB_UPLOAD_DIR || path.join(process.cwd(), "data", "uploads"));
