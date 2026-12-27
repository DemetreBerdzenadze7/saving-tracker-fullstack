"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type ModalProps = {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // <dialog> closes with Esc and keeps the focus inside by itself
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();

    // also close it when the user leaves the page with an open modal
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onClose={(e) => !e.currentTarget.open && onClose()}
      // a click on the dialog itself is a click on the dark background
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-170 rounded-card border border-border bg-surface text-foreground backdrop:bg-background/80"
    >
      <div className="relative flex flex-col gap-6 p-5 tablet:p-8">
        <h2
          id="modal-title"
          className="border-b border-field pr-8 pb-6 text-title font-semibold"
        >
          {title}
        </h2>

        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-5 right-5 cursor-pointer rounded-sm transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          <Image src="/images/icon-cross.svg" alt="" width={20} height={20} />
        </button>

        {children}
      </div>
    </dialog>
  );
}
