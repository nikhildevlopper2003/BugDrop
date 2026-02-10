import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { LogoIcon } from "@/components/logo";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await login(email, password);
      navigate("/"); // dashboard
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen bg-zinc-50 px-4 py-16">
      <form
        onSubmit={handleSubmit}
        className="m-auto w-full max-w-sm rounded-lg border bg-white p-8 shadow"
      >
        <div className="text-center">
          <LogoIcon />
          <h1 className="mt-4 text-xl font-semibold">Sign In</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back! Sign in to continue
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <Label>Password</Label>
            <Input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className="text-sm text-red-500 text-center">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </div>

        <p className="mt-4 text-center text-sm">
          Don’t have an account?
          <Link to="/register" className="ml-1 text-blue-600 hover:underline">
            Create account
          </Link>
        </p>
      </form>
    </section>
  );
}
