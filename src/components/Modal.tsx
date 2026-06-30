import React, { useEffect } from "react";
import { Button } from "./Button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  size?: "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  primaryActionVariant?: "primary" | "danger" | "secondary";
  isPrimaryLoading?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  size = "md",
  children,
  primaryActionLabel,
  onPrimaryAction,
  primaryActionVariant = "primary",
  isPrimaryLoading = false
}) => {
  // Handle escape key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl"
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        className={`relative bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-card shadow-2xl w-full ${sizes[size]} transform transition-all flex flex-col max-h-[90vh] z-10 animate-in fade-in zoom-in-95 duration-150`}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 dark:border-slate-800/85">
          <h3 className="text-lg font-bold text-slate-950 dark:text-white leading-none">{title}</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5 overflow-y-auto text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {children}
        </div>

        {/* Footer */}
        {(primaryActionLabel || onPrimaryAction) && (
          <div className="flex items-center justify-end gap-3 px-6 py-4.5 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800/85 rounded-b-card">
            <Button variant="outline" onClick={onClose} disabled={isPrimaryLoading}>
              Cancel
            </Button>
            {primaryActionLabel && onPrimaryAction && (
              <Button
                variant={primaryActionVariant}
                onClick={onPrimaryAction}
                isLoading={isPrimaryLoading}
              >
                {primaryActionLabel}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
