import React from "react";
import { Participant, Winner } from "../types";

export default function WinnerCard({ participant, winner }: { participant: Participant; winner: Winner }) {
  const date = new Date(winner.at).toLocaleString();
  return (
    <div className="card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontWeight: 700 }}>{participant.name}</div>
        <div className="badge"><span>email</span> {participant.email}</div>
      </div>
      <div className="badge">обрано: {date}</div>
    </div>
  );
}
