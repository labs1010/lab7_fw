import { Participant, SortKey, SortOrder } from "../types";

export function sortParticipants(
  items: Participant[],
  key: SortKey,
  order: SortOrder = "asc",
) {
  const dir = order === "asc" ? 1 : -1;
  const sorted = [...items].sort((a, b) => {
    if (key === "name") {
      const ai = a.name.toLowerCase();
      const bi = b.name.toLowerCase();
      if (ai < bi) return -1 * dir;
      if (ai > bi) return 1 * dir;
      return 0;
    }
    // dob
    const ad = a.dob ?? "";
    const bd = b.dob ?? "";
    if (ad < bd) return -1 * dir;
    if (ad > bd) return 1 * dir;
    return 0;
  });
  return sorted;
}
