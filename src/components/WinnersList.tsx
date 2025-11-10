import React from "react";
import { Participant, Winner } from "../types";

function WinnerItem({ participant, winner }: { participant: Participant; winner: Winner }) {
  return (
    <li>
      <strong>{participant.name}</strong> — {participant.email} <em>({new Date(winner.at).toLocaleString()})</em>
    </li>
  );
}

export default function WinnersList({
  winners,
  participants,
}: {
  winners: Winner[];
  participants: Participant[];
}) {
  if (winners.length === 0) return <div>Переможців ще немає.</div>;
  return (
    <ul style={{ margin: 0, paddingLeft: 18 }}>
      {winners.map((w) => {
        const p = participants.find((x) => x.id == w.participantId);
        if (!p) return null;
        return <WinnerItem key={w.participantId + w.at} participant={p} winner={w} />;
      })}
    </ul>
  );
}
