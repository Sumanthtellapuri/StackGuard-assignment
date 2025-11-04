import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ConfigPage() {
  const { configKey, setConfigKey } = useAuth();
  const [key, setKey] = useState(configKey);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSave = () => {
    if (key.length < 100) return setError("Key must be 100+ characters");
    if (key.length > 1000) return setError("Key must be under 1000 characters");

    setConfigKey(key);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-4">Configuration</h2>

      <textarea
        className="w-full border p-3 rounded h-48"
        placeholder="Paste your configuration key here..."
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

      <button
        onClick={handleSave}
        className="mt-4 bg-black text-white px-4 py-2 rounded"
      >
        Save & Continue
      </button>
    </div>
  );
}