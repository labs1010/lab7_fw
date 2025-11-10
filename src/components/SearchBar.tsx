import React from "react";
import TextField from "./TextField";

export default function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ minWidth: 280 }}>
      <TextField
        label="Пошук за ім'ям"
        placeholder="Введіть ім'я…"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
