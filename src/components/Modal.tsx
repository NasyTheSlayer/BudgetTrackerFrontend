import { FC, ReactNode, useEffect, useRef } from "react";

interface IModal {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

const Modal: FC<IModal> = ({ title, onClose, children }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="w-[300px] rounded-md bg-slate-900 p-0 text-white backdrop:bg-black/50"
    >
      <div className="grid gap-3 p-5">
        <h2 className="font-bold">{title}</h2>
        {children}
      </div>
    </dialog>
  );
};

export default Modal;
