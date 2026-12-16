import { FC, useCallback, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { useLoaderData } from "react-router-dom";
import { IResponseTransactionLoader, ITransaction } from "../types/types";
import { formatDate } from "../helpers/date.helper";
import { formatToUSD } from "../helpers/currency.helper";
import ReactPaginate from "react-paginate";
import DeleteModal from "./DeleteModal";

interface ITransactionTablet {
  limit: number;
}

const TransactionTable: FC<ITransactionTablet> = ({ limit }) => {
  const { transactions } = useLoaderData() as IResponseTransactionLoader;
  const [selectedPage, setSelectedPage] = useState<number>(0);
  const [transactionToDelete, setTransactionToDelete] =
    useState<ITransaction | null>(null);
  const closeModal = useCallback(() => setTransactionToDelete(null), []);

  const totalPages = Math.ceil(transactions.length / limit);
  const currentPage = Math.max(0, Math.min(selectedPage, totalPages - 1));
  const offset = currentPage * limit;

  return (
    <>
      {totalPages > 1 && (
        <ReactPaginate
          className="flex gap-3 justify-end mt-4 items-center"
          activeClassName="bg-blue-600 rounded-sm"
          pageLinkClassName="text-white text-xs py-1 px-2 rounded-sm"
          previousClassName="text-white py-1 px-2 bg-slate-800 rounded-sm text-xs"
          nextClassName="text-white py-1 px-2 bg-slate-800 rounded-sm text-xs"
          disabledClassName="text-white/50 cursor-not-allowed"
          disabledLinkClassName="text-slate-600 cursor-not-allowed"
          pageCount={totalPages}
          forcePage={currentPage}
          pageRangeDisplayed={1}
          marginPagesDisplayed={2}
          onPageChange={({ selected }) => setSelectedPage(selected)}
        />
      )}
      <div className="bg-slate-800 px-4 py-3 mt-4 rounded-md overflow-x-auto">
        {transactions.length ? (
          <table className="w-full">
            <thead>
              <tr className="text-left">
                <th className="hidden pr-3 sm:table-cell">№</th>
                <th className="pr-3">Title</th>
                <th className="pr-3">Amount</th>
                <th className="pr-3">Category</th>
                <th className="hidden pr-3 sm:table-cell">Date</th>
                <th className="text-right font-normal">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions
                .slice(offset, offset + limit)
                .map((transaction, idx) => (
                  <tr key={transaction.id}>
                    <td className="hidden pr-3 sm:table-cell">{offset + idx + 1}</td>
                    <td className="pr-3 min-w-[6rem] [overflow-wrap:anywhere]">
                      {transaction.title}
                    </td>
                    <td
                      className={`pr-3 whitespace-nowrap ${
                        transaction.type === "income"
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}{" "}
                      {formatToUSD.format(transaction.amount)}
                    </td>
                    <td className="pr-3 [overflow-wrap:anywhere]">
                      {transaction.category?.title || "Other"}
                    </td>
                    <td className="hidden pr-3 whitespace-nowrap sm:table-cell">
                      {formatDate(transaction.createdAt)}
                    </td>
                    <td>
                      <button
                        type="button"
                        aria-label={`Delete ${transaction.title}`}
                        className="btn hover:btn-red ml-auto px-2 sm:px-4"
                        onClick={() => setTransactionToDelete(transaction)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        ) : (
          <p className="py-4 text-center text-white/50">
            No transactions yet. Add the first one above.
          </p>
        )}
      </div>

      {transactionToDelete && (
        <DeleteModal
          title="Delete transaction?"
          message={`"${transactionToDelete.title}" (${formatToUSD.format(
            transactionToDelete.amount
          )}) will be deleted.`}
          action="/transactions"
          id={transactionToDelete.id}
          onClose={closeModal}
        />
      )}
    </>
  );
};

export default TransactionTable;
