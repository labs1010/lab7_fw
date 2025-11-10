import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "primary" | "danger" | "ghost";
};

export default function Button({ variant = "default", className = "", ...props }: ButtonProps) {
  const cls = ["btn"];
  if (variant !== "default") cls.push(variant);
  if (className) cls.push(className);
  return <button {...props} className={cls.join(" ")} />;
}
