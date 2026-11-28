import { MongoClient, Db } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  // eslint-disable-next-line no-var
  var _portfolioIndexesEnsured: boolean | undefined;
}

export const DEFAULT_DB_NAME = process.env.MONGODB_DB_NAME?.trim() || "portfolio";
export const DEFAULT_COLLECTION_NAME =
  process.env.MONGODB_COLLECTION_NAME?.trim() || "portfolio";

export interface ContactSubmissionDocument {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  submissionHash: string;
  emailStatus: "pending" | "sent" | "failed";
  emailError: string | null;
  emailProviderId: string | null;
  retryCount: number;
  createdAt: Date;
  updatedAt: Date;
  sentAt: Date | null;
}

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export function validateContactDocument(doc: ContactSubmissionDocument): void {
  if (!doc.fullName || doc.fullName.length < 2 || doc.fullName.length > 120) {
    throw new Error("Invalid contact document: fullName out of bounds.");
  }
  if (!doc.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(doc.email)) {
    throw new Error("Invalid contact document: invalid email.");
  }
  if (!doc.subject || doc.subject.length < 3 || doc.subject.length > 200) {
    throw new Error("Invalid contact document: subject out of bounds.");
  }
  if (!doc.message || doc.message.length < 10 || doc.message.length > 4000) {
    throw new Error("Invalid contact document: message out of bounds.");
  }
}

async function ensurePortfolioIndexes(db: Db): Promise<void> {
  if (global._portfolioIndexesEnsured) return;
  const col = db.collection(DEFAULT_COLLECTION_NAME);
  await Promise.all([
    col.createIndex({ submissionHash: 1, createdAt: -1 }),
    col.createIndex({ emailStatus: 1, retryCount: 1 }),
    col.createIndex({ createdAt: -1 }),
  ]);
  global._portfolioIndexesEnsured = true;
}

export async function getMongoDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI is not configured in environment variables.");
  }

  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    // Clear cached promise on failure so subsequent requests can reconnect
    global._mongoClientPromise = client.connect().catch((err) => {
      global._mongoClientPromise = undefined;
      throw err;
    });
  }

  const client = await global._mongoClientPromise;
  const db = client.db(DEFAULT_DB_NAME);
  await ensurePortfolioIndexes(db);
  return db;
}

export async function pingMongoDb(): Promise<{ ok: boolean; error?: string }> {
  if (!isMongoConfigured()) {
    return { ok: false, error: "MONGODB_URI not configured." };
  }
  try {
    const db = await getMongoDb();
    await db.command({ ping: 1 });
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "MongoDB ping failed.",
    };
  }
}
