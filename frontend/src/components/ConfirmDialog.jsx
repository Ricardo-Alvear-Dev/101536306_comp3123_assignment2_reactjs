import { useEffect, useRef } from "react";

const ConfirmDialog = ({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  isPending,
}) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-message"
      onCancel={(event) => {
        event.preventDefault();

        if (!isPending) {
          onCancel();
        }
      }}
      className="m-auto w-[90%] max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 text-white backdrop:bg-black/70"
    >
      <h2 id="confirm-title" className="text-xl font-bold">
        {title}
      </h2>

      <p id="confirm-message" className="mt-3 text-slate-400">
        {message}
      </p>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          autoFocus
          onClick={onCancel}
          disabled={isPending}
          className="rounded-lg bg-slate-700 px-5 py-2 hover:bg-slate-600 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isPending}
          className="rounded-lg bg-red-600 px-5 py-2 hover:bg-red-700 disabled:opacity-50"
        >
          {isPending ? "Deleting..." : "Delete"}
        </button>
      </div>
    </dialog>
  );
};

export default ConfirmDialog;
