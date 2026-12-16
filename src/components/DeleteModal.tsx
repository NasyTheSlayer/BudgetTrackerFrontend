import { FC, useEffect } from "react";
import { useFetcher } from "react-router-dom";
import { ActionResult } from "../types/types";
import Modal from "./Modal";

interface IDeleteModal {
  title: string;
  message: string;
  action: "/transactions" | "/categories";
  id: number;
  onClose: () => void;
}

const DeleteModal: FC<IDeleteModal> = ({
  title,
  message,
  action,
  id,
  onClose,
}) => {
  const fetcher = useFetcher<ActionResult>();
  const isPending = fetcher.state !== "idle";
  const isDeleted = !isPending && fetcher.data?.ok;

  useEffect(() => {
    if (isDeleted) onClose();
  }, [isDeleted, onClose]);

  return (
    <Modal title={title} onClose={onClose}>
      <p className="break-words text-white/70">{message}</p>

      {!isPending && fetcher.data?.ok === false && (
        <p role="alert" className="text-red-300">
          {fetcher.data.error}
        </p>
      )}

      <fetcher.Form
        action={action}
        method="delete"
        className="flex items-center gap-2"
      >
        <input type="hidden" name="id" value={id} />
        <button
          type="button"
          onClick={onClose}
          className="btn bg-slate-700 hover:bg-slate-600"
        >
          Cancel
        </button>
        <button className="btn btn-red" type="submit" disabled={isPending}>
          {isPending ? "Deleting..." : "Delete"}
        </button>
      </fetcher.Form>
    </Modal>
  );
};

export default DeleteModal;
