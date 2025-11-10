import React from "react";
import { Participant, SortKey, SortOrder } from "../types";
import Button from "./Button";
import Modal from "./Modal";
import RegistrationForm from "./RegistrationForm";
import { sortParticipants } from "../utils/sort";

function SortIcon({ order }: { order: SortOrder }) {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
      {order === "asc" ? (
        <path d="M10 4l6 6H4l6-6z" fill="currentColor"></path>
      ) : (
        <path d="M10 16l-6-6h12l-6 6z" fill="currentColor"></path>
      )}
    </svg>
  );
}

type Props = {
  items: Participant[];
  searchQuery: string;
  onUpdate: (id: string, patch: Partial<Participant>) => void;
  onRemove: (id: string) => void;
};

export default function ParticipantsTable({ items, searchQuery, onUpdate, onRemove }: Props) {
  const [sortKey, setSortKey] = React.useState<SortKey>("name");
  const [sortOrder, setSortOrder] = React.useState<SortOrder>("asc");
  const [editId, setEditId] = React.useState<string | null>(null);
  const [deleteId, setDeleteId] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q ? items.filter((p) => p.name.toLowerCase().includes(q)) : items;
    return sortParticipants(list, sortKey, sortOrder);
  }, [items, searchQuery, sortKey, sortOrder]);

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortOrder("asc"); }
  }

  const currentEdit = items.find((p) => p.id === editId) || null;
  const currentDelete = items.find((p) => p.id === deleteId) || null;

  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th onClick={() => toggleSort("name")} style={{ cursor: "pointer" }}>
              Ім'я {sortKey === "name" && <SortIcon order={sortOrder} />}
            </th>
            <th>E-mail</th>
            <th onClick={() => toggleSort("dob")} style={{ cursor: "pointer" }}>
              Дата народження {sortKey === "dob" && <SortIcon order={sortOrder} />}
            </th>
            <th>Телефон</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.dob}</td>
              <td>{p.phone ?? "—"}</td>
              <td>
                <div className="actions">
                  <Button onClick={() => setEditId(p.id)} className="primary">Редагувати</Button>
                  <Button onClick={() => setDeleteId(p.id)} className="danger">Видалити</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal open={!!currentEdit} onClose={() => setEditId(null)} title="Редагування учасника">
        {currentEdit && (
          <RegistrationForm
            participants={items}
            initial={currentEdit}
            submitLabel="Оновити дані"
            onSubmit={(payload) => {
              onUpdate(currentEdit.id, payload);
              setEditId(null);
            }}
          />
        )}
      </Modal>

      <Modal open={!!currentDelete} onClose={() => setDeleteId(null)} title="Видалити учасника">
        {currentDelete && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              Ви дійсно бажаєте видалити учасника <b>{currentDelete.name}</b> ({currentDelete.email})?
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <Button onClick={() => setDeleteId(null)} className="ghost">Ні</Button>
              <Button className="danger" onClick={() => { onRemove(currentDelete.id); setDeleteId(null); }}>
                Так
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
