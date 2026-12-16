import { FC, FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthService } from "../services/auth.service";
import { setTokenToLocalStorage } from "../helpers/localstorage.helper";
import { getErrorMessage } from "../helpers/error.helper";
import { useAuth } from "../hooks/useAuth";
import { useAppDispatch } from "../store/hooks";
import { login } from "../store/user/userSlice";

const Auth: FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const isAuth = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const submitHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsPending(true);

    try {
      if (!isLogin) await AuthService.registration({ email, password });

      const data = await AuthService.login({ email, password });

      if (data) {
        setTokenToLocalStorage("token", data.token);
        dispatch(login(data));
        toast.success(isLogin ? "You logged in." : "Account has been created.");
        navigate("/transactions");
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsPending(false);
    }
  };

  if (isAuth && !isPending) return <Navigate to="/transactions" replace />;

  return (
    <div className="mt-20 sm:mt-40 flex flex-col justify-center items-center bg-slate-900 text-white">
      <h1 className="text-center text-xl mb-10">
        {isLogin ? "Login" : "Registration"}
      </h1>

      <form
        onSubmit={submitHandler}
        className="flex w-full max-w-sm flex-col mx-auto gap-5"
      >
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          name="email"
          className="input"
          placeholder="Email"
          aria-label="Email"
          autoComplete="email"
          required
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          name="password"
          className="input"
          placeholder={isLogin ? "Password" : "Password (at least 6 characters)"}
          aria-label="Password"
          autoComplete={isLogin ? "current-password" : "new-password"}
          minLength={isLogin ? undefined : 6}
          required
        />

        {error && (
          <p role="alert" className="text-center text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-green mx-auto"
          disabled={isPending}
        >
          {isPending ? "Please wait..." : isLogin ? "Log in" : "Sign up"}
        </button>
      </form>

      <button
        type="button"
        onClick={() => {
          setIsLogin(!isLogin);
          setError("");
        }}
        className="mt-5 text-slate-300 hover:text-white"
      >
        {isLogin ? "You don't have an account?" : "Already have an account"}
      </button>
    </div>
  );
};

export default Auth;
