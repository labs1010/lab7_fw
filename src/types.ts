export type ID = string;

export interface Participant {
  id: ID;
  name: string;
  email: string;
  dob: string; // ISO YYYY-MM-DD
  phone?: string;
}

export interface Winner {
  participantId: ID;
  at: string; // ISO
}

export type SortKey = "name" | "dob";
export type SortOrder = "asc" | "desc";
