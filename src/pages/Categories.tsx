import { FC, useCallback, useState } from "react";
import { AiFillCloseCircle, AiFillEdit } from "react-icons/ai";
import { FaPlus } from "react-icons/fa";
import { useLoaderData } from "react-router-dom";
import CategoryModal from "../components/CategoryModal";
import DeleteModal from "../components/DeleteModal";
import { ICategory } from "../types/types";

type ModalState =
  | { type: "closed" }
  | { type: "create" }
  | { type: "edit"; category: ICategory }
  | { type: "delete"; category: ICategory };

const getDeleteMessage = ({ title, transactions }: ICategory): string => {
  const count = transactions?.length ?? 0;

  return count
    ? `"${title}" is used in transactions: ${count}. They will stay without a category.`
    : `"${title}" will be deleted.`;
};

const Categories: FC = () => {
  const categories = useLoaderData() as ICategory[];
  const [modal, setModal] = useState<ModalState>({ type: "closed" });
  const closeModal = useCallback(() => setModal({ type: "closed" }), []);

  return (
    <>
      <div className="mt-10 p-4 rounded-md bg-slate-800">
        <h1>Your category list:</h1>
        {/* Category List */}
        {categories.length ? (
          <ul className="flex mt-2 flex-wrap items-center gap-2">
            {categories.map((category) => (
              <li
                key={category.id}
                className="max-w-full py-1 pl-4 pr-2 rounded-lg bg-blue-600 flex items-center gap-1"
              >
                <span className="min-w-0 break-words">{category.title}</span>
                <button
                  type="button"
                  aria-label={`Edit ${category.title}`}
                  className="ml-1 p-1.5 text-white/70 hover:text-white"
                  onClick={() => setModal({ type: "edit", category })}
                >
                  <AiFillEdit />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${category.title}`}
                  className="p-1.5 text-white/70 hover:text-white"
                  onClick={() => setModal({ type: "delete", category })}
                >
                  <AiFillCloseCircle />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-white/50">You have no categories yet.</p>
        )}

        {/* Add Category */}
        <button
          type="button"
          onClick={() => setModal({ type: "create" })}
          className="mt-5 max-w-fit flex items-center gap-2 text-white/50 hover:text-white"
        >
          <FaPlus />
          <span>Create a new category</span>
        </button>
      </div>

      {modal.type === "create" && <CategoryModal onClose={closeModal} />}
      {modal.type === "edit" && (
        <CategoryModal category={modal.category} onClose={closeModal} />
      )}
      {modal.type === "delete" && (
        <DeleteModal
          title="Delete category?"
          message={getDeleteMessage(modal.category)}
          action="/categories"
          id={modal.category.id}
          onClose={closeModal}
        />
      )}
    </>
  );
};

export default Categories;
