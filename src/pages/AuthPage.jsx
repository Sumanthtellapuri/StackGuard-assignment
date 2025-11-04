import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  // Simulating a simple user database with localStorage
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    if (!email.includes("@")) return setError("Invalid email");
    if (password.length < 8) return setError("Password must be 8+ chars");

    // Get registered users from localStorage
    const registeredUsers = JSON.parse(localStorage.getItem("sg_users") || "[]");

    if (mode === "signin") {
      // Check if user exists
      const userExists = registeredUsers.some(user => user.email === email);
      if (!userExists) {
        setError("Account not found. Please sign up first.");
        setMode("signup");
        return;
      }
      // In a real app, you would verify the password here
      login(email);
      navigate("/config");
    } else {
      // Sign up mode
      // Check if user already exists
      const userExists = registeredUsers.some(user => user.email === email);
      if (userExists) {
        setError("Account already exists. Please sign in.");
        setMode("signin");
        return;
      }
      // Register new user
      const newUsers = [...registeredUsers, { email, password }];
      localStorage.setItem("sg_users", JSON.stringify(newUsers));
      login(email);
      navigate("/config");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">StackGuard</h1>

        <div className="flex mb-4 justify-center gap-3">
          <button
            className={`px-4 py-2 rounded transition duration-200 ${
              mode === "signin" ? "bg-black text-white" : "bg-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => {
              setMode("signin");
              setError("");
            }}
          >
            Sign In
          </button>
          <button
            className={`px-4 py-2 rounded transition duration-200 ${
              mode === "signup" ? "bg-black text-white" : "bg-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => {
              setMode("signup");
              setError("");
            }}
          >
            Sign Up
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <input
              type="email"
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <p className="text-xs text-gray-500">
              {mode === "signup" ? "Enter a valid email to create your account" : "Enter your registered email"}
            </p>
          </div>

          <div className="space-y-1">
            <input
              type="password"
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="text-xs text-gray-500">
              {mode === "signup" ? "Password must be at least 8 characters" : "Enter your password"}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button className="w-full bg-black text-white py-2 rounded hover:bg-black/90 transition duration-200">
            {mode === "signin" ? "Sign In" : "Create Account"}
          </button>

          <p className="text-center text-sm text-gray-500">
            {mode === "signin" ? (
              <>
                Don't have an account?{" "}
                <button
                  type="button"
                  className="text-black underline"
                  onClick={() => {
                    setMode("signup");
                    setError("");
                  }}
                >
                  Sign up here
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  className="text-black underline"
                  onClick={() => {
                    setMode("signin");
                    setError("");
                  }}
                >
                  Sign in here
                </button>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}