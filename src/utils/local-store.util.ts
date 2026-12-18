import fs from 'fs';
import path from 'path';

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_FILE = path.join(DATA_DIR, 'local-db.json');

type StoreMap = Record<string, unknown>;

const readStore = (): StoreMap => {
  try {
    if (!fs.existsSync(STORE_FILE)) {
      return {};
    }
    const raw = fs.readFileSync(STORE_FILE, 'utf8').trim();
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as StoreMap) : {};
  } catch (err: any) {
    console.warn('Local store read warning:', err?.message || err);
    return {};
  }
};

const writeStore = (store: StoreMap): void => {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpFile = `${STORE_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpFile, STORE_FILE);
  } catch (err: any) {
    console.warn('Local store write warning:', err?.message || err);
  }
};

const cloneValue = <T>(value: T): T => {
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return value;
  }
};

/**
 * Reads a persisted collection/object from .data/local-db.json, returning defaultValue if missing.
 */
export const getLocalCollection = <T>(key: string, defaultValue: T): T => {
  const store = readStore();
  if (Object.prototype.hasOwnProperty.call(store, key) && store[key] !== undefined) {
    return cloneValue(store[key] as T);
  }
  return cloneValue(defaultValue);
};

/**
 * Persists a collection/object under the given key in .data/local-db.json.
 */
export const setLocalCollection = <T>(key: string, data: T): void => {
  const store = readStore();
  store[key] = cloneValue(data);
  writeStore(store);
};
