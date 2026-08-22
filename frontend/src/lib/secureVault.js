import { openDB } from 'idb';

const DB_NAME = 'verix-secure-vault';
const STORE = 'vault';
const RECORD = 'encrypted-record';

async function db() {
  return openDB(DB_NAME, 1, { upgrade(database) { if (!database.objectStoreNames.contains(STORE)) database.createObjectStore(STORE); } });
}

const enc = new TextEncoder();
const dec = new TextDecoder();

async function deriveKey(passphrase, salt) {
  const material = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 310000, hash: 'SHA-256' }, material, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

function bytesToB64(bytes) { let s=''; bytes.forEach(b=>s+=String.fromCharCode(b)); return btoa(s); }
function b64ToBytes(value) { return Uint8Array.from(atob(value), c=>c.charCodeAt(0)); }

export async function saveVault(passphrase, credentials) {
  if (!passphrase || passphrase.length < 10) throw new Error('Use a vault passphrase of at least 10 characters.');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);
  const plaintext = enc.encode(JSON.stringify({ credentials, updatedAt: new Date().toISOString() }));
  const ciphertext = await crypto.subtle.encrypt({ name:'AES-GCM', iv }, key, plaintext);
  const record = { version:1, salt:bytesToB64(salt), iv:bytesToB64(iv), ciphertext:bytesToB64(new Uint8Array(ciphertext)) };
  const database = await db(); await database.put(STORE, record, RECORD); return true;
}

export async function loadVault(passphrase) {
  const database = await db(); const record = await database.get(STORE, RECORD);
  if (!record) return null;
  try {
    const key = await deriveKey(passphrase, b64ToBytes(record.salt));
    const plaintext = await crypto.subtle.decrypt({ name:'AES-GCM', iv:b64ToBytes(record.iv) }, key, b64ToBytes(record.ciphertext));
    return JSON.parse(dec.decode(plaintext));
  } catch { throw new Error('Vault could not be unlocked. Check the passphrase.'); }
}

export async function hasVault() { const database = await db(); return Boolean(await database.get(STORE, RECORD)); }
export async function clearVault() { const database = await db(); await database.delete(STORE, RECORD); }
