import crypto from 'crypto';

const SCRYPT_KEYLEN = 64;

/**
 * Hashes a plaintext password using scrypt with a random 16-byte salt.
 */
export const hashPassword = (password: string): string => {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, SCRYPT_KEYLEN).toString('hex');
  return `${salt}:${derivedKey}`;
};

/**
 * Verifies a plaintext password against a stored salt:hash string.
 */
export const verifyPassword = (password: string, storedHash: string): boolean => {
  if (!password || !storedHash) {
    return false;
  }

  try {
    if (storedHash.includes(':')) {
      const [salt, keyHex] = storedHash.split(':');
      if (!salt || !keyHex) return false;

      const expectedBuffer = Buffer.from(keyHex, 'hex');
      const derivedBuffer = crypto.scryptSync(password, salt, expectedBuffer.length);
      if (derivedBuffer.length !== expectedBuffer.length) {
        return false;
      }
      return crypto.timingSafeEqual(derivedBuffer, expectedBuffer);
    }

    // Legacy fallback for un-salted SHA-256 hex digests if any exist
    if (/^[a-f0-9]{64}$/i.test(storedHash)) {
      const sha = crypto.createHash('sha256').update(password).digest();
      const expected = Buffer.from(storedHash, 'hex');
      return sha.length === expected.length && crypto.timingSafeEqual(sha, expected);
    }

    return false;
  } catch {
    return false;
  }
};
