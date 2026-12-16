import { isAxiosError } from "axios";
import { redirect } from "react-router-dom";
import { ActionResult } from "../types/types";

interface IApiError {
  message?: string | string[];
}

export const getErrorMessage = (error: unknown): string => {
  if (!isAxiosError<IApiError>(error)) {
    return "Something went wrong. Please try again.";
  }
  if (!error.response) {
    return "The server is not responding. Check your connection and try again.";
  }

  const message = error.response.data?.message;

  if (Array.isArray(message)) return message.join(", ");
  return message || "Something went wrong. Please try again.";
};

const isUnauthorized = (error: unknown): boolean =>
  isAxiosError(error) && error.response?.status === 401;

export const handleLoaderError = (error: unknown): Response => {
  if (isUnauthorized(error)) return redirect("/auth");

  throw error;
};

export const handleActionError = (error: unknown): Response | ActionResult => {
  if (isUnauthorized(error)) return redirect("/auth");

  return { ok: false, error: getErrorMessage(error) };
};
