import React from "react";
import { Participant } from "../types";
import TextField from "./TextField";
import Button from "./Button";
import { isEmailUnique, isValidEmail, required } from "../utils/validators";

type Props = {
  participants: Participant[];
  initial?: Partial<Participant>;
  submitLabel: string;
  onSubmit: (participant: Omit<Participant, "id">) => void;
};

export default function RegistrationForm({ participants, initial, submitLabel, onSubmit }: Props) {
  const [name, setName] = React.useState(initial?.name ?? "");
  const [email, setEmail] = React.useState(initial?.email ?? "");
  const [dob, setDob] = React.useState(initial?.dob ?? "");
  const [phone, setPhone] = React.useState(initial?.phone ?? "");

  const [errors, setErrors] = React.useState<{ [k: string]: string | null }>({
    name: null, email: null, dob: null
  });

  const validate = React.useCallback(() => {
    const next: typeof errors = { name: null, email: null, dob: null };
    if (!required(name)) next.name = "Вкажіть ім'я";
    if (!required(email)) next.email = "Вкажіть e-mail";
    else if (!isValidEmail(email)) next.email = "Невірний формат e-mail";
    else if (!isEmailUnique(email, participants, (initial as Participant | undefined)?.id)) next.email = "Такий e-mail вже існує";
    if (!required(dob)) next.dob = "Оберіть дату народження";
    setErrors(next);
    return Object.values(next).every((v) => v == null);
  }, [name, email, dob, participants, initial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ name: name.trim(), email: email.trim(), dob, phone: phone.trim() || undefined });
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField label="Ім'я" value={name} onChange={setName} error={errors.name} />
      <TextField label="E-mail" value={email} onChange={setEmail} error={errors.email} />
      <div>
        <label>Дата народження</label>
        <input className="input" type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
        {errors.dob && <div className="error">{errors.dob}</div>}
      </div>
      <TextField label="Телефон (необов'язково)" value={phone} onChange={setPhone} />
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
        <Button type="submit" className="primary">{submitLabel}</Button>
      </div>
    </form>
  );
}
