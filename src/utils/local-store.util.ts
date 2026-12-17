import fs from 'fs';
import path from 'path';

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_FILE = path.join(DATA_DIR, 'local-db.json');

type StoreSchema = Record<string, any>;

let cache: StoreSchema | null = null;

const readStore = (): StoreSchema => {
  if (cache) return cache;
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        cache = parsed;
        return cache!;
      }
    }
  } catch (err: any) {
    console.warn('Local fallback store read warning:', err?.message);
  }
  cache = {};
  return cache;
};

const writeStore = (data: StoreSchema) => {
  cache = data;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err: any) {
    console.warn('Local fallback store write warning:', err?.message);
  }
};

/**
 * Reads a named collection or document from the persistent local fallback store,
 * initializing it with `seedValue` if not yet stored.
 */
export const getLocalCollection = <T>(key: string, seedValue: T): T => {
  const store = readStore();
  if (store[key] === undefined) {
    store[key] = JSON.parse(JSON.stringify(seedValue));
    writeStore(store);
  }
  return store[key] as T;
};

/**
 * Writes an updated collection or document to the persistent local fallback store.
 */
export const setLocalCollection = <T>(key: string, value: T): T => {
  const store = readStore();
  store[key] = value;
  writeStore(store);
  return value;
};
