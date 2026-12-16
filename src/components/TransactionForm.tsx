import { FC, useCallback, useEffect, useRef, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useFetcher, useLoaderData } from "react-router-dom";
import { ActionResult, IResponseTransactionLoader } from "../types/types";
import CategoryModal from "./CategoryModal";

const TransactionForm: FC = () => {
  const { categories } = useLoaderData() as IResponseTransactionLoader;
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const closeModal = useCallback(() => setVisibleModal(false), []);

  const fetcher = useFetcher<ActionResult>();
  const formRef = useRef<HTMLFormElement>(null);
  const isPending = fetcher.state !== "idle";
  const isAdded = !isPending && fetcher.data?.ok;

  useEffect(() => {
    if (isAdded) formRef.current?.reset();
  }, [isAdded]);

  return (
    <div className="rounded-md bg-slate-800 p-4">
      <fetcher.Form
        ref={formRef}
        method="post"
        action="/transactions"
        className="grid gap-2"
      >
        <label className="grid">
          <span>Title</span>
          <input
            className="input border-slate-700"
            type="text"
            name="title"
            placeholder="Title..."
            maxLength={100}
            required
          />
        </label>
        <label className="grid">
          <span>Amount</span>
          <input
            className="input border-slate-700"
            type="number"
            name="amount"
            placeholder="Amount..."
            min="0.01"
            max="9999999999"
            step="0.01"
            inputMode="decimal"
            required
          />
        </label>

        <label className="grid">
          <span>Category (optional)</span>
          <select className="input border-slate-700" name="category">
            <option className="text-slate-800" value="">
              No category
            </option>
            {categories.map((category) => (
              <option
                className="text-slate-800"
                key={category.id}
                value={category.id}
              >
                {category.title}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => setVisibleModal(true)}
          className="max-w-fit flex items-center gap-2 text-white/50 hover:text-white"
        >
          <FaPlus />
          <span>Create a new category</span>
        </button>

        {/* Radio Buttons */}
        <div role="radiogroup" aria-label="Type" className="flex gap-4">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="type"
              value="expense"
              defaultChecked
              className="form-radio text-blue-600"
            />
            <span>Expense</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="type"
              value="income"
              className="form-radio text-blue-600"
            />
            <span>Income</span>
          </label>
        </div>

        {!isPending && fetcher.data?.ok === false && (
          <p role="alert" className="text-red-300">
            {fetcher.data.error}
          </p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="btn btn-green mt-2 max-w-fit"
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Submit"}
        </button>
      </fetcher.Form>

      {/* Add Category Modal */}
      {visibleModal && <CategoryModal onClose={closeModal} />}
    </div>
  );
};

export default TransactionForm;
