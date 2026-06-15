import * as crypto from 'crypto';
import { config } from 'dotenv';

config();

const SECRET_KEY = process.env.USERNAME_HMAC_SECRET || 'change-this-secret-key';
const CHECKSUM_BYTES = 4;
const RANDOM_BITS = 24;
const TIMESTAMP_SHIFT = RANDOM_BITS;

function toBase36(num: number): string {
  return num.toString(36);
}

function fromBase36(str: string): number {
  return parseInt(str, 36);
}

function generatePayloadNumber(): number {
  const timestamp = Date.now();
  const random = crypto.randomInt(0, Math.pow(2, RANDOM_BITS));
  return (timestamp << TIMESTAMP_SHIFT) | random;
}

function generateChecksum(payloadNumber: number): string {
  const message = payloadNumber.toString();
  const hmac = crypto.createHmac('sha256', SECRET_KEY);
  hmac.update(message);
  const hash = hmac.digest();
  const checksumBytes = hash.subarray(0, CHECKSUM_BYTES);
  const checksumNumber = checksumBytes.readUInt32BE(0);
  return toBase36(checksumNumber);
}

export function generateUsername(): string {
  const payload = generatePayloadNumber();
  const payloadBase36 = toBase36(payload);
  const checksum = generateChecksum(payload);
  return `${payloadBase36}-${checksum}`;
}

export function validateUsername(username: string): number | null {
  const parts = username.split('-');
  if (parts.length !== 2) return null;

  const [payloadBase36, checksumInput] = parts;
  let payloadNumber: number;
  try {
    payloadNumber = fromBase36(payloadBase36);
    if (isNaN(payloadNumber)) return null;
  } catch {
    return null;
  }

  const expectedChecksum = generateChecksum(payloadNumber);
  if (expectedChecksum !== checksumInput) return null;

  return payloadNumber;
}

export function extractTimestamp(payloadNumber: number): number {
  return payloadNumber >>> TIMESTAMP_SHIFT;
}

export function isUsernameExpired(
  payloadNumber: number,
  maxAgeMs: number = 30 * 24 * 60 * 60 * 1000,
): boolean {
  const timestamp = extractTimestamp(payloadNumber);
  return Date.now() - timestamp > maxAgeMs;
}
