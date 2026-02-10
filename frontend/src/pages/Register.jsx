import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { LogoIcon } from "@/components/logo";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const name = `${firstName} ${lastName}`.trim();

    try {
      setLoading(true);
      await register(name, email, password);
      navigate("/login"); // redirect to login
    } catch (err) {
  console.error("Register error:", err);

  const message =
    err?.response?.data?.message ||
    "Registration failed. Check server logs.";

  setError(message);
}
 finally {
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
          <h1 className="mt-4 text-xl font-semibold">Create Account</h1>
          <p className="text-sm text-muted-foreground">
            Create an account to get started
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>First Name</Label>
              <Input
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div>
              <Label>Last Name</Label>
              <Input
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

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
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </div>

        <p className="mt-4 text-center text-sm">
          Already have an account?
          <Link to="/login" className="ml-1 text-blue-600 hover:underline">
            Sign In
          </Link>
        </p>
      </form>
    </section>
  );
}
