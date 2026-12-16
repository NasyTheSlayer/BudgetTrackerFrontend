import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./router/router";
import { useAppDispatch } from "./store/hooks";
import { getTokenFromLocalStorage } from "./helpers/localstorage.helper";
import { AuthService } from "./services/auth.service";
import { login } from "./store/user/userSlice";
import PageLoader from "./components/PageLoader";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!getTokenFromLocalStorage()) return;

    AuthService.getProfile()
      .then((user) => user && dispatch(login(user)))
      .catch(() => undefined);
  }, [dispatch]);

  return <RouterProvider router={router} fallbackElement={<PageLoader />} />;
}

export default App;
