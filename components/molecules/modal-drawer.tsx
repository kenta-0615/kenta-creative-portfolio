"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ModalDrawerProps = {
  open: boolean;
  label: string;
  backdropClassName: string;
  className: string;
  onClose: () => void;
  children: ReactNode;
};

/** 標準のdialogで、Escキー、フォーカスの閉じ込め、閉じた後のフォーカス復帰を扱う。 */
export function ModalDrawer({ open, label, backdropClassName, className, onClose, children }: ModalDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return <dialog
    ref={ref}
    className={backdropClassName}
    aria-label={label}
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    // closeは遅れて届くため、その間に開き直されていた場合は無視する。
    onClose={(event) => { if (!event.currentTarget.open) onClose(); }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
  >
    <div className={className}>{children}</div>
  </dialog>;
}
