import { FC } from "react";

const PageLoader: FC = () => {
  return (
    <div
      role="status"
      className="min-h-screen bg-slate-900 font-roboto text-white/70 flex items-center justify-center"
    >
      Loading...
    </div>
  );
};

export default PageLoader;
