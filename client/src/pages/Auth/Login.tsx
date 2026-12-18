
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useLogin } from "../../hooks/auth/useLogin";

export function Login() {
  const navigate = useNavigate();
  const login = useLogin();

  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    login.mutate(
      { email: email.trim(), password },
      {
        onSuccess: (data) => {
          toast.success("Welcome back!");

          if (data.user.role === "owner") {
            navigate("/dashboard", { replace: true });
          } else {
            navigate("/dashboard", { replace: true });
          }
        },
        onError: (error) => {
          const message =
            error.response?.data?.message ||
            "Invalid email or password";

          toast.error(message);
        },
      },
    );
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <div className="mb-5 inline-flex rounded-xl bg-slate-950 p-3 text-white lg:hidden">
          <LockKeyhole size={24} />
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Welcome back
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Sign in to access your retail operations dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <Input
            label="Email address"
            type="email"
            name="email"
            placeholder="name@example.com"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="pl-10"
          />

          <Mail
            size={17}
            className="absolute left-3 top-[37px] text-slate-400"
          />
        </div>

        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="pl-10 pr-10"
          />

          <LockKeyhole
            size={17}
            className="absolute left-3 top-[37px] text-slate-400"
          />

          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="absolute right-3 top-[37px] text-slate-400"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={17} />
            ) : (
              <Eye size={17} />
            )}
          </button>
        </div>

        <Button
          type="submit"
          isLoading={login.isPending}
          className="w-full"
          disabled={login.isPending}
        >
          Sign in
        </Button>
      </form>

      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-800">
          Owner account
        </p>

        <div className="mt-3 space-y-2 text-xs text-slate-600">
          <p>
            <span className="font-semibold">Email:</span>{" "}
            admin@gmail.com
          </p>

          <p>
            <span className="font-semibold">Password:</span>{" "}
            admin123
          </p>
        </div>
      </div>
    </div>
  );
}
