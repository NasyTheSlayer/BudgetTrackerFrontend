import { ActionFunctionArgs, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import { instance } from "../api/axios.api";
import {
  handleActionError,
  handleLoaderError,
} from "../helpers/error.helper";
import { getTokenFromLocalStorage } from "../helpers/localstorage.helper";
import {
  ActionResult,
  ICategory,
  IResponseTransactionLoader,
  ITransaction,
} from "../types/types";

export const transactionLoader = async (): Promise<
  IResponseTransactionLoader | Response
> => {
  if (!getTokenFromLocalStorage()) return redirect("/auth");

  try {
    const [categories, transactions] = await Promise.all([
      instance.get<ICategory[]>("/categories"),
      instance.get<ITransaction[]>("/transactions"),
    ]);

    return { categories: categories.data, transactions: transactions.data };
  } catch (error) {
    return handleLoaderError(error);
  }
};

export const transactionAction = async ({
  request,
}: ActionFunctionArgs): Promise<ActionResult | Response> => {
  const formData = await request.formData();

  try {
    if (request.method === "DELETE") {
      await instance.delete(`/transactions/transaction/${formData.get("id")}`);
      toast.success("Transaction deleted.");
    } else {
      await instance.post("/transactions", {
        title: formData.get("title"),
        amount: Number(formData.get("amount")),
        category: formData.get("category") || null,
        type: formData.get("type"),
      });
      toast.success("Transaction added.");
    }

    return { ok: true };
  } catch (error) {
    return handleActionError(error);
  }
};
