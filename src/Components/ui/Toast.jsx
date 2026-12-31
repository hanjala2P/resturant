"use client";

import { useEffect } from "react";

export default function Toast({ message, type = "success", onClose, duration = 3000 }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const styles =
    type === "error"
      ? "border-red-500/60 bg-neutral-900 text-red-200"
      : "border-emerald-500/60 bg-neutral-900 text-emerald-200";

  return (
    <div className="fixed right-5 bottom-5 z-50 toast-enter">
      <div
        role="status"
        aria-live="polite"
        className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm font-medium shadow-2xl ${styles}`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            type === "error" ? "bg-red-400" : "bg-emerald-400"
          }`}
        />
        <span>{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-2 text-xs text-neutral-400 hover:text-white"
          aria-label="Close toast"
        >
          ✕
        </button>
      </div>
    </div>
  );
}