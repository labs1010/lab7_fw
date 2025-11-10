import React from "react";

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  label?: string;
  error?: string | null;
  onChange?: (value: string) => void;
};

export default function TextField({ label, error, onChange, ...props }: Props) {
  return (
    <div>
      {label && <label>{label}</label>}
      <input
        {...props}
        className={"input"}
        onChange={(e) => onChange?.(e.target.value)}
      />
      {error && <div className="error">{error}</div>}
    </div>
  );
}
