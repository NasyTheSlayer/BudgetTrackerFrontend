import { FC } from "react";
import img from "../assets/page_not_found.png";
import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { getErrorMessage } from "../helpers/error.helper";

const ErrorPage: FC = () => {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="min-h-screen bg-slate-900 font-roboto text-white flex justify-center items-center flex-col gap-10 p-4 text-center">
      {isNotFound ? (
        <img src={img} alt="Page not found" className="w-80" />
      ) : (
        <div role="alert">
          <h1 className="text-2xl">Could not load the page</h1>
          <p className="mt-3 text-white/70">{getErrorMessage(error)}</p>
        </div>
      )}
      <div className="flex gap-4">
        {!isNotFound && (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bg-green-600 rounded-md px-6 py-2 hover:bg-green-800"
          >
            Try again
          </button>
        )}
        <Link
          to={"/"}
          className="bg-sky-500 rounded-md px-6 py-2 hover:bg-sky-600"
        >
          Back
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
