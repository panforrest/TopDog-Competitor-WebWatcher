import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(__dirname, '../data');

export function readStore(filename: string) {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export function writeStore(filename: string, data: any) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2));
}

export function appendToStore(filename: string, item: any) {
  const existing = readStore(filename);
  existing.push({ ...item, timestamp: new Date().toISOString() });
  writeStore(filename, existing);
}


