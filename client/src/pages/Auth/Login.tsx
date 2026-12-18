import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useAuthStore } from "../../store/auth.store";

export function Login() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const [email, setEmail] = useState("owner@retail.com");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const success = await login({ email, password });

      if (!success) {
        toast.error("Invalid email or password");
        return;
      }

      toast.success("Welcome back!");
      navigate("/dashboard", { replace: true });
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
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
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        <Button type="submit" block isLoading={isLoading} className="w-full">
          Sign in
        </Button>
      </form>

      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-800">
          Demo accounts
        </p>

        <div className="mt-3 space-y-3 text-xs text-slate-600">
          <button
            type="button"
            onClick={() => {
              setEmail("owner@retail.com");
              setPassword("password123");
            }}
            className="block text-left hover:text-slate-950"
          >
            <span className="font-semibold">Owner:</span> owner@retail.com
          </button>

          <button
            type="button"
            onClick={() => {
              setEmail("manager@retail.com");
              setPassword("password123");
            }}
            className="block text-left hover:text-slate-950"
          >
            <span className="font-semibold">Manager:</span> manager@retail.com
          </button>

          <p>Password for both: password123</p>
        </div>
      </div>
    </div>
  );
}