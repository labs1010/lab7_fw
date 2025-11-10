import { Participant } from "../types";

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isEmailUnique(email: string, list: Participant[], exceptId?: string) {
  const norm = email.trim().toLowerCase();
  return !list.some((p) => p.email.trim().toLowerCase() === norm && p.id !== exceptId);
}

export function required(value: string) {
  return value.trim().length > 0;
}
