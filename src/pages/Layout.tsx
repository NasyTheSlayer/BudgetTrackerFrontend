import { FC } from "react";
import { Outlet, useNavigation } from "react-router-dom";
import Header from "../components/Header";

const Layout: FC = () => {
  const { state } = useNavigation();

  return (
    <div className="min-h-screen bg-slate-900 font-roboto text-white pb-20">
      {state !== "idle" && (
        <div
          role="status"
          aria-label="Loading"
          className="fixed inset-x-0 top-0 z-10 h-1 bg-blue-500 animate-pulse"
        />
      )}
      <Header />
      <div className="container">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
