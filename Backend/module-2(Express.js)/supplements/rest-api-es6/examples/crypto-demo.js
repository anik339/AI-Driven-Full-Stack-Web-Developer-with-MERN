import { randomBytes, createCipheriv, createDecipheriv, scryptSync } from 'node:crypto';
import assert from 'node:assert/strict';

// Teaching example: randomly generated key, unique IV per message and authenticated encryption.
const key = randomBytes(32);
const iv = randomBytes(12);
const original = 'Learning encryption';
const cipher = createCipheriv('aes-256-gcm', key, iv);
const encrypted = Buffer.concat([cipher.update(original, 'utf8'), cipher.final()]);
const tag = cipher.getAuthTag();
const decipher = createDecipheriv('aes-256-gcm', key, iv);
decipher.setAuthTag(tag);
const decoded = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8');
assert.equal(decoded, original);
console.log('Encryption/decryption round trip:', decoded);

// Password hashing is one-way. Salt is unique; never store the cleartext password.
const salt = randomBytes(16);
const digest = scryptSync('demo-only-password', salt, 64);
console.log('Password hash length:', digest.length, 'bytes (demo only)');
