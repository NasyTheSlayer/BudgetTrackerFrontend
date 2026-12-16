import { FC, Suspense, lazy } from "react";
import TransactionForm from "../components/TransactionForm";
import { IResponseTransactionLoader, ITransaction } from "../types/types";
import TransactionTable from "../components/TransactionTable";
import { useLoaderData } from "react-router-dom";
import { formatToUSD } from "../helpers/currency.helper";

const Chart = lazy(() => import("../components/Chart"));

const getTotal = (transactions: ITransaction[], type: string): number =>
  transactions.reduce(
    (total, transaction) =>
      transaction.type === type ? total + transaction.amount : total,
    0
  );

const Transactions: FC = () => {
  const { transactions } = useLoaderData() as IResponseTransactionLoader;
  const totalIncome = getTotal(transactions, "income");
  const totalExpense = getTotal(transactions, "expense");

  return (
    <>
      <div className="grid gap-4 mt-4 items-start lg:grid-cols-3">
        {/* Add Transaction Form */}
        <div className="grid lg:col-span-2">
          <TransactionForm />
        </div>

        {/* Statistic blocks */}
        <div className="rounded-md bg-slate-800 p-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="uppercase text-md text-center font-bold">
                Total Income:
              </p>
              <p className="mt-2 rounded-sm text-center bg-green-600 p-1">
                {formatToUSD.format(totalIncome)}
              </p>
            </div>
            <div>
              <p className="uppercase text-md text-center font-bold">
                Total Expense:
              </p>
              <p className="mt-2 rounded-sm text-center bg-red-500 p-1">
                {formatToUSD.format(totalExpense)}
              </p>
            </div>
          </div>

          <div className="flex h-60 items-center justify-center">
            {totalIncome || totalExpense ? (
              <Suspense fallback={null}>
                <Chart totalExpense={totalExpense} totalIncome={totalIncome} />
              </Suspense>
            ) : (
              <p className="text-white/50">Nothing to show yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="my-5">
        <TransactionTable limit={5} />
      </div>
    </>
  );
};

export default Transactions;
