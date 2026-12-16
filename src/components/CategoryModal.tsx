import { FC, useEffect } from "react";
import { useFetcher } from "react-router-dom";
import { ActionResult, ICategory } from "../types/types";
import Modal from "./Modal";

interface ICategoryModal {
  category?: ICategory;
  onClose: () => void;
}

const CategoryModal: FC<ICategoryModal> = ({ category, onClose }) => {
  const fetcher = useFetcher<ActionResult>();
  const isPending = fetcher.state !== "idle";
  const isSaved = !isPending && fetcher.data?.ok;

  useEffect(() => {
    if (isSaved) onClose();
  }, [isSaved, onClose]);

  return (
    <Modal title={category ? "Edit category" : "New category"} onClose={onClose}>
      <fetcher.Form
        action="/categories"
        method={category ? "patch" : "post"}
        className="grid gap-3"
      >
        <label>
          <small>Category Title</small>
          <input
            className="input w-full"
            type="text"
            name="title"
            placeholder="Title..."
            defaultValue={category?.title}
            maxLength={50}
            required
            autoFocus
          />
        </label>
        {category && <input type="hidden" name="id" value={category.id} />}

        {!isPending && fetcher.data?.ok === false && (
          <p role="alert" className="text-red-300">
            {fetcher.data.error}
          </p>
        )}

        <div className="flex items-center gap-2">
          <button className="btn btn-green" type="submit" disabled={isPending}>
            {isPending ? "Saving..." : category ? "Save" : "Create"}
          </button>
          <button type="button" onClick={onClose} className="btn btn-red">
            Close
          </button>
        </div>
      </fetcher.Form>
    </Modal>
  );
};

export default CategoryModal;
