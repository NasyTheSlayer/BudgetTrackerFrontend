import { ActionFunctionArgs, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import { instance } from "../api/axios.api";
import {
  handleActionError,
  handleLoaderError,
} from "../helpers/error.helper";
import { getTokenFromLocalStorage } from "../helpers/localstorage.helper";
import { ActionResult, ICategory } from "../types/types";

export const categoryLoader = async (): Promise<ICategory[] | Response> => {
  if (!getTokenFromLocalStorage()) return redirect("/auth");

  try {
    const { data } = await instance.get<ICategory[]>("/categories");

    return data;
  } catch (error) {
    return handleLoaderError(error);
  }
};

export const categoriesAction = async ({
  request,
}: ActionFunctionArgs): Promise<ActionResult | Response> => {
  const formData = await request.formData();
  const categoryUrl = `/categories/category/${formData.get("id")}`;
  const category = { title: formData.get("title") };

  try {
    switch (request.method) {
      case "DELETE":
        await instance.delete(categoryUrl);
        toast.success("Category deleted.");
        break;
      case "PATCH":
        await instance.patch(categoryUrl, category);
        toast.success("Category saved.");
        break;
      default:
        await instance.post("/categories", category);
        toast.success("Category created.");
    }

    return { ok: true };
  } catch (error) {
    return handleActionError(error);
  }
};
