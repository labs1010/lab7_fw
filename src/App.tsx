import React from "react";
import { Participant, Winner } from "./types";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Button from "./components/Button";
import RegistrationForm from "./components/RegistrationForm";
import ParticipantsTable from "./components/ParticipantsTable";
import SearchBar from "./components/SearchBar";
import WinnersList from "./components/WinnersList";

export default function App() {
  const [participants, setParticipants] = useLocalStorage<Participant[]>("participants", []);
  const [winners, setWinners] = useLocalStorage<Winner[]>("winners", []);
  const [query, setQuery] = React.useState("");

  const addParticipant = (payload: Omit<Participant, "id">) => {
    const p: Participant = { id: crypto.randomUUID(), ...payload };
    setParticipants([p, ...participants]);
  };

  const updateParticipant = (id: string, patch: Partial<Participant>) => {
    setParticipants(participants.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const removeParticipant = (id: string) => {
    setParticipants(participants.filter((p) => p.id !== id));
    setWinners(winners.filter((w) => w.participantId !== id));
  };

  const pickWinner = () => {
    const chosenIds = new Set(winners.map((w) => w.participantId));
    const pool = participants.filter((p) => !chosenIds.has(p.id));
    if (pool.length === 0) return;
    const rnd = pool[Math.floor(Math.random() * pool.length)];
    setWinners([{ participantId: rnd.id, at: new Date().toISOString() }, ...winners]);
  };

  return (
    <div className="container">
      <h1>Лабораторна №7 (React)</h1>

      <div className="row" style={{ marginTop: 12 }}>
        <div className="card" style={{ flex: 1, minWidth: 320 }}>
          <h2>Реєстрація</h2>
          <RegistrationForm participants={participants} onSubmit={addParticipant} submitLabel="Додати учасника" />
        </div>

        <div className="card" style={{ flex: 1, minWidth: 320 }}>
          <h2>Переможці</h2>
          <div style={{ marginBottom: 8 }}>
            <Button className="primary" onClick={pickWinner}>Обрати переможця</Button>
          </div>
          <WinnersList winners={winners} participants={participants} />
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
          <h2>Таблиця учасників</h2>
          <SearchBar value={query} onChange={setQuery} />
        </div>
        <ParticipantsTable
          items={participants}
          searchQuery={query}
          onUpdate={updateParticipant}
          onRemove={removeParticipant}
        />
      </div>
    </div>
  );
}
