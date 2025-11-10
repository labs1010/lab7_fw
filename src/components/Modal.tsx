import React from "react";
import { useEscape } from "../utils/keyboard";

type Props = {
  open: boolean;
  title?: string;
  onClose: () => void;
  footer?: React.ReactNode;
  initialFocusRef?: React.RefObject<HTMLElement>;
  children: React.ReactNode;
};

export default function Modal({ open, title, onClose, footer, initialFocusRef, children }: Props) {
  useEscape(onClose, open);

  React.useEffect(() => {
    if (!open) return;
    const to = setTimeout(() => {
      initialFocusRef?.current?.focus();
    }, 0);
    return () => clearTimeout(to);
  }, [open, initialFocusRef]);

  if (!open) return null;

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onMouseDown={(e) => e.stopPropagation()}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <h3>{title}</h3>
          <button aria-label="Close" className="btn ghost" onClick={onClose}>✕</button>
        </div>
        <div style={{ marginTop: 12 }}>{children}</div>
        {footer && <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end", gap: 8 }}>{footer}</div>}
      </div>
    </div>
  );
}
